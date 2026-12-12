// Optional refinements, shown before/after with the same question, content, viewport and selection.
import { boAdaptQuick } from './screens-bo.mjs';
import { dpCoverFull, dpBuyCovers } from './screens-dp.mjs';
export const REFINE = {
  'R1-before-original-explore-this-topic': () => boAdaptQuick(),
  'R1-after-original-trail-back': () => boAdaptQuick({ trail: true }),
  'R2-before-dualplush-one-cover-or-two': () => dpCoverFull(),
  'R2-after-dualplush-open-in-covers': () => dpCoverFull({ refine: true }),
  'R2-after-dualplush-covers-from-answer': () => dpBuyCovers({ from: 'Separate covers' }),
};
