// The film settings of Botanic Original, in ONE place (read by the Compact Module builder and the Standard Module builder).
//   YOUTUBE_ID  the full film on the owner's channel (@latexmattress, "BOTANIC - Original Dunlop 100% Organic Latex mattress", 1:09).
//               Empty string = the YouTube card and button are not built at all.
//   LOOP_URL    the short preview that only plays, in its frame, and never opens.
// The full film is never loaded until the visitor asks for it (privacy-enhanced player); a plain link to YouTube always stays next to it.
export const YOUTUBE_ID = 'j-cXNcRgJ-A';
export const YOUTUBE_URL = YOUTUBE_ID ? 'https://www.youtube.com/watch?v=' + YOUTUBE_ID : '';
export const LOOP_URL = 'https://media.divinedunlop.com/videos/botanic-natural-latex-mattress-premium-presentation-loop.mp4';
export const POSTER_URL = 'https://media.divinedunlop.com/ddtv/botanic-film-poster-80b9f7612d35f0228ee6.webp';
