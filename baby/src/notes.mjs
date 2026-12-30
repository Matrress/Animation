/* A photograph with an engineer's notes: thin lines from live words to the part they name. The words stay text (they translate, search engines read them).
   note = { t, s, x, y, up: 1 | 0 (the words stand above or below the end of the line), al: 'l' | 'c' | 'r', px, py }, all in per cent of the picture frame. */
export const NOTE_FN = String.raw`function notes(f, esc, num) {
      if (!f.notes) return '';
      var w = f.w, h = f.h;
      return '<svg class="ntl" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">' + f.notes.map(function (n) {
        var X = n.x * w / 100, Y = n.y * h / 100, PX = n.px * w / 100, PY = n.py * h / 100;
        return (num ? '' : '<path d="M' + X.toFixed(1) + ' ' + Y.toFixed(1) + 'L' + PX.toFixed(1) + ' ' + PY.toFixed(1) + '"/>') + '<circle cx="' + PX.toFixed(1) + '" cy="' + PY.toFixed(1) + '" r="' + (w > 700 ? 5 : 3.6) + '"/>'; }).join('') + '</svg>' +
        f.notes.map(function (n, i) { return num ? '<b class="ntn" style="left:' + n.px + '%;top:' + n.py + '%">' + (i + 1) + '</b>' : '<span class="nt ' + (n.al || 'l') + (n.up ? ' up' : '') + '" style="' + (n.al === 'r' ? 'right:' + (100 - n.x) : 'left:' + n.x) + '%;top:' + n.y + '%"><b>' + esc(n.t) + '</b>' + (n.s ? '<small>' + esc(n.s) + '</small>' : '') + '</span>'; }).join('');
    }`;
