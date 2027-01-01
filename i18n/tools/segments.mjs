/* What a customer can read inside a finished file: one rule for every model.
   segments(text)            -> [{ s, e, t }]: the readable pieces of a string or a page of HTML (positions in the original)
   literals(ast, src)        -> every string the program can show, JSON data included, with the place it stands in
   Inline marks (<b>, <br>, <em> ...) stay inside a piece, so a sentence is never cut in the middle. */
import { parse } from 'acorn';
import { fullAncestor } from 'acorn-walk';

const INLINE = /^<\/?(b|strong|em|i|br|sup|sub|u|wbr)(\s[^<>]*)?\/?>$/i;
const READ = /(aria-label|alt|title|placeholder|data-dd-step|data-label)=(\\?["'])/g;
export const readable = (t) => /[A-Za-z]{2}/.test(t.replace(/<[^>]*>|&[a-z0-9#]+;/gi, ''));

export function segments(x, opt = {}) {
  const out = []; let i = 0, from = 0;
  const push = (s, e) => { while (s < e && /\s/.test(x[s])) s++; while (e > s && /\s/.test(x[e - 1])) e--;
    /* a mark that opens and closes the whole piece, or stands loose at an edge, is not part of the words */
    for (;;) { const a = /^<\/?[a-z][^<>]*>\s*/i.exec(x.slice(s, e)); const b = /\s*<\/?[a-z][^<>]*>$/i.exec(x.slice(s, e));
      if (a && !balanced(x.slice(s, e))) { s += a[0].length; continue; } if (b && !balanced(x.slice(s, e))) { e -= b[0].length; continue; }
      if (a && b && balanced(x.slice(s + a[0].length, e - b[0].length)) && a[0].length + b[0].length <= e - s) { s += a[0].length; e -= b[0].length; continue; } break; }
    if (e > s && readable(x.slice(s, e))) out.push({ s, e, t: x.slice(s, e), drawn: /<text\b[^<>]*>\s*$/.test(x.slice(Math.max(0, s - 900), s)) }); };
  const attrs = (s, e) => { READ.lastIndex = 0; const tag = x.slice(s, e); let m; while ((m = READ.exec(tag))) { const a = s + m.index + m[0].length; let b = x.indexOf(m[2], a); if (b < 0 || b > e) b = e; push(a, b); } };
  if (opt.spoken) { const q = /^[^"'<>=]+/.exec(x); if (q) push(0, q[0].length); from = i = x.indexOf('>') < 0 ? x.length : x.indexOf('>') + 1; }
  else if (opt.fragment) { const g = x.indexOf('>'), l = x.indexOf('<'); if (g >= 0 && (l < 0 || g < l) && /["'=\s]$|^["'\s]|^[^ ]*"/.test(x.slice(0, g))) { attrs(0, g); const q = /^\s*[,:] [^<>="']+(?=")/.exec(x); if (q) push(0, q[0].length);   /* the end of a spoken label that began in the string before */
    from = i = g + 1; } else if (g < 0 && l < 0 && /=\\?["']/.test(x)) { attrs(0, x.length); return out; } else if (g < 0 && l < 0 && /^["']/.test(x)) return out; }
  while (i < x.length) {
    if (x[i] !== '<' || !/[a-z\/!]/i.test(x[i + 1] || '')) { i++; continue; }
    if (x.startsWith('<!--', i)) { push(from, i); i = x.indexOf('-->', i); i = i < 0 ? x.length : i + 3; from = i; continue; }
    let q = null, j = i + 1; for (; j < x.length; j++) { const c = x[j]; if (q) { if (c === q) q = null; } else if (c === '"' || c === "'") q = c; else if (c === '>') break; }
    const tag = x.slice(i, j + 1);
    if (INLINE.test(tag)) { i = j + 1; continue; }
    push(from, i); attrs(i, Math.min(j + 1, x.length)); i = from = j + 1;
    const raw = /^<(style|script|svg)\b/i.exec(tag); if (raw && !/\/>$/.test(tag)) { const c = x.toLowerCase().indexOf('</' + raw[1].toLowerCase(), i); const end = c < 0 ? x.length : c;
      if (raw[1].toLowerCase() === 'svg') { const inner = x.slice(i, end); for (const m of inner.matchAll(/<(text|tspan|title|desc)\b[^>]*>([^<]+)/g)) push(i + m.index + m[0].length - m[2].length, i + m.index + m[0].length); }
      if (raw[1].toLowerCase() === 'style') for (const m of x.slice(i, end).matchAll(/content:\s*(["'])([^"'\\]*[A-Za-z]{2}[^"'\\]*)\1/g)) push(i + m.index + m[0].length - 1 - m[2].length, i + m.index + m[0].length - 1);
      i = from = end; }
  }
  push(from, x.length); 
  /* what stands between two tags, in a spoken label, or right after visible text, is read by the customer, however small the word */
  const lt = x.indexOf('<'), gt = x.search(/<[a-z][^<>]*>|<\/[a-z]+>/i); out.forEach((g) => { g.sure = !!(opt.word || opt.spoken || (opt.at && (lt < 0 || g.s < lt)) || (opt.fragment && gt >= 0 && g.s > gt)); });
  return out.sort((a, b) => a.s - b.s);
}
function balanced(t) { const st = []; for (const m of t.matchAll(/<(\/?)([a-z]+)[^<>]*?(\/?)>/gi)) { const n = m[2].toLowerCase(); if (m[3] || n === 'br' || n === 'wbr') continue; if (m[1]) { if (st.pop() !== n) return false; } else st.push(n); } return !st.length; }

/* ---------- the program's strings ---------- */
const QUIET = /^(querySelector|querySelectorAll|getElementById|getElementsByClassName|closest|matches|getAttribute|removeAttribute|hasAttribute|setProperty|getPropertyValue|createElement|createElementNS|addEventListener|removeEventListener|indexOf|lastIndexOf|getItem|setItem|removeItem|fire|add|remove|toggle|contains|createEvent|initEvent|RegExp|Error|test|\$|\$\$|matchMedia|canPlayType|attachShadow)$/;
/* where a joined string stands: the words written before it in the same sum. A single small word ("size" : "sizes") or the end of a spoken label
   (aria-label="' + name + ' sizes">) looks like a key or a class name by itself; its place on the page tells it apart. */
function before(n, anc) {
  let i = anc.length - 1, side = '';
  const flat = (x) => x.type === 'BinaryExpression' && x.operator === '+' ? flat(x.left) + flat(x.right) : x.type === 'Literal' && typeof x.value === 'string' ? x.value : x.type === 'TemplateLiteral' ? '' : '\u0001';
  for (; i > 0; i--) { const c = anc[i], p = anc[i - 1]; if (p.type === 'BinaryExpression' && p.operator === '+') { if (p.right === c) side = flat(p.left) + side; } else if (p.type === 'ConditionalExpression' && p.test !== c || p.type === 'LogicalExpression' && p.right === c) continue; else break; }
  return side;
}
const spoken = (b) => /(aria-label|alt|title|placeholder|data-dd-step|data-label)=\\?["'][^"'<>]*$/.test(b);
const shown = (b) => { const g = b.lastIndexOf('>'), l = b.lastIndexOf('<'); return g >= 0 && l < g && /[>\s\u0001]$/.test(b); };
const callee = (n) => n.callee && (n.callee.type === 'MemberExpression' ? n.callee.property.name : n.callee.name);
const css = (v) => /[{;]\s*[a-z-]+\s*:[^;{}]+[;}]/i.test(v) && !/<[a-z]/i.test(v) || /^[a-z-]+\s*:\s*[^ ]/.test(v) || /^\s*[.#:@][\w-]+[\s,.:{>#[]/.test(v) || /^(html|body)[.:\s]/.test(v);
const word = (v) => /^[a-z0-9_$.:#/+-]*$/.test(v) || /^(https?:|data:|__BASE__|M[\d. ]|image\/|video\/)/.test(v) || /^[\w-]+\.(webp|js|css|mp4|png)$/.test(v);

export function literals(src) {
  const ast = parse(src, { ecmaVersion: 2022 }), out = [];
  fullAncestor(ast, (n, _s, anc) => {
    if (n.type !== 'Literal' || typeof n.value !== 'string' || !(readable(n.value) || /(aria-label|alt|title|placeholder|data-dd-step)=["'][^"']*[A-Za-z]{2}/.test(n.value))) return;
    const p = anc[anc.length - 2], g = anc[anc.length - 3]; const v = n.value;
    if (/^\s*[{[]/.test(v) && (p.type === 'MemberExpression' || (p.type === 'CallExpression' && callee(p) === 'parse'))) { try { JSON.parse(v); out.push({ n, v, json: true }); return; } catch (e) { /* not data */ } }
    if (p.type === 'ExpressionStatement' || (p.type === 'Property' && p.key === n) || (p.type === 'MemberExpression') || p.type === 'SwitchCase') return;
    if (p.type === 'BinaryExpression' && /[=!]==?|^in$/.test(p.operator)) return;
    if (p.type === 'NewExpression' && /Error|RegExp|Event/.test(p.callee.name || '')) return;
    if (p.type === 'CallExpression' && p.callee !== n) { const c = callee(p); if (QUIET.test(c || '')) return; if (c === 'setAttribute' && (p.arguments[0] === n || !/^(aria-label|title|alt|placeholder|data-dd-step)$/.test((p.arguments[0] || {}).value || ''))) return; }
    if (p.type === 'AssignmentExpression' && p.left.type === 'MemberExpression' && /^(className|cssText|id|type|rel|href|src|cursor|display|media|crossOrigin|preload)$/.test(p.left.property.name || '')) return;
    const joined = p.type === 'BinaryExpression' || p.type === 'ConditionalExpression' ? before(n, anc) : '';
    if (joined && /^[a-z]{3,}$/.test(v) && (shown(joined) || spoken(joined))) { out.push({ n, v, word: true, near: src.slice(Math.max(0, n.start - 90), Math.min(src.length, n.end + 90)) }); return; }
    if (spoken(joined) && /^ [a-z][^<>="']*(?=["'])/.test(v)) { out.push({ n, v, spoken: true, near: src.slice(Math.max(0, n.start - 90), Math.min(src.length, n.end + 90)) }); return; }
    if (p.type === 'CallExpression' && callee(p) === 'join' && /^\s+[a-z]+\s+$/.test(v)) { out.push({ n, v, word: true, near: src.slice(Math.max(0, n.start - 90), Math.min(src.length, n.end + 90)) }); return; }
    if (css(v)) return;
    if (joined && shown(joined) && /[a-z]{2}/i.test(v.split('<')[0]) && !/["'=>]/.test(v.split('<')[0])) { out.push({ n, v, at: true, near: src.slice(Math.max(0, n.start - 90), Math.min(src.length, n.end + 90)) }); return; }
    if (css(v) || (word(v) && !/^(mattress|topper)$/.test(v))) return;   /* the two product nouns are lower case on purpose */
    out.push({ n, v, near: src.slice(Math.max(0, n.start - 90), Math.min(src.length, n.end + 90)) });
  });
  return { ast, out };
}
const KEYS = /^(id|key|k|src|poster|file|url|href|kind|type|tone|icon|slug|sku|ratio|crop|pos|role|tab|clip|youtube|rule|preview|img|thumb|fig|vb|d|re|token|sha256|value|dims|fontCss|css|pattern|svg)$/;
export function jsonStrings(node, path = [], out = []) {
  if (Array.isArray(node)) node.forEach((v, i) => jsonStrings(v, path.concat(i), out));
  else if (node && typeof node === 'object') for (const k of Object.keys(node)) jsonStrings(node[k], path.concat(k), out);
  else if (typeof node === 'string' && readable(node)) { const k = String([...path].reverse().find((x) => typeof x === 'string') || ''); if (!KEYS.test(k) && !css(node) && !word(node)) out.push({ path, v: node }); else if (/[a-z] [a-z]+ [a-z]/i.test(node) && !css(node)) console.log('left out, please look: ' + path.join('.') + ' ' + node.slice(0, 80)); }
  return out;
}
