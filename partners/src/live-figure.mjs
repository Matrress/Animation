/* Figures made of words: the shared drawing of Ambient, in the graphite and stone palette. */
import { LIVE_FN, liveCss as base } from '../../ambient/src/live-figure.mjs';
export { LIVE_FN };
const MAP = { '#234C68': '#2F2E2C', '#2D5E7D': '#55514B', '#DDEBED': '#EBE6DC', '#F7FAFB': '#F7F5F1', '#D2E4EA': '#DAD4C9', '#6E91AA': '#8C8375', '#008CB4': '#8C8375' };
export const liveCss = (at, k) => Object.entries(MAP).reduce((s, [a, b]) => s.split(a).join(b), base(at, k));
