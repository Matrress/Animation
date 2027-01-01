/* Links to the shop's own pages stay inside the language, in a description and in a program file (where the quotes are escaped).
   Already localised addresses, files, anchors and other sites are left as they are. */
export function localLinks(s, lang) {
  return s
    .replace(/(https?:\/\/(?:www\.)?divinedunlop\.com)\/(?![a-z]{2}(?:[\/"'?#\\]|$))(?=(?:products|pages|contacts|blog|abouteus|customsizes|explore|firmnesses|latex-mattress-sizes|quality|reviews|terms-and-conditions)\b)/g, `$1/${lang}/`)
    .replace(/(href=\\?["'])\/(?=(?:products|pages|contacts|blog|abouteus|customsizes|explore|firmnesses|latex-mattress-sizes|quality|reviews|terms-and-conditions)\b)/g, `$1/${lang}/`);
}
