/* The logo on the "Your Selection" card. */
window.__DDMARK = function (R) {
  'use strict';
  var CSS = ".ysh{position:relative}.ysh::after{content:\"\";position:absolute;right:calc(var(--u)*30);top:50%;transform:translateY(-50%);width:calc(var(--u)*56);height:calc(var(--u)*52);pointer-events:none;background:#94B349;-webkit-mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat;mask:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAABoCAQAAACDbLw2AAAK+UlEQVR42u2caXAUxxXHf9qV0EoYkECABAYJxVDcEHMoHAYJhZhQxIlxbJxUbI5KYle4YlJxOcHGLhwKzBEIkAAhZYejDAmHAw7GBgzhNKKMDBanEKCbS/e1l3aVD+jY6ZmdmV3N6qB4/Wl3p9/0v9/rd3X3wmNq3RQEQBJHA/aGGlw4sVHCXTK5xlccbkqAwR4wAzWFwQQTRiS9GFX7XQW5XOI4e7jTNDCTqGmm5uQ2q+gaaIATmg1gXbvHZgY9ihKUtmK2M/pRBviwlbGFpEcZ4MNWwCK6PDpr0FvbTn8j/GAyR1Sk6x/fsPpmoS296EMfIv3g5OZfLCIjcCpqJEUwmuks47TPkvwbHQKlooGicSzkIOW6Id7npUBI0BZgD2xmCntw6AR5gG7+vSa5GSToSVHMI00XxBJmtuQ1qE4j2K0L5H7aGydBG01Lg9iLWxNiBvGtZQ0qg/xEE2Qpk1qnBOtoPNkaEF283lol+JDasklTVZe3XgnWjStPA+Ka1uEmvFMHvtSA+F5rVdGGosoeDYi/bkywbcdi8IBNRNCDWLoQQQcsmAkiiBqc2CiniGyyyKdC0mcdc1Q4OnmGFPWik3cKNRBaKPEMZSixdCaK9rQljBDMtb+6cGKlgkIKuMd1zpJGQe1vc7nH+175hrCfgTxoXhXtxBTW8T8yKMeloxT1gG/Yx0KG1U/xYtUeJ5vTyHRkGrtJ1wWtobmp5gHn2UAy7QDYq/r8280jwVAmsJtcbDoCMGV3XsFNtpJEGBaNgHxkU/vBIGJ4rxHgGmRpJY/19KUnhSrPpTatippJ4nyjwTWAtJPOK/xA9alXmk5Fg/mN7jRWf6tmFRtVfs/35tSMlmB71qhKw4WDSorIJ5MMMsgkjwLKsFGNW0Pmx8lR+XWOr7tL/jj6zqzkVa81MjvF3OUCR0jhLlW131uIojfjGUkPoogkBJNX/neJ9vpbNrGBVtFoNmL3YhGLSWUDI1T7tyGJbaSQi92rLO2+rkPjVLQra6hQVMsqUllMT518wniRPaRRpQhSzZ+e8a1saPNx7b1NgeKAstlGgoraKctyLJu5qChJtXXaN1BFJzOvkqnwajtfMZPOfpkrC+PZRIZPzmZpoFR0IEdwyvpXcIBkL0F9G3oxhok8SyL96OTlqS5M55TqupO2K/Jswu110HYfSgwvMlQ2xCoOsZSvZRMVwXiGEUkMXQkjCAcFFFBKGac5hkPy7H12kMl8JvKErpH0ozt5xodqSZyVKZKVT3la9uSTLGUnl6jCJenhxkUVqXzI64TJ3NlgtlCqU4azjFfRdiyjTBZ3nGWYcMAhhNkcpEzVDlaTw795uT5TrKM+bFW00PL2D+ONzBhOCPJzk8MkwW52ZgW5VOs6nHCTv9JDeEtvDusKAFOMziZCWECR0LOKN2kjeao7mynWbQ/dlHOQZEFRh3NDBwe70dtnsWyRKd1JYQehA2sp88ncu7FzlimCK5pHlY6+3zFWRSeSKjMvCUKpaS55PqdObqo5RaIQ4xzR0TNR6iZMjXITZuLFGeOgsA76MUnY23Nzh20cIhc7FqIYxBTG0U5ilIIwM4o55HCz/jsrv+WczMrKLbWBVrQzKwXZ2ITyQSiLJIrlJodZsh37IHown1syl25lSW1Vpo4+1NSFt4xcg0PZL/Q5JziHfnwigZdBP5W53ygzRZf4scRp9FOMeBV3LUweWaG/KhpNL8nnGo5IJsZEguT8UjkzuOqVWy6zeYcHEg79eU6idJkc1pj6tlKAjaNIIQF1cUgwC7FEeay9fZxS5ediPcsolSjvZMYQUv/ZwS6cvgB0NwqgpYEdADYyhSSqq8dEOvhAB8+NfCyBEM0oj0lycV7jIGaYFGDj5Gj2mNuHECqFMK6TROlzdPC0sprrkm/GEe+xlCq5rNq/2kgVla/gGiEpskiinickk9OR7opZQj5bGoYJ9CHOI1dxqKxioEHBgw0A6BZUPFgoVDklpiqUMeyqXynj+CHtyOEzUoUkycpRSj1kb+FJwurVtlpMiPwFqGd3yUW1JOpsI0iknEKJzH7JHtyAiQEs5mlMVDKaRUI1pYYSbkmUuzvhlNW/s0R1TGVGqqhTCMnbCOWJUvIlyjaWGQQBETzPMExAWxL5PhECXxu3hcze4rHGMsnVI0GTwprx1Q9WSkw6mBgoZPVXyfL4HM47vMlghvBC/fo1M1aWHLmEbdBwD2fvIpUdKmMq1Ovo9VAJ94VvRgjKlsIpySTG8ju2sk4SIATLtClUiCircCnJSJGuGqmi98kWvhkrZON5fOERLkMQnRnCAIkFOCtTuXChAHhfWAoDVMxeml6AeozMPTIFJY8XZOhmP3sF7ygWp65QJDifSOFIc7bAYZhXbpcbxmOEBIu5RrHg+t+SrdMV7Pa6omtYzwFhktrzC4m7cXFPIsEhKrctvvU0COqkx8i4ucYlYXiThTQVCpjHP2vzBCk4J/9lhzBFEMULks83yZIEb8+rjOhbo2sykaySZXEZPCV7zsTLfEM57vrm5AE7FZTNwjKhpLhRMDkXVJKlBOPLhj/hspDDVXNUcaulHUtIIY3rXOY8B5mhuEE3RjjsXMFrEnsQpzLiO76U7vUWfruwCZus7256e3k+hr70EIJ0z4T2llCbOcR3JU+sUD3AHpD9wakyGdZg5T8M8dmQDeeY7JLIXEkVxiIrMnu25EBIEDqxmhJZfyuH+JEPN1hMJHNG4OFgp+AR31C9GGQK1PbZMI4o1J2rSWclk3Vtn3VlOmlChdXNBZ4TAocs3xTUqHMyZl7iisKugxs7l1jLLPp7XXUQxU9Zzx2ZmueyQMhO3lAt+ffwDaBvW9jh/IocxZKeGwd5fMpy5jCWKI/o10wU41nAZq7hkPUtYq1gi6NVL5N8JA4p2ABH7xlw7SSYhXSThe9BhNCNGCZSTCY5FGDHCQQTRkfiiCcCs6yXlS/ZKJQ4/qKyS+jmT8o/GHlOph3TSNc8geagigoqqMIu7BJKdxfF7bdnVfl+7G1Qxp5VCyVR8yCydrOyi4GCReymWvC1K5+RMR7gw92Kd3VuVnqDt4I4QXpmvlbt80fvAwrEacP2TOKYTydEG1oh0xSu061W7ZMu2xEOMEAw04WZXPRx08zOGkmBsI5ma/QbqTaUCQEBWJe7z+SkzkMgxfydwYqhnRa8terDCPTts3CeYTnnKKASGw5c9a0aJzYqKeAk8+npJW79vQa8M1pV6aa5VmAhlgE8RU96EoIJEzVYKeQ2V7lIllD4baClsvqAWBPSOHPfcq/2gIntmodkE7TZtNSbL2Ec1ly3r+lh1DJugIr0Pa5pwpuvj1XLU9FQ/qzpQ9367/O2tNtnU4SShXI8+3P9DFuSig7kC10+c6ovTFuKBOPYogtcDoN9Y9z8a9DMVD7XGdSdoKOv7JtXgkNZwn3dsepKtaC6pUlwOMu44UMgftvfP9Jp6j/riGYW28j3MYl6359XBf5vxzwpgeEMJ0HlIJc3OsFMbvkPUE1OiY0MsLsTQwwxxCqc3tZHV/kD+xo3s8kt9i+PbvCzxumX1rWC5qQc3pXXOf0D2PLoAOv53AhGLQ9gCWvZwF2j2KkBrPGaY2slqSaC/Nj9t/MZazhh7HypndkOMvRvAtTIwSmWczgQtqB5VdRFJsfZysnAmTltP2g8uSkli/N8xOnAvyy4iSBVUkQu6ZzhQFP9aapn2TCOGbWf+/j7z2UeYJy1O0cVlHCHq1zAymN6TH7S/wHzvC6ytGL5ggAAAABJRU5ErkJggg==) center/contain no-repeat}.ysh.lt::after{background:#94B349;top:calc(50% + var(--u)*12)}.pt .ysh.lt::after{top:50%}.pt .ysh::after{width:calc(var(--u)*45);height:calc(var(--u)*42);right:calc(var(--u)*17)}";
  function put() {
    if (R.querySelector('style[data-mark]')) return;
    var s = document.createElement('style'); s.setAttribute('data-mark', ''); s.textContent = CSS; R.appendChild(s);
  }
  put();
  if (window.MutationObserver) new MutationObserver(put).observe(R, { childList: true });
};
/* Always a way back: over "Look Inside" and "Certificates" the model name is the house button too. It only closes the panel. */
window.__DDWAY = function (R) {
  'use strict';
  var HOUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>', busy = 0;
  function q(s) { return R.querySelector(s); }
  function place() {
    if (busy) return; busy = 1;
    var panel = q('.ddi, .ddq'), mine = q('[data-way]'), real = q('.ovb:not([data-way])'), name = q('button.sig:not([data-way]), header .nm, header .obr');
    if (panel && !real && name && !mine) {
      var n1 = name.querySelector('.n1') || name.firstChild, b = document.createElement('button'), shown = n1 ? (n1.innerHTML || n1.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;')) : '';
      b.type = 'button'; b.setAttribute('data-way', ''); b.className = (name.classList.contains('sig') ? 'sig ' : '') + 'ovb';
      b.setAttribute('aria-label', (n1 ? n1.textContent : '') + ': back to the Overview');
      b.innerHTML = '<span class="hi">' + HOUSE + '</span><span class="ht"><span class="n1">' + shown.replace(/<\/?button[^>]*>/g, '') + '</span><span class="n2">Back to Overview</span></span>';
      b.addEventListener('click', function () { ['.ddi [data-ddi="x"]', '.ddq .ddq-x', '.shs [data-sheet="close"]'].forEach(function (s) { var x = q(s); if (x) x.click(); }); });
      name.style.display = 'none'; name.parentNode.insertBefore(b, name);
    } else if (mine && (!panel || real)) {
      var after = mine.nextElementSibling; mine.remove(); if (after) after.style.display = '';
    }
    busy = 0;
  }
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
};
/* Quality & Certificates in the Interactive View: one button in the model's own menu, one panel under it. Shared by every model; the texts and the
   colours are filled in by certificates/apply.py. It only reads: no option, price or choice is touched. */
window.__DDCERT = function (R) {
  'use strict';
  var HTML = "<div class=\"ddq-h\"><div><h2>Quality &amp; Certificates</h2><p>One quality standard. Individual product identity.</p></div><button type=\"button\" data-ddq=\"q\" aria-pressed=\"true\">Quick View</button><button type=\"button\" data-ddq=\"e\" aria-pressed=\"false\">Explore Quality</button><button type=\"button\" class=\"ddq-x\" aria-label=\"Close certificates\">Close</button></div><div class=\"ddq-s\"><div><h3>Made in Europe, for Europe</h3><p>A <b>chain of European manufacturers</b>, certified for the European market, with European laboratories, European standards and European customers.</p><p>Every process serves one thing: a <b>100% Natural Latex Mattress</b>.</p><small>The latex milk comes from Indonesia.</small></div><img src=\"https://media.divinedunlop.com/ddtv/partners-9202ac0db525a8dadebb.webp\" alt=\"Natural latex milk running from the bark of a rubber tree into a collecting bowl\"></div><div class=\"ddq-b\"><b>Baby-Safe Certified Materials</b><br>Tested to the strictest OEKO-TEX STANDARD 100 Product Class I requirements for materials intended for babies and young children.<small>Part of OEKO-TEX Product Class I, not a separate certificate.</small></div><div class=\"ddq-c\"><section><h4>Material Purity &amp; Safety</h4><ul><li><b>OEKO-TEX STANDARD 100</b><span>Tested for harmful substances.</span></li><li><b>OEKO-TEX Product Class I</b><span>The strictest requirements for materials intended for babies and young children.</span></li><li><b>ECO-Institut</b><span>German laboratory verification for purity and low emissions.</span></li></ul></section><section><h4>Independent Laboratory Verification</h4><ul><li><b>Hohenstein</b><span>Independent European textile testing and quality assurance.</span></li><li><b>Intertek</b><span>Independent material testing and quality verification.</span></li><li><b>Control Union</b><span>Latex foam composition verification and analytical documentation.</span></li><li><b>Tun Foam Quality Research Centre, UK</b><span>Specialist foam material testing and research documentation.</span></li></ul></section><section><h4>Manufacturing &amp; Environmental Standards</h4><ul><li><b>ISO 9001</b><span>Quality management across production.</span></li><li><b>ISO 14001</b><span>Environmental management standards.</span></li><li><b>OHSAS / ISO 45001</b><span>Occupational health and safety management.</span></li><li><b>Global Recycled Standard</b><span>Recycled material verification, supply-chain sustainability and traceability.</span></li></ul></section><section><h4>Production Technology &amp; Monitoring</h4><ul><li><b>Siemens Monitoring</b><span>Automated production monitoring and process consistency.</span></li></ul></section></div>", CSS = ".v3:not(.pt) .nav{gap:calc(var(--u)*4)}.pt .nav{gap:calc(var(--u)*8)}[data-cert][aria-expanded=true]{background:#F3E9DF!important;border-radius:calc(var(--u)*10)}.dcb{position:absolute;left:calc(var(--u)*742);top:calc(var(--u)*14);height:calc(var(--u)*36);padding:0 calc(var(--u)*14)!important;display:flex!important;align-items:center;color:#392F2B;font-weight:600;font-size:calc(var(--u)*17)}.ddq{position:absolute;left:0;right:0;bottom:0;z-index:30;overflow:auto;background:#F8F5F1;color:#392F2B;padding:calc(var(--u)*26) calc(var(--u)*34) calc(var(--u)*30);font-family:Chillax,\"Chillax-Variable\",\"Helvetica Neue\",Arial,sans-serif;line-height:1.4;animation:ddqin .3s ease-out}@keyframes ddqin{from{opacity:0;transform:translateY(8px)}}@media(prefers-reduced-motion:reduce){.ddq,.ddq *{animation:none!important}}.ddq *{box-sizing:border-box}.ddq :is(h2,h3,h4,p,ul){margin:0;padding:0}.ddq ul{list-style:none}.ddq b{font-weight:600}.ddq button{all:unset;box-sizing:border-box;cursor:pointer}.ddq button:focus-visible{outline:calc(var(--u)*3) solid #784E3D;outline-offset:calc(var(--u)*2)}.ddq-h{display:flex;align-items:center;gap:calc(var(--u)*10)}.ddq-h>div{flex:1}.ddq-h h2{font-size:calc(var(--u)*36);font-weight:600;line-height:1.15}.ddq-h p{font-size:calc(var(--u)*18);color:#6E5E56}.ddq-h button{padding:calc(var(--u)*12) calc(var(--u)*20);border-radius:calc(var(--u)*10);background:#F3E9DF;color:#392F2B;font-weight:600;font-size:calc(var(--u)*17);min-height:calc(var(--u)*46)}.ddq-h [aria-pressed=true]{background:#784E3D;color:#FFFFFF}.ddq-s{display:grid;grid-template-columns:1fr 34%;margin-top:calc(var(--u)*22);border-radius:calc(var(--u)*20);overflow:hidden;background:#EAD9CB;color:#392F2B}.ddq-s>div{padding:calc(var(--u)*36) calc(var(--u)*38)}.ddq-s h3{font-size:calc(var(--u)*30);font-weight:600}.ddq-s p{font-size:calc(var(--u)*21);margin-top:calc(var(--u)*10);max-width:42em}.ddq-s small{display:block;font-size:calc(var(--u)*16);margin-top:calc(var(--u)*14)}.ddq-s img{width:100%;height:100%;min-height:calc(var(--u)*270);max-height:calc(var(--u)*330);object-fit:cover;display:block}.ddq-c{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*16);margin-top:calc(var(--u)*16)}.ddq-c>section{background:#FFFFFF;border-radius:calc(var(--u)*18);padding:calc(var(--u)*22)}.ddq-c h4{font-size:calc(var(--u)*19);font-weight:600;line-height:1.25;min-height:2.5em}.ddq-c li{padding:calc(var(--u)*9) 0;border-top:1px solid #D6BCA7;font-size:calc(var(--u)*17)}.ddq-c ul{margin-top:calc(var(--u)*12)}.ddq-c span{display:block;font-size:calc(var(--u)*16);color:#6E5E56;line-height:1.35}.ddq-b{margin-top:calc(var(--u)*16);padding:calc(var(--u)*18) calc(var(--u)*24);border-radius:calc(var(--u)*18);background:#EAD9CB;color:#392F2B;font-size:calc(var(--u)*18)}.ddq-b b{font-size:calc(var(--u)*20)}.ddq-b small{display:block;font-size:calc(var(--u)*15)}.ddq[data-v=q] .ddq-c span,.ddq[data-v=q] .ddq-b,.ddq[data-v=e] .ddq-s{display:none}.ddq[data-v=e] .ddq-c{grid-template-columns:1fr 1fr}.ddq[data-v=e] .ddq-c h4{min-height:0;font-size:calc(var(--u)*21)}.ddq[data-v=e] .ddq-c li b{font-size:calc(var(--u)*18)}.ddq[data-v=e] .ddq-c>section{padding:calc(var(--u)*16) calc(var(--u)*22)}.ddq[data-v=e] .ddq-c li{padding:calc(var(--u)*5) 0}.ddq[data-v=e] .ddq-c{gap:calc(var(--u)*12);margin-top:calc(var(--u)*12)}.ddq[data-v=e] .ddq-b{padding:calc(var(--u)*14) calc(var(--u)*22)}.ddq[data-v=e]{padding-bottom:calc(var(--u)*14)}.pt .ddq-c{grid-template-columns:1fr 1fr}.pt .ddq-c h4{min-height:0;font-size:calc(var(--u)*22)}.pt .ddq-c li{font-size:calc(var(--u)*20)}.pt .ddq-c span{font-size:calc(var(--u)*18.5)}.pt .ddq-s p{font-size:calc(var(--u)*23)}.pt .ddq-h p{display:none}", busy = 0, opener = null;
  function q(s) { return R.querySelector(s); }
  function place() {   /* the engine draws its menu again on every screen, so the button is put back when it is missing */
    if (busy) return; busy = 1;
    if (!q('#ddq-css')) { var st = document.createElement('style'); st.id = 'ddq-css'; st.textContent = CSS; R.appendChild(st); }
    [].forEach.call(R.querySelectorAll('.nav,.onav,#hd .vw'), function (n) {
      var vw = n.classList.contains('vw'), nav = n.classList.contains('nav') || n.classList.contains('onav');
      if (vw && n.parentNode.querySelector('.nav,.onav')) return;
      if ((vw ? n.parentNode : n).querySelector('[data-cert]')) return;
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-cert', ''); b.setAttribute('aria-expanded', 'false'); b.textContent = 'Certificates';
      b.className = n.classList.contains('onav') ? 'on1' : nav ? 'nv' : 'dcb'; if (nav) n.appendChild(b); else n.parentNode.insertBefore(b, n);
    });
    busy = 0;
  }
  function close(back) { var p = q('.ddq'); if (!p) return; p.remove(); [].forEach.call(R.querySelectorAll('[data-cert]'), function (b) { b.setAttribute('aria-expanded', 'false'); }); if (back) { var b = q('[data-cert]'); [].forEach.call(R.querySelectorAll('[data-cert]'), function (x) { if (x.offsetParent) b = x; }); if (b) b.focus(); } }
  function open(b) {
    var st = q('.st'), hd = b.closest('header') || b.parentNode, p = document.createElement('section'), top = hd.getBoundingClientRect().bottom - st.getBoundingClientRect().top;
    p.className = 'ddq'; p.dataset.v = 'q'; p.setAttribute('aria-label', 'Quality and certificates'); p.style.top = Math.round(top) + 'px'; p.innerHTML = HTML; st.appendChild(p); b.setAttribute('aria-expanded', 'true'); p.querySelector('.ddq-x').focus({ preventScroll: true });
  }
  R.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button,a') : null; if (!t) return;
    if (t.hasAttribute('data-cert')) { e.stopImmediatePropagation(); e.preventDefault(); if (q('.ddq')) close(1); else open(t); return; }
    var p = t.closest('.ddq');
    if (p) { e.stopImmediatePropagation(); e.preventDefault(); if (t.classList.contains('ddq-x')) close(1); else if (t.dataset.ddq) { p.dataset.v = t.dataset.ddq; [].forEach.call(p.querySelectorAll('[data-ddq]'), function (x) { x.setAttribute('aria-pressed', x.dataset.ddq === t.dataset.ddq); }); p.scrollTop = 0; } return; }
    close();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && q('.ddq')) { e.stopPropagation(); close(1); } }, true);
  if (window.MutationObserver) new MutationObserver(place).observe(R, { childList: true, subtree: true });
  setTimeout(place, 0);
};
/* Botanic Dual Plush Experience, Revision 19.2 (the owner's V3 book, 15 Dec 2026, with his corrections of the same day, the select-module corrections from his iPad and his content revision of the Preview and topic copy). Built by v3/build-v3.mjs from the published Revision 18
   start and host (botanic-dual-plush-tv-f3c9dc7b2d171318b5aa.js, sha256 f3c9dc7b2d171318) and the V3 engine. Ecwid stays the executor: options, price,
   bag and checkout are the shop's own; the Classic View is the shop page with its Standard Module, unchanged. Never on phones. ?ddtv=off switches it off. */
(function () {
  if (/[?&]ddtv=off\b/.test(location.search) || window.__DDTVX_TV) return;
  var me = document.currentScript && document.currentScript.src || '';
  var base = me ? me.replace(/[^/]*$/, '') : "https://media.divinedunlop.com/ddtv/";
  window.__DDTVX_CONFIG = window.__DDTVX_CONFIG || { version: "8565896453", model: "botanic-dual-plush", products: [881185369], phoneMaxShortSide: 600,
    base: base, fontCss: "https://api.fontshare.com/v2/css?f[]=chillax@300,400,500,600,700&display=swap", stdUrl: base + "botanic-dual-plush-std-8c5cde34f49b3175b3a7.js", logosUrl: base + 'botanic-tv-logos-456d2232dea9997be786.js?v=8565896453' };
/* Firmness rule, EXTRACTED unchanged from the published Divine Firmness Navigator (divine-firmness front release 0.7.0, git 0ea446ec5df0).
   Only the pure decision (weight kg, height cm -> firmness) is taken; none of the 130 KB of scene, sketches or fonts. Generated by tools/build-premium-preview.mjs. */
(function (w) {
  var c={base:{softMax:48,mediumMax:87,firmMax:114,extraFirmMin:115},limits:{weight:[30,250],height:[120,230]},extraWindowsEnabled:true,windows:[{id:'xf_absolute',w:[115,999],h:[0,300],first:'X',second:null,display:'EXTRA FIRM',priority:100},{id:'xf_under_178',w:[107,114],h:[0,177],first:'X',second:null,display:'EXTRA FIRM',priority:95},{id:'firm_xf_tall_107_114',w:[107,114],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:94},{id:'w106_short',w:[106,106],h:[0,169],first:'F',second:'XF',display:'FIRM',priority:93},{id:'w106_mid',w:[106,106],h:[170,187],first:'F',second:null,display:'FIRM',priority:92},{id:'w106_tall',w:[106,106],h:[188,300],first:'F',second:'FM',display:'FIRM',priority:91},{id:'firm_xf_short_88_105',w:[88,105],h:[0,166],first:'F',second:'XF',display:'FIRM',priority:90},{id:'firm_only_mid_88_105',w:[88,105],h:[167,177],first:'F',second:null,display:'FIRM',priority:89},{id:'firm_xf_tall_88_105',w:[88,105],h:[178,300],first:'F',second:'XF',display:'FIRM',priority:88},{id:'dual_first_170_175_72_88',w:[72,88],h:[170,175],first:'FM',second:'M',display:'MEDIUM',priority:87},{id:'dual_first_165_169_75_88',w:[75,88],h:[165,169],first:'FM',second:'M',display:'MEDIUM',priority:86},{id:'medium_first_exact_167_67',w:[67,67],h:[167,167],first:'M',second:'FM',display:'MEDIUM',priority:85},{id:'medium_first_exact_165_61',w:[61,63],h:[165,165],first:'M',second:'FM',display:'MEDIUM',priority:84},{id:'dual_first_61_73_158_165',w:[61,73],h:[158,165],first:'FM',second:'M',display:'MEDIUM',priority:83},{id:'dual_first_73_78_150_169',w:[73,78],h:[150,169],first:'FM',second:'M',display:'MEDIUM',priority:82},{id:'medium_first_170_175_49_60',w:[49,60],h:[170,175],first:'M',second:'FM',display:'MEDIUM',priority:81},{id:'medium_first_81_87_tall',w:[81,87],h:[180,300],first:'M',second:'FM',display:'MEDIUM',priority:80},{id:'medium_first_51_78_h160',w:[51,78],h:[160,300],first:'M',second:'FM',display:'MEDIUM',priority:79},{id:'x_dual_73_80',w:[73,80],h:[150,190],first:'M',second:'FM',display:'MEDIUM',priority:78,extra:true},{id:'x_dual_62_73_shorter',w:[62,73],h:[150,164],first:'M',second:'FM',display:'MEDIUM',priority:75,extra:true},{id:'x_dual_58_63_compact',w:[58,63],h:[158,163],first:'M',second:'FM',display:'MEDIUM',priority:74,extra:true},{id:'x_medium_soft_49_62',w:[49,62],h:[150,164],first:'M',second:'MS',display:'MEDIUM',priority:73,extra:true}]};
  var e={'SOFT':'S','MEDIUM':'M','FIRM':'F','EXTRA FIRM':'X'};
  function Q(bH,aU,aS){return bH>=aU&&bH<=aS;}
  function Y(bG){return Math.round(bG);}
  function D(bJ){if(bJ<=c.base.softMax)return'SOFT';if(bJ<=c.base.mediumMax)return'MEDIUM';if(bJ<=c.base.firmMax)return'FIRM';return'EXTRA FIRM';}
  function L(bJ,aD){const m=c.windows.filter(function(bK){return c.extraWindowsEnabled||!bK.extra;}).sort(function(i,o){return o.priority-i.priority;});for(let aG=0;aG<m.length;aG++){if(Q(bJ,m[aG].w[0],m[aG].w[1])&&Q(aD,m[aG].h[0],m[aG].h[1]))return m[aG];}return null;}
  function ai(bJ,aD){const bI=Y(bJ),aC=Y(aD);if(bI>=100&&bI<=114)return{first:'X',second:'XF',display:'EXTRA FIRM',source:'v5_xf_coir_dual_100_114',locked:true};if(aC>=150&&aC<=210&&bI>=80&&bI<=87)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_80_87',locked:true};if(bI>=72&&bI<=79&&aC>=170&&aC<=175)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_72_79_170_175',locked:true};if(bI>=75&&bI<=79&&aC>=165&&aC<=169)return{first:'F',second:'FM',display:'FIRM',source:'v4_firm_75_79_165_169',locked:true};if(aC>=150&&aC<=210&&bI>=115)return{first:'X',second:null,display:'EXTRA FIRM',source:'v4_xf_from_115',locked:true};let bt;const aE=L(bI,aC);if(aE)bt={first:aE.first,second:aE.second,display:aE.display,source:aE.id};else{const p=D(bI);bt={first:e[p],second:null,display:p,source:'base'};}if(bI>=67&&bI<=78&&aC>=150&&aC<=175&&bt.first!=='FM'&&bt.second!=='FM')bt.second='FM';return bt;}
  w.DDFirmnessCore = { limits: c.limits, bands: { softMax: c.base.softMax, mediumMax: c.base.mediumMax, firmMax: c.base.firmMax, extraFirmMin: c.base.extraFirmMin }, recommend: function (weight, height) { var r = ai(weight, height); return { display: r.display, first: r.first, second: r.second, source: r.source }; } };
}(window));
/* SELECTION RULES of the Botanic configuration: one place for the laws the owner set (12 November 2026), shared by the large
   television and the mobile configuration. Pure functions, no page, no store: they decide what the single Add to Bag button
   shows and what the checkout is made of. Formatting of money is left to the screen; nothing here calculates a store price.

   The four steps, in the order the customer makes them: size, firmness, depth, cover.
   The five factors of a price: size, firmness, depth, cover and the promotion Ecwid applies (never its name).

   LAWS
   1. The button is READY only when all four steps are covered. READY lights it (larger, crisp ring); clicking it adds the mattress.
   2. Once the four are covered, changing any one of them keeps the button active: it is READY again for the new configuration.
   3. When the bag holds exactly the four steps, the same button is Go to Checkout (a second click opens the shopping cart).
   4. Whatever is missing is named, so the customer always knows where they are: "Still to choose: Size · Cover".
   5. Go to Checkout opens the SHOPPING CART (Ecwid's own protocol). The order there is built by Ecwid and Equity from the four
      choices and the promotion; the five factors are its lines. The customer enters the e-mail in the cart, then continues to
      checkout. A coupon or an e-mail code is entered there, never here.

   Each choice is an object with a key that identifies the choice (a value, an index or a label); a missing choice is null/undefined. */
(function (g) {
  'use strict';
  var ORDER = [['size', 'Size'], ['firmness', 'Firmness'], ['depth', 'Depth'], ['cover', 'Covers'], ['finish', 'Cover Finish']];
  var ORDER_SHOP = [ORDER[0], ORDER[2], ORDER[1], ORDER[3], ORDER[4]];   // the shop's five options; the television shows four steps (Covers holds the fabric and the Cover Finish)

  /* the names of the choices that are still missing, in the customer's order */
  function missing(sel, order) {
    return (order || ORDER).filter(function (o) { return !(sel && sel[o[0]] && sel[o[0]].key != null && sel[o[0]].key !== ''); }).map(function (o) { return o[1]; });
  }
  function complete(sel) { return missing(sel).length === 0; }

  /* identifies one whole configuration; '' while anything is missing */
  function signature(sel) {
    if (!complete(sel)) return '';
    return ORDER.map(function (o) { return o[0] + '=' + sel[o[0]].key; }).join('|');
  }

  /* the face of the one bag button.
     bagSig: the signature Ecwid confirmed as being in the bag (or '' when nothing is in the bag). */
  function bagFace(sel, bagSig, order) {   // order (optional): the order the screen asks in; the large television asks Size, Depth, Firmness, Cover like the shop's own options
    if (!complete(sel)) return { face: 'add', enabled: false, ready: false, text: 'Add to Bag', guide: 'Still to choose: ' + missing(sel, order).join(' · ') };
    if (bagSig && bagSig === signature(sel)) return { face: 'checkout', enabled: true, ready: false, text: 'Go to Checkout', guide: 'Added to your bag' };
    return { face: 'add', enabled: true, ready: true, text: 'Add to Bag', guide: bagSig ? 'Your new choice is not in the bag yet: Add to Bag again' : 'Ready to order: all four steps are made' };
  }

  /* the lines the shopping cart is built from: the five factors, in order, and the promotion as the store shows it */
  function checkoutLines(sel, promoPct) {
    var lines = ORDER.map(function (o) { return { factor: o[1], value: sel && sel[o[0]] ? sel[o[0]].label : null }; });
    lines.push({ factor: 'Promotion', value: promoPct ? 'Save ' + promoPct + '%' : null });
    return lines;
  }

  var api = { ORDER: ORDER, ORDER_SHOP: ORDER_SHOP, missing: missing, complete: complete, signature: signature, bagFace: bagFace, checkoutLines: checkoutLines };
  g.DDRules = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
}(typeof window !== 'undefined' ? window : globalThis));


  /* BOTANIC EXPERIENCE, VERSION 3 (the owner's V3 books, 15 Dec 2026). One engine for Botanic Dual Plush and Botanic Original.
     Overview (the first screen: the model's preview film, the band, Comfort / Adaptation / Support, Your Selection) · the reading
     (two rows of topics, the questions, Quick Answer / Deep Dive) · A Closer Look · Gallery · the full film · Select & Buy · Review.
     Inherited from the Bio Comfort engine (BC06): one stage in frame units, one state object that keeps the reading place, the entry
     point of the gallery and A Closer Look, and every choice, while the customer moves between screens and the two views.
     Ecwid stays the executor: the host (below) sets the shop's own dropdowns, reads the shop's own price and presses the shop's own
     Add to Bag, only when the customer presses ours. Sizes, depths and fabrics are read from the shop's own options, never typed here;
     no price is calculated here. Reading never selects; a suggestion never selects.
     Placeholders (__X__) are filled in by v3/build-v3.mjs. */
  window.__DDTVX_TV = function (R, H) {
    'use strict';
    var CSS = ".v3{--w:#fff;font-family:Chillax,'Chillax',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--text);-webkit-font-smoothing:antialiased;width:100%;display:flex;justify-content:center;line-height:1.35}:where(.v3) *{box-sizing:border-box;margin:0;padding:0}:where(.v3) :where(button,a,input){font:inherit;color:inherit}:where(.v3) button{background:none;border:0;cursor:pointer;text-align:left}:where(.v3) button:disabled{cursor:default}.v3 b{font-weight:600}.v3 svg{width:calc(var(--u)*16);height:calc(var(--u)*16);flex:none}.v3 :focus-visible{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*2);border-radius:calc(var(--u)*8)}.st{position:relative;background:var(--bg);overflow:hidden}.st>*{position:absolute}.v3 [hidden]{display:none!important}.v3 h1[tabindex=\"-1\"]:focus{outline:none}.hd{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*82);background:var(--w);display:block}.sig{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*6);padding:calc(var(--u)*4) calc(var(--u)*6);display:flex;flex-direction:column;gap:calc(var(--u)*2);border-radius:calc(var(--u)*10)}.sig .n1{font-size:calc(var(--u)*32);font-weight:600;line-height:1.1;letter-spacing:calc(var(--u)*-.2)}.sig .n1 em{font-style:normal;color:var(--acc2,var(--dark))}.sig .n2{font-size:calc(var(--u)*15);font-weight:400;color:var(--text)}.nav{position:absolute;left:calc(var(--u)*468);top:calc(var(--u)*9);display:flex;gap:calc(var(--u)*16)}.nv{width:calc(var(--u)*134);height:calc(var(--u)*65);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*18);font-weight:600;position:relative;color:var(--text)}.nv.on::after{content:'';position:absolute;left:calc(var(--u)*18);right:calc(var(--u)*18);bottom:calc(var(--u)*8);height:calc(var(--u)*4);border-radius:calc(var(--u)*2);background:var(--uline,var(--line))}.nv:hover{color:var(--dark)}.vw{position:absolute;left:calc(var(--u)*1178);top:calc(var(--u)*19);display:flex}.vt{width:calc(var(--u)*166);height:calc(var(--u)*45);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;background:var(--mute)}.vt.on{background:var(--text);color:#fff}.vt:not(.on):hover{background:var(--sel)}.fb{height:calc(var(--u)*51);padding:0 calc(var(--u)*22);border-radius:calc(var(--u)*12);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:inline-flex;align-items:center;justify-content:center;gap:calc(var(--u)*10);white-space:nowrap}.fb:hover{background:var(--line)}.fb.dk{background:var(--text);color:#fff;border-color:var(--text)}.fb.dk:hover{background:var(--dark)}.fb.sm{height:calc(var(--u)*43);font-size:calc(var(--u)*16);padding:0 calc(var(--u)*18)}.fb i,.nv i,.ygl i,.ott i,.sth p i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*4)}.fb.dk svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lk{font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*8);padding:calc(var(--u)*6) calc(var(--u)*4);text-decoration:none}.lk:hover{text-decoration:underline;text-underline-offset:calc(var(--u)*5)}.rt{left:calc(var(--u)*1163);top:calc(var(--u)*104);width:calc(var(--u)*371);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*24);overflow:hidden;display:flex;flex-direction:column}.k-q .rt{left:calc(var(--u)*1145);top:calc(var(--u)*205);width:calc(var(--u)*389);height:calc(var(--u)*730);border-radius:calc(var(--u)*18)}.ysh{background:var(--text);color:#fff;padding:calc(var(--u)*20) calc(var(--u)*24) calc(var(--u)*18);height:calc(var(--u)*97)}.ysh h2{font-size:calc(var(--u)*28);font-weight:600}.ysh p{font-size:calc(var(--u)*17);font-weight:600;margin-top:calc(var(--u)*4);color:#E9DFD6}.ysh.lt{background:none;color:var(--text);height:auto;padding:calc(var(--u)*30) calc(var(--u)*22) calc(var(--u)*6)}.ysh.lt h2{font-size:calc(var(--u)*27)}.yph{display:block;margin:calc(var(--u)*20) auto 0;width:calc(var(--u)*333);height:calc(var(--u)*107);border-radius:calc(var(--u)*6);overflow:hidden}.k-q .yph{width:calc(var(--u)*346);height:calc(var(--u)*111);margin-top:calc(var(--u)*14)}.yph img{width:100%;height:100%;object-fit:cover;display:block}.ygl{display:block;margin:calc(var(--u)*12) auto 0;font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);text-align:center;padding:calc(var(--u)*4) calc(var(--u)*8)}.ys{list-style:none;margin:calc(var(--u)*10) calc(var(--u)*19) 0;border-top:calc(var(--u)*1.5) solid var(--sel)}.k-q .ys{margin-top:calc(var(--u)*24)}.yr{width:100%;height:calc(var(--u)*75);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*4);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.k-q .yr{height:calc(var(--u)*66)}.yr .nu{width:calc(var(--u)*34);font-size:calc(var(--u)*19);font-weight:600}.yr .tx{flex:1;display:flex;flex-direction:column;min-width:0}.yr .tx b{font-size:calc(var(--u)*20)}.k-q .yr .tx b{font-size:calc(var(--u)*19)}.yr .tx span{font-size:calc(var(--u)*16);color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.yr.done .tx span{color:var(--dark);font-weight:600;font-size:calc(var(--u)*15)}.yr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.yr em{font-style:normal;font-size:calc(var(--u)*15);font-weight:600;color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.yr:hover,.yr.cur{background:var(--sel)}.yp{margin:calc(var(--u)*14) calc(var(--u)*23) 0;min-height:calc(var(--u)*58)}.yp .p1{font-size:calc(var(--u)*21);font-weight:600}.yp .p0{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.yp .p0 s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400;margin-left:calc(var(--u)*6)}.yp .pb{font-size:calc(var(--u)*14);font-weight:600;color:var(--dark)}.yp .p2{font-size:calc(var(--u)*14);color:var(--ink2);line-height:1.3}.yrv{margin:auto calc(var(--u)*22) 0;height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--sel);border:calc(var(--u)*1.5) solid var(--fbl,transparent);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.yrv:hover{background:var(--line)}.bag{margin:calc(var(--u)*12) calc(var(--u)*22) calc(var(--u)*22);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--mute);color:#8F8580;font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.bag.ok{background:var(--acc,var(--dark));color:var(--acct,#fff)}.bag.ok:hover{background:var(--acch,var(--text));color:var(--acct,#fff)}.mn{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);pointer-events:none}.mn>*{pointer-events:auto;position:absolute}.kk{font-size:calc(var(--u)*16);font-weight:600;letter-spacing:calc(var(--u)*.6);text-transform:uppercase;color:var(--acc2,var(--dark))}.ovm{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*416);background:var(--w);border-radius:calc(var(--u)*20)}.ovt{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*28);width:calc(var(--u)*560)}.ott{margin-top:calc(var(--u)*16);display:flex;flex-direction:column}.ott span{line-height:1.15;letter-spacing:calc(var(--u)*-.2)}.otx{margin-top:calc(var(--u)*22);font-size:calc(var(--u)*22)}.oac{margin-top:calc(var(--u)*24);display:flex;gap:calc(var(--u)*10)}.oac .fb{height:calc(var(--u)*54)}.oac .fb.dk{border-radius:calc(var(--u)*27);padding:0 calc(var(--u)*26) 0 calc(var(--u)*22)}.olk{margin-top:calc(var(--u)*12);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);padding:calc(var(--u)*6) calc(var(--u)*2)}.pvw{position:absolute}.dp .pvl{position:absolute;right:calc(var(--u)*14);bottom:calc(var(--u)*54);z-index:3;box-sizing:border-box;min-height:calc(var(--u)*44);padding:calc(var(--u)*10) calc(var(--u)*20);border:0;border-radius:calc(var(--u)*10);background:var(--dark);color:#fff;font-family:inherit;font-weight:600;font-size:calc(var(--u)*17);line-height:1.2;cursor:pointer}.dp .pvl:hover{background:var(--text)}.dp .pvl:focus-visible{outline:calc(var(--u)*3) solid #fff;outline-offset:calc(var(--u)*-6)}.pv{position:relative;background:#211b18;overflow:hidden}.pv video{width:100%;height:100%;object-fit:cover;display:block;background:#211b18}.pve{position:absolute;left:0;right:0;bottom:0;padding:calc(var(--u)*10) calc(var(--u)*14);background:rgba(33,27,24,.82);color:#fff;font-size:calc(var(--u)*15)}.pvb{display:flex;justify-content:space-between;align-items:center;margin-top:calc(var(--u)*4);font-size:calc(var(--u)*16);color:var(--ink2)}.pvc{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);padding:calc(var(--u)*4) 0;border-bottom:calc(var(--u)*3) solid var(--uline,var(--line))}.pvb i{font-style:normal;padding:0 calc(var(--u)*8)}.pvw.in{position:relative;display:flex;flex-direction:column;align-items:center}.oband{left:calc(var(--u)*26);top:calc(var(--u)*522);width:calc(var(--u)*1114);height:calc(var(--u)*80);background:var(--text);border-radius:calc(var(--u)*14);display:flex;align-items:stretch;overflow:hidden}.ob{color:#fff;display:flex;align-items:center;padding:0 calc(var(--u)*12);border-left:calc(var(--u)*1.5) solid rgba(255,255,255,.35);margin:calc(var(--u)*16) 0;font-size:calc(var(--u)*18);white-space:nowrap}.ob:hover{background:rgba(255,255,255,.08)}.ob.o0{border:0;margin:0;padding:0 calc(var(--u)*22) 0 0;gap:calc(var(--u)*18);width:calc(var(--u)*312)}.ob.o0 img{width:calc(var(--u)*78);height:calc(var(--u)*76);object-fit:cover;margin:calc(var(--u)*2) 0 0 calc(var(--u)*12);border-radius:calc(var(--u)*4)}.ob.o0 span{display:flex;flex-direction:column}.ob.o0 b{font-size:calc(var(--u)*20)}.ob.o0 small{font-size:calc(var(--u)*14);color:var(--accl,#E9DFD6);display:flex;align-items:center;gap:calc(var(--u)*6)}.ob.o0 svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.ob:nth-child(2){width:calc(var(--u)*222);justify-content:center}.ob:nth-child(3){width:calc(var(--u)*246);justify-content:center}.ob:nth-child(4){flex:1;justify-content:center}.olow{left:calc(var(--u)*26);top:calc(var(--u)*605);width:calc(var(--u)*1114);height:calc(var(--u)*330);background:var(--w);border-radius:calc(var(--u)*20)}.otabs{position:absolute;left:calc(var(--u)*25);top:calc(var(--u)*12);width:calc(var(--u)*540);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.otab,.om{height:calc(var(--u)*51);flex:1;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.otab.on,.om.on{color:var(--text)}.otab.on::after,.om.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.omode{position:absolute;left:calc(var(--u)*697);top:calc(var(--u)*12);width:calc(var(--u)*380);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.olim{position:absolute;left:calc(var(--u)*17);top:calc(var(--u)*77);width:calc(var(--u)*403);height:calc(var(--u)*240);display:flex;flex-direction:column;align-items:center}.oim{width:calc(var(--u)*403);height:calc(var(--u)*190);display:flex;align-items:center;justify-content:center}.oim img{max-width:100%;max-height:100%;object-fit:contain}.olk2,.olk3{font-size:calc(var(--u)*16);font-weight:600;color:var(--dark);display:inline-flex;align-items:center;gap:calc(var(--u)*10);margin-top:calc(var(--u)*10);padding:calc(var(--u)*4)}.olk2 svg,.olk3 svg,.olk svg{width:calc(var(--u)*14);height:calc(var(--u)*14)}.ocard{position:absolute;left:calc(var(--u)*438);top:calc(var(--u)*80);width:calc(var(--u)*640);height:calc(var(--u)*240)}.ocard h2{font-size:calc(var(--u)*30);font-weight:600}.ocard p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*14)}.olk3{position:absolute;left:0;bottom:0;font-size:calc(var(--u)*18)}.band{left:calc(var(--u)*26);top:calc(var(--u)*98);width:calc(var(--u)*1508);display:grid;grid-template-columns:repeat(6,calc(var(--u)*246));column-gap:calc(var(--u)*5.4);row-gap:calc(var(--u)*5)}.tb{height:calc(var(--u)*45);background:var(--w);border-radius:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;display:flex;align-items:center;justify-content:center;border-bottom:calc(var(--u)*2) solid var(--sel)}.tb:hover{background:var(--sel)}.tb.on{background:var(--sel);border-bottom:calc(var(--u)*4) solid var(--dark)}.tb.gv{background:var(--sel)}.lc{left:calc(var(--u)*26);top:calc(var(--u)*205);width:calc(var(--u)*329);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*22) calc(var(--u)*9) 0}.lh{font-size:calc(var(--u)*28);font-weight:600;padding:calc(var(--u)*8) calc(var(--u)*11) calc(var(--u)*22)}.ql{list-style:none}.qb{width:calc(var(--u)*312);height:calc(var(--u)*64);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*18) 0 calc(var(--u)*16);font-size:calc(var(--u)*18);font-weight:600;border-bottom:calc(var(--u)*1.5) solid var(--sel);border-left:calc(var(--u)*5) solid transparent}.ql.dn .qb{height:calc(var(--u)*58);font-size:calc(var(--u)*17)}.qb:hover{background:var(--sel)}.qb.on{background:var(--sel);border-left-color:var(--dark)}.qb svg{width:calc(var(--u)*18);height:calc(var(--u)*18)}.lc .all{position:absolute;left:calc(var(--u)*19);bottom:calc(var(--u)*16);width:calc(var(--u)*268);height:calc(var(--u)*40)}.cc{left:calc(var(--u)*370);top:calc(var(--u)*205);width:calc(var(--u)*760);height:calc(var(--u)*730);background:var(--w);border-radius:calc(var(--u)*18)}.tabs{position:absolute;left:calc(var(--u)*27);top:calc(var(--u)*18);width:calc(var(--u)*702);display:flex;border-bottom:calc(var(--u)*1.5) solid var(--sel)}.tab{flex:1;height:calc(var(--u)*51);display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*20);font-weight:600;color:var(--dark);position:relative}.tab.on{color:var(--text)}.tab.on::after{content:'';position:absolute;left:0;right:0;bottom:calc(var(--u)*-2);height:calc(var(--u)*4);background:var(--uline,var(--line))}.tab:disabled{opacity:.4}.qt{position:absolute;left:calc(var(--u)*29);top:calc(var(--u)*84);width:calc(var(--u)*700);font-size:calc(var(--u)*32);font-weight:600;line-height:1.2}.qf{position:absolute;left:calc(var(--u)*10);top:calc(var(--u)*139);width:calc(var(--u)*740);height:calc(var(--u)*241);display:flex;align-items:center;justify-content:center}.row{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*387);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*16);justify-content:space-between}.row .fb{flex:1}.row .fb.dk{flex:0 0 calc(var(--u)*243);border-radius:calc(var(--u)*26)}.row.one .fb{flex:1}.lead{position:absolute;left:calc(var(--u)*35);top:calc(var(--u)*458);width:calc(var(--u)*690);font-size:calc(var(--u)*24)}.part{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*446);width:calc(var(--u)*690);display:flex;justify-content:space-between;align-items:baseline}.part h2{font-size:calc(var(--u)*22);font-weight:600;color:var(--dark)}.part .pn{font-size:calc(var(--u)*19);font-weight:600}.body{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*492);width:calc(var(--u)*690);font-size:calc(var(--u)*22)}.cc .ft{position:absolute;left:calc(var(--u)*34);top:calc(var(--u)*650);width:calc(var(--u)*690);display:flex;gap:calc(var(--u)*28)}.cc .ft .fb{flex:1}.cc .ft .fb:first-child{flex:0 0 calc(var(--u)*302)}.fig{position:relative;flex:none}.fig>img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:contain;display:block;user-select:none}.fig .lb{position:absolute;white-space:nowrap;line-height:1.1;font-weight:400}.fig .lb b{font-weight:600}.fig .lb.w{color:#fff}.fig .lb.hi{color:var(--dark)}.fig .lb.hi b{color:var(--dark)}.fig .lb[data-lg]{padding:calc(var(--u)*2) calc(var(--u)*6);margin:calc(var(--u)*-2) calc(var(--u)*-6);border-radius:calc(var(--u)*6)}.fig .lb[data-lg].hi{background:var(--sel)}.fig .mk{position:absolute;width:calc(var(--u)*44);height:calc(var(--u)*34);border-radius:calc(var(--u)*7);background:transparent;color:#fff;font-size:calc(var(--u)*16);font-weight:600;display:flex;align-items:center;justify-content:center;z-index:3}.fig .mk.hi,.fig .mk:hover{box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--line)}.fig .hot{position:absolute;z-index:3}.m-all .ah{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*64);display:flex;align-items:center;gap:calc(var(--u)*20)}.ah h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto;padding-left:calc(var(--u)*14)}.ah h1 i{font-style:normal;color:var(--line)}.m-all .cols{left:calc(var(--u)*26);top:calc(var(--u)*172);width:calc(var(--u)*1508);height:calc(var(--u)*763);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*3)}.arow{display:grid;grid-template-columns:repeat(4,1fr);gap:0 calc(var(--u)*20);margin-bottom:calc(var(--u)*18)}.tg h2{font-size:calc(var(--u)*22);font-weight:600;padding:calc(var(--u)*6) calc(var(--u)*20) calc(var(--u)*10)}.tg ol{list-style:none}.ab{width:100%;height:calc(var(--u)*37);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*20);font-size:calc(var(--u)*17)}.ab:hover{background:var(--sel)}.ab svg{width:calc(var(--u)*15);height:calc(var(--u)*15);color:var(--dark)}.m-gal .gh,.m-big .gh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*80);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*22);background:var(--w);border-radius:calc(var(--u)*20) calc(var(--u)*20) 0 0}.gh h1{font-size:calc(var(--u)*30);font-weight:600;margin-right:auto}.m-gal .gg,.m-big .gg{left:calc(var(--u)*26);top:calc(var(--u)*184);width:calc(var(--u)*1114);height:calc(var(--u)*751);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);list-style:none;display:grid;grid-template-columns:repeat(3,calc(var(--u)*354));grid-auto-rows:calc(var(--u)*168);gap:calc(var(--u)*12) calc(var(--u)*14);padding:calc(var(--u)*14) calc(var(--u)*8)}.m-gal .gg.dg{grid-auto-rows:calc(var(--u)*132);gap:calc(var(--u)*12) calc(var(--u)*14)}.gg.dg .gt{height:calc(var(--u)*132);padding:calc(var(--u)*6) calc(var(--u)*8)}.gg.dg .gt .im{height:calc(var(--u)*86)}.gg.dg .gt .cp{margin-top:calc(var(--u)*4);font-size:calc(var(--u)*15)}.gt{width:calc(var(--u)*354);height:calc(var(--u)*168);display:flex;flex-direction:column;align-items:center;border-radius:calc(var(--u)*12);padding:calc(var(--u)*8)}.gt:hover{background:var(--sel)}.gt .im{height:calc(var(--u)*106);width:100%;display:flex;align-items:center;justify-content:center}.gt img{max-width:100%;max-height:100%;object-fit:contain}.gt .cp{font-size:calc(var(--u)*16);font-weight:600;margin-top:calc(var(--u)*7);text-align:center;line-height:1.15}.m-gal .gm,.m-big .gm{left:calc(var(--u)*110);top:calc(var(--u)*184);width:calc(var(--u)*946);height:calc(var(--u)*560);background:var(--w);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*8) calc(var(--u)*6);cursor:zoom-in}.m-gal .gx,.m-big .gx{top:calc(var(--u)*184);width:calc(var(--u)*84);height:calc(var(--u)*560);background:var(--w);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*8);font-size:calc(var(--u)*17);font-weight:600;color:var(--dark)}.gx.pr{left:calc(var(--u)*26)}.gx.nx{left:calc(var(--u)*1056);flex-direction:column-reverse}.gx svg{width:calc(var(--u)*34);height:calc(var(--u)*34);padding:calc(var(--u)*7);border-radius:50%;background:var(--sel);box-sizing:border-box;transition:background .15s}.gx:hover svg,.gx:focus-visible svg{background:var(--text);color:#fff}.m-gal .gs,.m-big .gs{left:calc(var(--u)*26);top:calc(var(--u)*744);width:calc(var(--u)*1114);height:calc(var(--u)*91);background:var(--w);list-style:none;display:flex;gap:calc(var(--u)*7);align-items:center;padding:0 calc(var(--u)*20);border-top:calc(var(--u)*1.5) solid var(--sel)}.gs li{flex:1 1 0;min-width:0;max-width:calc(var(--u)*92)}.gsb{width:100%;height:calc(var(--u)*66);border-radius:calc(var(--u)*9);padding:calc(var(--u)*3);display:flex;align-items:center;justify-content:center;border:calc(var(--u)*2.5) solid transparent;background:var(--bg);opacity:.78}.gsb:hover{opacity:1;border-color:var(--line)}.gsb.on{opacity:1;border-color:var(--dark);background:var(--w)}.gsb img{max-width:100%;max-height:100%;object-fit:contain}.gm img{max-width:100%;max-height:100%;object-fit:contain}.m-gal .gn,.m-big .gn{left:calc(var(--u)*26);top:calc(var(--u)*835);width:calc(var(--u)*1114);height:calc(var(--u)*100);background:var(--w);border-radius:0 0 calc(var(--u)*20) calc(var(--u)*20);display:flex;align-items:center;gap:calc(var(--u)*14);padding:0 calc(var(--u)*20)}.gn p{font-size:calc(var(--u)*20);font-weight:600;margin:0 auto 0 calc(var(--u)*6)}.ov{left:0;top:0;width:calc(var(--u)*1560);height:calc(var(--u)*960);background:rgba(33,27,24,.94);z-index:20}.bgh{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*20);width:calc(var(--u)*1500);display:flex;align-items:center;gap:calc(var(--u)*14);color:#fff}.bgh h1{font-size:calc(var(--u)*26);font-weight:600;margin-right:auto}.xc{width:calc(var(--u)*51);height:calc(var(--u)*51);border-radius:calc(var(--u)*12);background:var(--sel);color:var(--text);display:flex;align-items:center;justify-content:center}.xc svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.bgi{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*92);width:calc(var(--u)*1500);height:calc(var(--u)*846);display:flex;align-items:center;justify-content:center}.bgi img{max-width:100%;max-height:100%;object-fit:contain}.dp .m-gal .gg.dg{grid-template-columns:repeat(20,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));grid-auto-rows:auto;gap:calc(var(--u)*10);padding:calc(var(--u)*12)}.dp .gg.dg li{display:flex;min-width:0;min-height:0}.dp .gg.dg li:nth-child(-n+8){grid-column:span 5}.dp .gg.dg li:nth-child(n+9){grid-column:span 4}.dp .gg.dg .gt{width:100%;height:100%;min-height:0;padding:calc(var(--u)*8) calc(var(--u)*8) calc(var(--u)*6)}.dp .gg.dg .gt .im{flex:1 1 0;min-height:0;height:auto}.dp .gg.dg .gt .cp{flex:none;margin-top:calc(var(--u)*5);font-size:calc(var(--u)*15)}.dp .gg.dg .gt img,.dp .gm img,.dp .bgi img{width:100%;height:100%;max-width:none;max-height:none;object-fit:contain}.m-study .sh{left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*130)}.sh .kk{position:absolute;left:calc(var(--u)*22);top:calc(var(--u)*24);font-size:calc(var(--u)*16)}.sh h1{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*50);font-size:calc(var(--u)*42);font-weight:600}.sh .fb{position:absolute;right:calc(var(--u)*29);top:calc(var(--u)*34);width:calc(var(--u)*262)}.m-study .sfig{left:calc(var(--u)*34);top:calc(var(--u)*240);width:calc(var(--u)*888);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);display:flex;align-items:center;justify-content:center}.m-study .sic{left:calc(var(--u)*946);top:calc(var(--u)*240);width:calc(var(--u)*581);height:calc(var(--u)*642);background:var(--w);border-radius:calc(var(--u)*18);padding:calc(var(--u)*16) calc(var(--u)*30) 0}.sh.hs h1{top:calc(var(--u)*42)}.sh .sb{position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*97);width:calc(var(--u)*1000);font-size:calc(var(--u)*18);color:var(--ink2,var(--text))}.m-study .sfig.lay{overflow:hidden}.lyb{position:relative}.lyb .lyp{position:absolute;display:block;max-width:none;user-select:none}.lyb .bd{position:absolute;z-index:1;background:transparent;border:0;border-radius:calc(var(--u)*14);cursor:pointer;transition:background .15s,box-shadow .15s}.lyb .bd.hi{background:rgba(120,78,61,.10);box-shadow:inset 0 0 0 calc(var(--u)*3) var(--dark)}.lyb .gb{position:absolute;left:calc(var(--u)*44);width:calc(var(--u)*6);border-radius:calc(var(--u)*3);background:var(--line)}.lyb .gl{position:absolute;left:calc(var(--u)*8);width:calc(var(--u)*30);display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;transform:rotate(180deg);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2,var(--text));white-space:nowrap;overflow:hidden}.lyb .ld{position:absolute;height:0;border-top:calc(var(--u)*2) dotted var(--line);transform:translateY(calc(var(--u)*-1))}.lyb .mk{position:absolute;z-index:3;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);font-weight:600;display:flex;align-items:center;justify-content:center;padding:0;border:0}.lyb .mk:hover,.lyb .mk.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.lyb .chs{position:absolute;left:calc(var(--u)*24);right:calc(var(--u)*24);list-style:none;display:flex;gap:calc(var(--u)*8);height:calc(var(--u)*46)}.lyb .chs li{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:0 calc(var(--u)*8);border-radius:calc(var(--u)*10);background:var(--sel);color:var(--text);font-size:calc(var(--u)*13);font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1.2}.si.six{display:grid;grid-template-rows:repeat(4,1fr);height:calc(100% - calc(var(--u)*4))}.si.six li{margin:0;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*8) calc(var(--u)*54);min-height:0;overflow:hidden}.si.six .no{top:calc(var(--u)*14);font-size:calc(var(--u)*20);left:calc(var(--u)*6)}.si.six h2{font-size:calc(var(--u)*23);line-height:1.2}.si.six p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*4);line-height:1.3}.si.six .no{margin-top:0}.m-study .sic:has(.si.six){padding:calc(var(--u)*14) calc(var(--u)*26) 0}.m-study .sic:has(.si.six) .cta{height:calc(var(--u)*54);bottom:calc(var(--u)*22)}.m-study .sic:has(.si.six) .si.six{height:calc(100% - calc(var(--u)*82))}.si.six li.hi{background:var(--sel)}.pt .m-study .sic:has(.si.six) .si.six{grid-template-columns:1fr 1fr;grid-template-rows:repeat(2,1fr);grid-auto-flow:column;column-gap:calc(var(--u)*30);height:calc(100% - calc(var(--u)*92))}.pt .si.six p{font-size:calc(var(--u)*19)}.si{list-style:none}.si li{position:relative;padding:calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*26) calc(var(--u)*58);border-bottom:calc(var(--u)*1.5) solid var(--sel);margin-bottom:calc(var(--u)*12);border-radius:calc(var(--u)*10)}.si li:last-child{border-bottom:0}.si li.hi{background:var(--sel)}.si .no{position:absolute;left:calc(var(--u)*4);top:calc(var(--u)*14);font-size:calc(var(--u)*19);font-weight:600;color:var(--dark)}.si h2{font-size:calc(var(--u)*23);font-weight:600}.si p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*8)}.sic .cta{position:absolute;left:calc(var(--u)*33);right:calc(var(--u)*33);bottom:calc(var(--u)*33);height:calc(var(--u)*60)}.m-study .sn{left:calc(var(--u)*26);top:calc(var(--u)*893);width:calc(var(--u)*1508);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:space-between;padding:0 calc(var(--u)*14) 0 calc(var(--u)*20)}.sn nav{display:flex;gap:calc(var(--u)*13)}.sno{width:calc(var(--u)*80);height:calc(var(--u)*46);border-radius:calc(var(--u)*10);background:var(--w);font-size:calc(var(--u)*18);font-weight:600;display:flex;align-items:center;justify-content:center}.sno.on{background:var(--text);color:#fff}.sno:hover:not(.on){background:var(--sel)}.m-fit::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-fit .kk2{left:calc(var(--u)*61);top:calc(var(--u)*135);font-size:calc(var(--u)*18);font-weight:600;color:var(--dark)}.m-fit .ft1{left:calc(var(--u)*60);top:calc(var(--u)*168);font-size:calc(var(--u)*41);font-weight:600}.m-fit .fitf{position:absolute;left:calc(var(--u)*62);top:calc(var(--u)*258)}.m-fit .fi{left:calc(var(--u)*600);top:calc(var(--u)*250);width:calc(var(--u)*510);height:calc(var(--u)*560);display:flex;flex-direction:column;gap:calc(var(--u)*30)}.fi section{font-size:calc(var(--u)*20)}.fi h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*8)}.fi section.alt{position:absolute;left:calc(var(--u)*-517);top:calc(var(--u)*392);width:calc(var(--u)*1000);background:var(--sel);border-radius:calc(var(--u)*16);padding:calc(var(--u)*20) calc(var(--u)*24)}.fi section.alt h2{font-size:calc(var(--u)*25)}.fi section.alt p{font-size:calc(var(--u)*22)}.m-fit .ft{left:calc(var(--u)*59);top:calc(var(--u)*835);width:calc(var(--u)*1047);display:flex;gap:calc(var(--u)*23)}.m-fit .ft .fb{flex:1;height:calc(var(--u)*57)}.m-film::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-film .fmh{left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*96);display:flex;align-items:center;padding:0 calc(var(--u)*29) 0 calc(var(--u)*27)}.fmh h1{font-size:calc(var(--u)*29);font-weight:600;margin-right:auto}.fmh h1 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*8)}.m-film .fmp{left:calc(var(--u)*45);top:calc(var(--u)*201);width:calc(var(--u)*1076);height:calc(var(--u)*610);background:#211b18;border-radius:calc(var(--u)*8);overflow:hidden}.fmp iframe{width:100%;height:100%;border:0;display:block}.fmpo{width:100%;height:100%;position:relative;display:block}.fmpo img{width:100%;height:100%;object-fit:contain;display:block}.fmpo span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:calc(var(--u)*12);align-items:center;background:rgba(33,27,24,.8);color:#fff;border-radius:calc(var(--u)*30);padding:calc(var(--u)*14) calc(var(--u)*26);font-size:calc(var(--u)*20);font-weight:600}.fmpo span svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.m-film .fmf{left:calc(var(--u)*45);top:calc(var(--u)*826);width:calc(var(--u)*1076);height:calc(var(--u)*90);display:flex;align-items:center;justify-content:space-between}.fmf p{font-size:calc(var(--u)*23);font-weight:600;display:flex;flex-direction:column}.fmf small{font-size:calc(var(--u)*15);font-weight:400;color:var(--ink2)}.fmf .fb{width:calc(var(--u)*341);height:calc(var(--u)*54)}.m-step::before,.m-review::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*104);width:calc(var(--u)*1114);height:calc(var(--u)*831);background:var(--w);border-radius:calc(var(--u)*20)}.m-step .sth,.m-review .sth{left:calc(var(--u)*62);top:calc(var(--u)*126);width:calc(var(--u)*1040);display:flex;justify-content:space-between;align-items:baseline}.sth h1{font-size:calc(var(--u)*39);font-weight:600}.sth p{font-size:calc(var(--u)*19);font-weight:600;color:var(--ink2)}.m-step .sbody{left:calc(var(--u)*62);top:calc(var(--u)*220);width:calc(var(--u)*1040);height:calc(var(--u)*560)}.s2{font-size:calc(var(--u)*23);font-weight:600;margin:calc(var(--u)*4) 0 calc(var(--u)*16)}.s3{font-size:calc(var(--u)*21);font-weight:600;margin:calc(var(--u)*30) 0 calc(var(--u)*14)}.s3 i{font-style:normal;color:var(--line);padding:0 calc(var(--u)*6)}.sz{display:grid;grid-template-columns:repeat(3,calc(var(--u)*332));grid-auto-rows:calc(var(--u)*56);gap:calc(var(--u)*9) calc(var(--u)*18);margin-top:calc(var(--u)*4)}.zt{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*10);padding:0 calc(var(--u)*16);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*10);font-size:calc(var(--u)*16);text-decoration:none;background:var(--w)}.zt b{font-weight:600}.zt:hover{background:var(--sel)}.zt.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.zt.on svg{color:var(--dark)}.zt.cu{background:var(--bg);font-weight:600}.dl{display:flex;gap:calc(var(--u)*40);align-items:flex-start;margin-top:calc(var(--u)*40)}.dl .dfig{border-radius:calc(var(--u)*10);overflow:hidden}.dr{display:flex;flex-direction:column;gap:calc(var(--u)*24);width:calc(var(--u)*491)}.dn{margin-top:calc(var(--u)*46);position:relative}.dn h2{font-size:calc(var(--u)*25);font-weight:600}.dn .fb{position:absolute;right:calc(var(--u)*15);top:calc(var(--u)*-4);width:calc(var(--u)*315);height:calc(var(--u)*49)}.dn p{font-size:calc(var(--u)*22);margin-top:calc(var(--u)*16);width:calc(var(--u)*960)}.k-depth .lk{margin-top:calc(var(--u)*-6)}.inp{display:flex;gap:calc(var(--u)*30);align-items:flex-end}.inp label{display:flex;flex-direction:column;gap:calc(var(--u)*8);font-size:calc(var(--u)*19);font-weight:600}.inp input{width:calc(var(--u)*300);height:calc(var(--u)*54);border:calc(var(--u)*1.5) solid var(--line);border-radius:calc(var(--u)*10);padding:0 calc(var(--u)*16);font-size:calc(var(--u)*22);background:var(--w)}.inp input:focus{outline:calc(var(--u)*3) solid var(--dark);outline-offset:calc(var(--u)*1)}.sgl{font-size:calc(var(--u)*18);color:var(--ink2);max-width:calc(var(--u)*420);padding-bottom:calc(var(--u)*4)}.sgl b{color:var(--dark)}.fc{display:grid;gap:calc(var(--u)*14)}.fc.n3{grid-template-columns:repeat(3,calc(var(--u)*330))}.fc.n4{grid-template-columns:repeat(4,calc(var(--u)*244))}.gd{font-size:calc(var(--u)*23);margin-top:calc(var(--u)*26);width:calc(var(--u)*1000)}.gl2{display:flex;gap:calc(var(--u)*40);margin-top:calc(var(--u)*10)}.cv{display:grid;grid-template-columns:repeat(2,calc(var(--u)*504));gap:calc(var(--u)*16) calc(var(--u)*18);margin-bottom:calc(var(--u)*26)}.cv{grid-auto-rows:calc(var(--u)*83)}.cv .cc{grid-auto-rows:auto;grid-template-rows:auto auto}.cv .cc{height:calc(var(--u)*83);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);padding:0 calc(var(--u)*22);display:grid;grid-template-columns:1fr calc(var(--u)*24);align-content:center;column-gap:calc(var(--u)*10);position:static;width:auto;background:var(--w)}.cv .cc b{font-size:calc(var(--u)*21)}.cv .cc span{font-size:calc(var(--u)*16);grid-column:1}.cv .cc svg{grid-row:1/3;grid-column:2;align-self:center;width:calc(var(--u)*22);height:calc(var(--u)*22)}.cv .cc:hover{background:var(--sel)}.cv .cc.on{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark)}.cv .cc.on svg{color:var(--dark)}.note{font-size:calc(var(--u)*18);color:var(--ink2);margin-top:calc(var(--u)*16)}.m-step .slk{left:calc(var(--u)*62);top:calc(var(--u)*793);width:calc(var(--u)*1040);display:flex;gap:calc(var(--u)*21)}.m-step .slk .fb{width:calc(var(--u)*327);font-weight:600;background:var(--bg)}.m-step .slk .fb:hover{background:var(--sel)}.m-step .ft,.m-review .ft{left:calc(var(--u)*63);top:calc(var(--u)*862);width:calc(var(--u)*1024);display:flex;justify-content:space-between}.m-step .ft .fb:first-child,.m-review .ft .fb:first-child{width:calc(var(--u)*210);height:calc(var(--u)*49)}.m-step .ft .fb.dk,.m-review .ft .fb.dk{width:calc(var(--u)*367);height:calc(var(--u)*49)}.m-review .rv{left:calc(var(--u)*65);top:calc(var(--u)*240);width:calc(var(--u)*1020);display:flex;flex-direction:column;gap:calc(var(--u)*20)}.rr{height:calc(var(--u)*90);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*12);display:grid;grid-template-columns:calc(var(--u)*320) 1fr calc(var(--u)*120);align-items:center;padding:0 calc(var(--u)*22)}.rr b{font-size:calc(var(--u)*21)}.rr span{font-size:calc(var(--u)*18);color:var(--ink2)}.rr.done span{color:var(--text);font-weight:600;font-size:calc(var(--u)*20)}.rr.need{border:calc(var(--u)*2.5) solid var(--dark);background:var(--sel)}.rr .fb{width:calc(var(--u)*117);height:calc(var(--u)*50);padding:0}.m-review .rs{left:calc(var(--u)*65);top:calc(var(--u)*705);width:calc(var(--u)*1020)}.rs h2{font-size:calc(var(--u)*26);font-weight:600}.rs p{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*6)}.rs .rp{font-size:calc(var(--u)*24);font-weight:600;color:var(--dark)}.rs .rp s{font-size:calc(var(--u)*17);color:var(--ink2);font-weight:400}.toast{left:50%;top:calc(var(--u)*92);transform:translateX(-50%) translateY(calc(var(--u)*-12));background:var(--text);color:#fff;font-size:calc(var(--u)*17);font-weight:600;padding:calc(var(--u)*12) calc(var(--u)*22);border-radius:calc(var(--u)*12);opacity:0;transition:.25s;pointer-events:none;z-index:30;max-width:calc(var(--u)*700);text-align:center}.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}.full .mn{height:calc(var(--u)*960)}@media (prefers-reduced-motion:reduce){.v3 *{transition:none!important;animation:none!important}}.dl0{color:var(--ink2);font-weight:600}.dl1{color:var(--dark);font-weight:600}.dl1 small,.pr small{font-weight:400;color:var(--ink2);font-size:.86em}.cv .cc span .dl0,.cv .cc span .dl1{font-size:calc(var(--u)*15)}.s2.szh{display:flex;justify-content:space-between;align-items:baseline;width:calc(var(--u)*1032)}.s2.szh span{font-size:calc(var(--u)*15);font-weight:600;letter-spacing:.02em;padding:calc(var(--u)*5) calc(var(--u)*12);border-radius:calc(var(--u)*8);background:var(--sel)}.s2.szh span i{font-style:normal;opacity:.5}.m-research::before{content:'';position:absolute;left:calc(var(--u)*26);top:calc(var(--u)*96);width:calc(var(--u)*1508);height:calc(var(--u)*851);background:var(--w);border-radius:calc(var(--u)*20)}.m-research .rsh{left:calc(var(--u)*60);top:calc(var(--u)*118);width:calc(var(--u)*1400)}.m-research .rsh .kk2{position:static;font-size:calc(var(--u)*18);font-weight:600;color:var(--dark);margin-bottom:calc(var(--u)*6)}.m-research .rsh h1{font-size:calc(var(--u)*39);font-weight:600}.m-research .rsl{left:calc(var(--u)*60);top:calc(var(--u)*222);width:calc(var(--u)*1440);list-style:none;display:flex;flex-direction:column;gap:calc(var(--u)*22)}.rsl li{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--u)*40);min-height:calc(var(--u)*150);padding:calc(var(--u)*20) calc(var(--u)*24);border-radius:calc(var(--u)*16);background:var(--bg)}.rsl h2{font-size:calc(var(--u)*24);font-weight:600;margin-bottom:calc(var(--u)*10)}.rsl p{font-size:calc(var(--u)*20);max-width:calc(var(--u)*1000)}.rsl .rsa{flex:none;width:calc(var(--u)*277);height:calc(var(--u)*56);display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*8);text-decoration:none}.m-research .rsn{left:calc(var(--u)*60);top:calc(var(--u)*768);width:calc(var(--u)*1440);font-size:calc(var(--u)*21);font-weight:600;padding:calc(var(--u)*14) calc(var(--u)*20);border-left:calc(var(--u)*4) solid var(--dark);background:var(--sel);border-radius:0 calc(var(--u)*12) calc(var(--u)*12) 0}.m-research .ft{left:calc(var(--u)*58);top:calc(var(--u)*862);display:flex;gap:calc(var(--u)*20)}.m-research .ft .fb{height:calc(var(--u)*57);min-width:calc(var(--u)*324)}.pt .hd{width:calc(var(--u)*1166);height:calc(var(--u)*150)}.pt .nav{left:calc(var(--u)*26);top:calc(var(--u)*86);width:calc(var(--u)*1114);gap:calc(var(--u)*10)}.pt .nv{flex:1;height:calc(var(--u)*56);font-size:calc(var(--u)*21);background:var(--bg);border-radius:calc(var(--u)*10)}.pt .nv.on{background:var(--sel)}.pt .nv.on::after{bottom:calc(var(--u)*6)}.pt .vw{left:calc(var(--u)*808)}.pt .mn{top:calc(var(--u)*68);width:calc(var(--u)*1166)}.pt .ov{width:calc(var(--u)*1166);height:100%}.pt .toast{top:calc(var(--u)*160);font-size:calc(var(--u)*19);max-width:calc(var(--u)*900)}.pt .band{width:calc(var(--u)*1114);grid-template-columns:repeat(6,1fr);column-gap:calc(var(--u)*6)}.pt .tb{font-size:calc(var(--u)*17)}.pt .rt{left:calc(var(--u)*26);top:calc(var(--u)*1018);width:calc(var(--u)*1114);height:calc(var(--u)*302);border-radius:calc(var(--u)*20);display:grid;grid-template-columns:calc(var(--u)*292) minmax(0,1fr) calc(var(--u)*300);grid-template-rows:calc(var(--u)*62) 1fr calc(var(--u)*58) calc(var(--u)*62);grid-template-areas:\"h h h\" \"ph st pr\" \"gl st rv\" \"gl st bg\"}.pt .ysh{grid-area:h;height:calc(var(--u)*62);display:flex;align-items:baseline;gap:calc(var(--u)*18);padding:calc(var(--u)*14) calc(var(--u)*24)}.pt .ysh.lt{padding:calc(var(--u)*14) calc(var(--u)*24);background:var(--sel)}.pt .ysh h2{font-size:calc(var(--u)*27)}.pt .ysh p{margin:0;font-size:calc(var(--u)*18)}.pt .yph{grid-area:ph;margin:calc(var(--u)*14) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);height:auto;min-height:calc(var(--u)*90)}.pt .ygl{grid-area:gl;margin:calc(var(--u)*8) 0 0 calc(var(--u)*20);width:calc(var(--u)*262);font-size:calc(var(--u)*17)}.pt .ys{grid-area:st;min-width:0;margin:calc(var(--u)*8) calc(var(--u)*12) calc(var(--u)*8) calc(var(--u)*18);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:calc(var(--u)*18);border-top:0;align-content:start}.pt .yr{height:calc(var(--u)*84);border-bottom:calc(var(--u)*1.5) solid var(--sel)}.pt .yr .tx b{font-size:calc(var(--u)*20)}.pt .yr .tx span{font-size:calc(var(--u)*17)}.pt .yr.done .tx span{font-size:calc(var(--u)*16)}.pt .yp{grid-area:pr;margin:calc(var(--u)*12) calc(var(--u)*20) 0 calc(var(--u)*4);min-height:0}.pt .yp .p2,.pt .yp .pb{font-size:calc(var(--u)*15)}.pt .yrv{grid-area:rv;margin:calc(var(--u)*6) calc(var(--u)*20) 0 calc(var(--u)*4);height:calc(var(--u)*48)}.pt .bag{grid-area:bg;margin:calc(var(--u)*8) calc(var(--u)*20) calc(var(--u)*14) calc(var(--u)*4);height:calc(var(--u)*48)}.pt .m-all .ah,.pt .m-all .cols{width:calc(var(--u)*1114)}.pt .m-all .cols{height:auto;min-height:calc(var(--u)*763)}.pt .m-all .ah .fb{font-size:calc(var(--u)*17)}.pt .ab{font-size:calc(var(--u)*17.5);height:auto;min-height:calc(var(--u)*37);padding:calc(var(--u)*4) calc(var(--u)*18)}.pt .m-study .sh{width:calc(var(--u)*1114)}.pt .m-study .sfig{left:calc(var(--u)*26);width:calc(var(--u)*1114)}.pt .m-study .sic{left:calc(var(--u)*26);top:calc(var(--u)*896);width:calc(var(--u)*1114);height:calc(var(--u)*470);padding:calc(var(--u)*18) calc(var(--u)*34) 0}.pt .si p{font-size:calc(var(--u)*20)}.pt .m-study .sn{top:calc(var(--u)*1380);width:calc(var(--u)*1114)}.pt.k-research .mn::before,.pt .m-research::before{width:calc(var(--u)*1114)}.pt .m-research .rsh,.pt .m-research .rsl,.pt .m-research .rsn{width:calc(var(--u)*1060)}.pt .rsl p{max-width:calc(var(--u)*700);font-size:calc(var(--u)*21)}.pt .rsl .rsa{width:calc(var(--u)*236)}.pt .m-research .ft .fb{min-width:calc(var(--u)*300)}.pt .sgl{font-size:calc(var(--u)*17.5)}.pt .zt{font-size:calc(var(--u)*17)}.lc .cmo{margin:calc(var(--u)*-16) calc(var(--u)*7) calc(var(--u)*12);font-size:calc(var(--u)*16)}.how{display:flex;align-items:center;gap:calc(var(--u)*10);font-size:calc(var(--u)*17);line-height:1.3;color:var(--text);background:var(--sel);border-radius:calc(var(--u)*10);padding:calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*8) calc(var(--u)*12);margin:0 0 calc(var(--u)*14);width:max-content;max-width:calc(var(--u)*1032)}.how svg{width:calc(var(--u)*26);height:calc(var(--u)*26);color:var(--dark)}.how b{font-weight:600}.dr .how{width:auto;margin:0}.sz{grid-auto-rows:calc(var(--u)*52);gap:calc(var(--u)*8) calc(var(--u)*18)}.zt{justify-content:flex-start;gap:calc(var(--u)*12);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease,background .12s ease;cursor:pointer}.zt span{flex:1;min-width:0}.zt .rd{width:calc(var(--u)*20);height:calc(var(--u)*20);border-radius:50%;border:calc(var(--u)*2) solid var(--line);flex:none;display:flex;align-items:center;justify-content:center;background:var(--w)}.zt .rd svg{width:calc(var(--u)*22);height:calc(var(--u)*22);color:var(--dark)}.zt:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);background:var(--w);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.zt:hover .rd{border-color:var(--dark)}.zt.on,.zt.on:hover{background:var(--sel);border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.zt.on .rd{border:0;background:none}.zt.cu .rd{display:none}.zt.cu{box-shadow:none;border-style:dashed}.cv{grid-auto-rows:auto}.cv .cc.fab{height:calc(var(--u)*96);grid-template-columns:calc(var(--u)*76) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fab .sw{grid-row:1/3;grid-column:1;width:calc(var(--u)*76);height:calc(var(--u)*76);border-radius:calc(var(--u)*10);background:var(--sel) center/cover no-repeat;box-shadow:inset 0 0 0 calc(var(--u)*1.5) rgba(0,0,0,.08)}.cv .cc.fab b{grid-column:2;align-self:end}.cv .cc.fab span{grid-column:2;align-self:start}.cv .cc.fab svg{grid-column:3}.cv .cc.fab:hover,.cv .cc.fdr:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--dark);box-shadow:0 calc(var(--u)*8) calc(var(--u)*14) calc(var(--u)*-8) rgba(0,0,0,.35),0 calc(var(--u)*3) 0 var(--line)}.cv .cc.fab.on,.cv .cc.fdr.on{border:calc(var(--u)*2.5) solid var(--dark);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.cv .cc.fdr{height:calc(var(--u)*132);grid-template-columns:calc(var(--u)*210) 1fr calc(var(--u)*24);grid-template-rows:auto auto;column-gap:calc(var(--u)*18);padding:0 calc(var(--u)*22) 0 calc(var(--u)*10);border:calc(var(--u)*1.5) solid var(--line);box-shadow:0 calc(var(--u)*3) 0 var(--sel);transition:transform .12s ease,box-shadow .12s ease}.cv .cc.fdr .fd{grid-row:1/3;grid-column:1;height:calc(var(--u)*112);border-radius:calc(var(--u)*10);background:var(--bg);display:flex;align-items:center;justify-content:center;position:relative;padding:calc(var(--u)*22) calc(var(--u)*10) calc(var(--u)*8)}.cv .cc.fdr .fd svg{width:100%;height:100%;color:var(--text)}.cv .cc.fdr .fd em{position:absolute;left:calc(var(--u)*8);top:calc(var(--u)*6);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:var(--w);border-radius:calc(var(--u)*6);padding:calc(var(--u)*1) calc(var(--u)*8)}.cv .cc.fdr b{grid-column:2;align-self:end}.cv .cc.fdr span{grid-column:2;align-self:start}.cv .cc.fdr>svg{grid-column:3;grid-row:1/3}.yph.cut{height:calc(var(--u)*128);background:var(--bg);padding:calc(var(--u)*8) calc(var(--u)*14)}.yph.cut img{object-fit:contain}.pt .yph.cut{height:calc(var(--u)*112);min-height:0;padding:calc(var(--u)*6) calc(var(--u)*10)}.pt .how{font-size:calc(var(--u)*19.5)}.pt .how svg{width:calc(var(--u)*28);height:calc(var(--u)*28)}.pt .yph:not(.cut){min-height:0;align-self:start}.pt .yph:not(.cut) img{height:auto}.pbr{display:block;height:.5em}.ocard.l1 p{font-size:calc(var(--u)*19.5);margin-top:calc(var(--u)*12)}.ocard.l2{top:calc(var(--u)*64);height:calc(var(--u)*256)}.ocard.l2 p{font-size:calc(var(--u)*17);margin-top:calc(var(--u)*8)}.ocard.l2 h2{font-size:calc(var(--u)*27)}.ocard .pbr{height:.35em}.body.two{font-size:calc(var(--u)*19.5)}.body.two .pbr{height:.3em}.ovt .kk.kl{font-size:calc(var(--u)*13.5);letter-spacing:calc(var(--u)*.4)}.otx.l1{font-size:calc(var(--u)*19);margin-top:calc(var(--u)*18)}.otx .pbr{height:.35em}.ovt.tight .ott{margin-top:calc(var(--u)*10)}.ovt.tight .otx{margin-top:calc(var(--u)*12)}.ovt.tight .oac{margin-top:calc(var(--u)*16)}.ovt.tight .olk{margin-top:calc(var(--u)*4)}.fig.clip{position:relative;flex:none;overflow:hidden;border-radius:calc(var(--u)*14);background:#34342d}.fig.clip.ct{background:#0b0b0a}.fig.clip>img.fp{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover}.fig.clip.ct>img.fp{object-fit:contain}.fig.clip video{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;background:transparent;z-index:2}.fig.clip.ct video{object-fit:contain}.fig.clip .fcap{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:calc(var(--u)*26) calc(var(--u)*14) calc(var(--u)*9);font-size:calc(var(--u)*12.5);font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#FBFBEF;background:linear-gradient(to top,rgba(30,30,25,.6),rgba(30,30,25,0));pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fig.clip .cpl{position:absolute;left:0;top:0;right:0;bottom:0;z-index:4;display:flex;align-items:center;justify-content:center;background:transparent;border-radius:inherit;padding:0;cursor:pointer}.fig.clip .cpl i{display:none;width:calc(var(--u)*56);height:calc(var(--u)*56);border-radius:50%;background:rgba(251,251,239,.94);color:var(--text);align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*6) calc(var(--u)*18) rgba(0,0,0,.32)}.fig.clip .cpl i svg{width:calc(var(--u)*22);height:calc(var(--u)*22);margin-left:calc(var(--u)*3)}.fig.clip.hold .cpl i{display:flex}.fig.clip .cpl:focus-visible{outline:calc(var(--u)*3) solid var(--text);outline-offset:calc(var(--u)*-3)}.oim.fig.clip{width:calc(var(--u)*403);height:calc(var(--u)*190)}.lv{position:relative;background:#fbfaf7;color:var(--text);border:calc(var(--u)*1.5) solid var(--sel);border-radius:calc(var(--u)*18);box-shadow:0 calc(var(--u)*8) calc(var(--u)*16) calc(var(--u)*-12) rgba(0,0,0,.28);cursor:pointer;text-decoration:none;transition:transform .14s ease,border-color .14s ease,background .14s ease;text-align:center}.lv:hover{transform:translateY(calc(var(--u)*-2));border-color:var(--text)}.lv b{font-weight:600;color:inherit}.lv .dots{display:flex;gap:calc(var(--u)*7);justify-content:center}.lv .dots s,.lv .lvb s{text-decoration:none;display:block}.lv .dots s{width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%;background:var(--text)}.lv .lvb{display:flex;gap:calc(var(--u)*5)}.lv .lvb s{flex:1;height:calc(var(--u)*8);border-radius:calc(var(--u)*4);background:#d9d6cf}.lv .lvb s.f{background:var(--text)}.lv .rg{color:var(--text);font-size:calc(var(--u)*16)}.lv .pr{font-style:normal;font-size:calc(var(--u)*15);color:var(--ink2)}.lv .pr .dl0,.lv .pr .dl1{color:inherit}.lv .tag{position:absolute;top:calc(var(--u)*8);right:calc(var(--u)*8);font-style:normal;font-size:calc(var(--u)*12.5);font-weight:600;background:transparent;color:var(--text);border:calc(var(--u)*1.5) solid var(--text);border-radius:calc(var(--u)*8);padding:calc(var(--u)*1) calc(var(--u)*8);display:inline-flex;align-items:center;gap:calc(var(--u)*4)}.lv .tag svg{width:calc(var(--u)*12);height:calc(var(--u)*12)}.lv.sug:not(.on){border-color:var(--text)}.lv.on,.lv.on:hover{background:var(--text);color:#fff;border-color:var(--text);transform:none}.lv.on .dots s{background:#fff}.lv.on .lvb s{background:rgba(255,255,255,.34)}.lv.on .lvb s.f{background:#fff}.lv.on .rg,.lv.on .pr,.lv.on .pr .dl0,.lv.on .pr small,.lv.on .sh2{color:#fff}.lv.on .tag{color:#fff;border-color:rgba(255,255,255,.7)}.lv.on svg{color:#fff}.lv.lf{min-height:calc(var(--u)*218);padding:calc(var(--u)*44) calc(var(--u)*14) calc(var(--u)*14);display:flex;flex-direction:column;align-items:stretch;gap:calc(var(--u)*9)}.lv.lf b{font-size:calc(var(--u)*25);line-height:1.1}.lv.lf .sh2{font-size:calc(var(--u)*15);color:var(--ink2);font-weight:400}.lv.lf .lvb{margin:calc(var(--u)*2) calc(var(--u)*4) 0}.lv.lf .rg{border-top:calc(var(--u)*1.5) solid var(--sel);padding-top:calc(var(--u)*9);margin:0 calc(var(--u)*4)}.lv.lf.on .rg{border-top-color:rgba(255,255,255,.3)}.lv.lf .pr{margin-top:auto}.lv.lf.spec .sp{font-size:calc(var(--u)*14);font-weight:600;color:var(--text);margin-top:calc(var(--u)*2)}.lv.lf.spec.on .sp{color:#fff}.lv.ld{min-height:calc(var(--u)*80);padding:calc(var(--u)*10) calc(var(--u)*16);display:grid;grid-template-columns:calc(var(--u)*78) 1fr auto;align-items:center;column-gap:calc(var(--u)*16);text-align:left}.dr{gap:calc(var(--u)*12)}.lv.ld .lvg{display:flex;flex-direction:column;gap:calc(var(--u)*9)}.lv.ld .dots{justify-content:flex-start}.lv.ld .lvx{min-width:0;display:flex;flex-direction:column;gap:calc(var(--u)*2)}.lv.ld .lvx b{font-size:calc(var(--u)*23);line-height:1.15}.lv.ld .rg{font-size:calc(var(--u)*15);line-height:1.2}.lv.ld .lvr{display:flex;align-items:center;gap:calc(var(--u)*8)}.lv.ld .lvr svg{width:calc(var(--u)*22);height:calc(var(--u)*22)}.pt .lv .rg,.pt .lv .pr{font-size:calc(var(--u)*16.5)}.lv.lf.on .sh2{color:rgba(255,255,255,.86)}.dsel .ysh p{color:var(--acc)}.dsel .oband svg{color:var(--acc)}.dsel .ob.o0 small{color:var(--w)}.dsel .tb.on{background:var(--text);color:var(--w);border-bottom:calc(var(--u)*4) solid var(--acc)}.dsel .tb.on:hover{background:var(--text)}.dsel .qb.on,.dsel .qb.on:hover{background:var(--text);color:var(--w);border-left-color:var(--acc)}.dsel .zt.on,.dsel .zt.on:hover,.dsel .cv .cc.on,.dsel .cv .cc.on:hover{background:var(--text);color:var(--w);border-color:var(--text);box-shadow:0 calc(var(--u)*3) 0 var(--dark)}.dsel .zt.on .rd{background:var(--w);border-color:var(--w)}.dsel .zt.on .rd svg{color:var(--w)}.dsel .zt.on .rd svg path{stroke:var(--text)}.dsel .lv.sug .tag,.dsel .lv .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.dsel .lv.on .tag{background:var(--acc);border-color:var(--acc);color:var(--acct)}.fig[data-gi]>img{cursor:zoom-in}.fig .gz{position:absolute;right:calc(var(--u)*8);bottom:calc(var(--u)*8);height:calc(var(--u)*34);padding:0 calc(var(--u)*14) 0 calc(var(--u)*11);border-radius:calc(var(--u)*9);background:rgba(255,255,255,.93);color:var(--dark);font-size:calc(var(--u)*14.5);font-weight:600;display:flex;align-items:center;gap:calc(var(--u)*7);z-index:4;box-shadow:0 calc(var(--u)*1) calc(var(--u)*6) rgba(0,0,0,.18)}.fig .gz svg{width:calc(var(--u)*17);height:calc(var(--u)*17)}.fig .gz:hover,.fig .gz:focus-visible{background:var(--text);color:#fff}.oac .fb.ed{height:calc(var(--u)*56);padding:0 calc(var(--u)*8) 0 calc(var(--u)*26);gap:calc(var(--u)*16);border-radius:calc(var(--u)*28);background:var(--w);color:var(--text);border:calc(var(--u)*2.5) solid var(--text);font-size:calc(var(--u)*19);font-weight:700;box-shadow:0 calc(var(--u)*3) calc(var(--u)*10) rgba(56,54,38,.16)}.oac .fb.ed .ec{width:calc(var(--u)*38);height:calc(var(--u)*38);border-radius:50%;background:var(--text);color:#fff;display:flex;align-items:center;justify-content:center;transition:transform .18s}.oac .fb.ed .ec svg{width:calc(var(--u)*19);height:calc(var(--u)*19)}.oac .fb.ed:hover,.oac .fb.ed:focus-visible{background:var(--text);color:#fff;box-shadow:0 calc(var(--u)*5) calc(var(--u)*14) rgba(56,54,38,.28)}.oac .fb.ed:hover .ec,.oac .fb.ed:focus-visible .ec{background:#fff;color:var(--text);transform:translateX(calc(var(--u)*3))}.lyb .mk.ek{cursor:default;opacity:.92}.lyb .mk.ek.hi{background:var(--dark);box-shadow:0 0 0 calc(var(--u)*3) var(--w),0 0 0 calc(var(--u)*6) var(--dark)}.qf.lq{left:calc(var(--u)*30);width:calc(var(--u)*700);align-items:flex-start;justify-content:flex-start}.lyc .mk{width:calc(var(--u)*20);height:calc(var(--u)*20);font-size:calc(var(--u)*10)}.lyc .ld{border-top-width:calc(var(--u)*1.5)}.lyc .bd{border-radius:calc(var(--u)*8)}.lyc .lyl{position:absolute;top:0;height:100%;list-style:none;display:grid;grid-template-rows:repeat(4,1fr);gap:calc(var(--u)*8)}.lyc .lyl li{min-height:0}.lyc .lyi{width:100%;height:100%;display:flex;align-items:center;gap:calc(var(--u)*12);padding:0 calc(var(--u)*14);border-radius:calc(var(--u)*11);background:var(--sel);color:var(--text);font-size:calc(var(--u)*18);font-weight:600;text-align:left;line-height:1.2;border:calc(var(--u)*2) solid transparent;transition:background .15s,border-color .15s}.lyc .lyi b{flex:none;width:calc(var(--u)*30);height:calc(var(--u)*30);border-radius:50%;background:var(--text);color:#fff;font-size:calc(var(--u)*13);display:flex;align-items:center;justify-content:center}.lyc .lyi:hover,.lyc .lyi:focus-visible,.lyc .lyi.hi{background:var(--w);border-color:var(--dark)}.lyc .lyi:hover b,.lyc .lyi.hi b,.lyc .lyi:focus-visible b{background:var(--dark)}.band.b7{grid-template-columns:repeat(7,1fr)}.pt .band.b7{grid-template-columns:repeat(7,1fr)}.band.b7 .tb{font-size:calc(var(--u)*15.5);padding:0 calc(var(--u)*4)}.tb.ex{color:var(--dark);border-bottom:calc(var(--u)*2) solid var(--line)}.hmb{position:absolute;left:calc(var(--u)*30);top:calc(var(--u)*21);width:calc(var(--u)*40);height:calc(var(--u)*40);border-radius:calc(var(--u)*12);background:var(--w);border:calc(var(--u)*1.5) solid var(--line);color:var(--dark);display:grid;place-items:center;z-index:3}.hmb svg{width:calc(var(--u)*23);height:calc(var(--u)*23)}.hmb:hover,.hmb:focus-visible{background:var(--dark);border-color:var(--dark);color:#fff}.hmb.on{background:var(--sel)}.sig.hh{left:calc(var(--u)*80)}.sig.hh .n2{font-size:calc(var(--u)*14)}.pt .hmb{left:calc(var(--u)*752);top:calc(var(--u)*19)}.pt .sig.hh{left:calc(var(--u)*30)}.dp .cc.sd .qf{left:calc(var(--u)*34);top:calc(var(--u)*152);width:calc(var(--u)*400);height:calc(var(--u)*338);align-items:flex-start;justify-content:center}.dp .cc.sd .qf .pvw.in{align-items:center}.dp .cc.sd .row{left:calc(var(--u)*34);top:calc(var(--u)*496);width:calc(var(--u)*400);flex-direction:column;gap:calc(var(--u)*8)}.dp .cc.sd .row .fb,.dp .cc.sd .row .fb.dk{flex:none;width:100%;height:calc(var(--u)*42);border-radius:calc(var(--u)*21)}.dp .cc.sd .sc{position:absolute;left:calc(var(--u)*462);top:calc(var(--u)*158);width:calc(var(--u)*262);height:calc(var(--u)*482)}.dp .cc.sd .sc .lead,.dp .cc.sd .sc .part,.dp .cc.sd .sc .body{position:static;width:100%;left:auto;top:auto}.dp .cc.sd .sc .lead{font-size:calc(var(--u)*22.5);line-height:1.3}.dp .cc.sd .sc .part{display:block;margin:0 0 calc(var(--u)*10)}.dp .cc.sd .sc .part h2{font-size:calc(var(--u)*21);line-height:1.2}.dp .cc.sd .sc .part .pn{font-size:calc(var(--u)*16);margin-top:calc(var(--u)*4)}.dp .cc.sd .sc .body{font-size:calc(var(--u)*21);line-height:1.3}.v3 .ovb{position:absolute;left:calc(var(--u)*18);top:calc(var(--u)*8);display:flex;flex-direction:row;align-items:center;gap:calc(var(--u)*12);padding:calc(var(--u)*7) calc(var(--u)*18) calc(var(--u)*7) calc(var(--u)*8);border:0;border-radius:calc(var(--u)*14);background:#ECE6E1;color:#392F2B;text-align:left;cursor:pointer;z-index:4;white-space:nowrap}.v3 .ovb::before{content:none}.v3 .ovb .hi{flex:none;width:calc(var(--u)*44);height:calc(var(--u)*44);border-radius:calc(var(--u)*11);background:#392F2B;color:#fff;display:grid;place-items:center}.v3 .ovb .hi svg{width:calc(var(--u)*27);height:calc(var(--u)*27)}.v3 .ovb .ht{display:flex;flex-direction:column;gap:calc(var(--u)*2)}.v3 .ovb .n1{font-size:calc(var(--u)*23);font-weight:600;line-height:1.1;color:#392F2B;position:static;margin:0}.v3 .ovb .n1 em{font-style:normal;color:#392F2B}.v3 .ovb .n2{font-size:calc(var(--u)*14.5);font-weight:600;line-height:1.2;color:#392F2B;position:static;margin:0}.v3 .ovb:hover .n2,.v3 .ovb:focus-visible .n2{text-decoration:underline;text-underline-offset:calc(var(--u)*3)}.v3 .ovb:focus-visible{outline:calc(var(--u)*2.5) solid #392F2B;outline-offset:calc(var(--u)*2)}";
    var C = JSON.parse("{\"model\":{\"key\":\"botanic-dual-plush\",\"name\":[\"Botanic\",\"Dual Plush\"],\"sub\":\"Custom 100% Organic Latex Mattress & Latex Topper\",\"palette\":{\"bg\":\"#F8F5F1\",\"text\":\"#392F2B\",\"line\":\"#D6BCA7\",\"dark\":\"#784E3D\",\"sel\":\"#F3E9DF\",\"ink2\":\"#6E5E56\",\"mute\":\"#ECE6E1\"},\"steps\":[{\"role\":\"size\",\"kind\":\"size\",\"title\":\"Choose Size\",\"hint\":\"Width and length\"},{\"role\":\"depth\",\"kind\":\"depth\",\"title\":\"Choose Depth\",\"hint\":\"23 or 28 cm\"},{\"role\":\"firmness\",\"kind\":\"mix\",\"title\":\"Choose Mix\",\"hint\":\"Latex mattress + latex topper\"},{\"role\":\"cover\",\"kind\":\"covers\",\"title\":\"Choose Covers\",\"hint\":\"Fabric and finish\",\"also\":\"finish\"}],\"depths\":{\"23\":{\"short\":\"18 cm + 5 cm\",\"line\":\"18 cm latex mattress + 5 cm latex topper\"},\"28\":{\"short\":\"20 cm + 8 cm\",\"line\":\"20 cm latex mattress + 8 cm latex topper\"}},\"firmness\":{\"rule\":\"dual\",\"bands\":[{\"key\":\"Medium + Soft\",\"title\":\"Light Mix\",\"show\":\"Medium + Soft\",\"label\":\"Under 60 kg\"},{\"key\":\"Firm + Medium\",\"title\":\"Safe Mix\",\"show\":\"Firm + Medium\",\"label\":\"60 to 95 kg\"},{\"key\":\"Extra Firm + Firm\",\"title\":\"Power Mix\",\"show\":\"Extra Firm + Firm\",\"label\":\"95 kg and over\"}]},\"finishes\":[{\"name\":\"Separate Covers\",\"line\":\"Lift and handle each piece separately.\"},{\"name\":\"One Shared Cover\",\"line\":\"Keep both pieces in one outer cover.\"}],\"film\":{\"youtube\":\"FSw83eJfTzc\"},\"contactUrl\":\"https://divinedunlop.com/contacts\"},\"topics\":[{\"title\":\"Discover\",\"bandAs\":0,\"page\":0,\"qs\":[{\"label\":\"Botanic Dual Plush\",\"title\":\"Meet Botanic Dual Plush\",\"lead\":\"Botanic Dual Plush combines a natural latex mattress and a separate natural **latex topper** into one engineered sleep system: support from the mattress, more adaptation from the topper. Both use 100% natural Dunlop latex.\",\"fig\":{\"src\":\"__BASE__v3-p-ea2c558866ed34970dca.webp\",\"w\":334,\"h\":233,\"labels\":[],\"links\":[],\"preview\":true},\"figAlt\":\"Meet Botanic Dual Plush\",\"row\":[{\"film\":true,\"text\":\"Watch the Full Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"One Regulated System\",\"b\":\"You sleep on two separate pieces made to work together in a closely matched **firmness** mix, not on a mattress with an unrelated accessory. The design combines anatomical adaptation with orthopaedic support, without excessive sinking.\",\"fig\":null},{\"h\":\"The Construction\",\"b\":\"Each piece has seven zones, so the shoulder and pelvic areas line up through both. Your natural **latex mattress** and natural **latex topper** come as a pair, with separate covers or together inside a single shared **cover**. Choose the supported depth and mix for your body proportions.\",\"fig\":null}]},{\"label\":\"Adaptation and Support\",\"title\":\"What Goes into Your Latex Mattress?\",\"lead\":\"You feel two things at once, working together. The natural **latex mattress** provides the main bearing resistance and keeps you supported close to the surface; the natural **latex topper** adds closer anatomical adaptation.\",\"fig\":{\"src\":\"__BASE__v3-p-d0bdac8431f2abbefa8f.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Goes into Your Latex Mattress?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":6}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}},{\"text\":\"See the Dual Plush Concept\",\"to\":{\"k\":\"study\",\"i\":7}}],\"dd\":[{\"h\":\"Adaptation\",\"b\":\"The **latex topper** yields first around the points that stand out, such as your shoulder and hip, giving closer contact along the curve between them. Its elasticity lets the surface respond promptly as you move.\",\"fig\":null},{\"h\":\"Support\",\"b\":\"The latex mattress beneath carries the wider load and controls excessive settling, leaving the surface free to follow your shape. The supporting **firmness** is chosen first and the topper refines comfort within a closely matched regulation: controlled anatomical comfort, not softness at the expense of support.\",\"fig\":null}]},{\"label\":\"At a Glance\",\"title\":\"Your Choices at a Glance\",\"lead\":\"Two pieces of natural Dunlop latex, two neighbouring **firmness** levels and seven zones in each piece. The finished system is 23 cm or 28 cm deep.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Your Choices at a Glance\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Finished Depths\",\"b\":\"The 23 cm system combines an 18 cm **latex mattress** with a 5 cm **latex topper**. The 28 cm system combines a 20 cm **latex mattress** with an 8 cm **latex topper**. These depths include the covers.\",\"fig\":null}]},{\"label\":\"Our Promise\",\"title\":\"What Can I Expect?\",\"lead\":\"We match the support to your proportions and use the **latex topper** to give you more adaptation at the surface.\",\"fig\":{\"src\":\"__BASE__v3-p-6edddf9d999402300268.webp\",\"w\":693,\"h\":223,\"labels\":[],\"links\":[]},\"figAlt\":\"What Can I Expect?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":5}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"What to Expect\",\"b\":\"You should feel your shoulders settle while your hips remain supported. If you are unsure which pairing suits you, tell us your height, weight and where you would like more give.\",\"fig\":null}]},{\"label\":\"Custom Made\",\"title\":\"What Can I Customise?\",\"lead\":\"We make the natural latex mattress and natural latex topper to fit each other and your bed. You choose the finished **depth**, **firmness** pairing and covers.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Can I Customise?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Made as a Pair\",\"b\":\"We use the same width and length for both pieces. Your chosen depth determines the thickness of each piece. The fabric and cover arrangement decide how you handle and care for them.\",\"fig\":null}]}]},{\"title\":\"Why Dual Plush?\",\"bandAs\":1,\"page\":0,\"qs\":[{\"label\":\"The Concept\",\"title\":\"Why Choose a Latex Mattress and Latex Topper?\",\"lead\":\"Two closely matched, engineered **firmness** levels, selected for your body weight and proportions. The natural **latex mattress** provides support. The natural **latex topper** provides more adaptation.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Why Choose a Latex Mattress and Latex Topper?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Two Functional Roles\",\"b\":\"The natural latex mattress provides the primary support regulation and carries your **weight**. The separate latex topper refines the anatomical response at the surface, giving more readily where your shoulders and hips meet it. Both are selected as one system, not as unrelated layers.\",\"fig\":null},{\"h\":\"Mattress Firmness\",\"b\":\"We choose the mattress **firmness** first, in relation to your body weight and proportions. The latex topper then adds a closely matched comfort regulation, so the two firmnesses stay within a purposeful engineered mix and the support remains close.\",\"fig\":null}]},{\"label\":\"Between Firmnesses\",\"title\":\"Who Is Dual Plush For?\",\"lead\":\"Dual Plush is for people who want more adaptation, who are deciding between two **firmness** levels, or whose body proportions place them close to two firmness regulations.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Who Is Dual Plush For?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Who It Is For\",\"b\":\"You need not be exactly between two levels. You may know the support you need but prefer a more adaptive first contact, or two close **firmness** levels may both suit your build: keep how one holds your hips and gain the other's response at your shoulder.\",\"fig\":null},{\"h\":\"How They Pair\",\"b\":\"Start with the support that suits your weight and proportions, then add a closely related **firmness** to refine comfort. In the Safe Mix, a Firm **latex mattress** under a Medium latex topper gives strong underlying resistance and a more adaptive surface, one step apart so the support stays close.\",\"fig\":null}]},{\"label\":\"Combined Comfort\",\"title\":\"Where Does the Adaptation Come from?\",\"lead\":\"Combined comfort is a precise mix of two **firmness** levels. With the **latex topper** on top, the surface follows your curves over the **latex mattress**; in the approved alternative arrangement, you feel the mattress firmness directly.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Where Does the Adaptation Come from?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Precision in the Mix\",\"b\":\"Both levels are chosen within your body's support and adaptation needs: a regulated combination, not softness added to a mattress. On your side, the first movement you feel is the **latex topper** giving beneath your **shoulder**, changing shape as you shift your arm.\",\"fig\":null},{\"h\":\"Two Ways to Experience Comfort\",\"b\":\"With the topper above, the **latex mattress** carries your pelvis while the **latex topper** follows the curves at your waist. With it below, the mattress is the direct sleeping surface. Keep both pieces together and follow the approved **cover**, base and handling instructions when changing the order.\",\"fig\":null}],\"lay\":1},{\"label\":\"Confidence\",\"title\":\"What If I Change My Mind?\",\"lead\":\"Choose with greater confidence. Two closely matched firmnesses give you a practical way to explore and manage your comfort, without committing to only one surface feel.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What If I Change My Mind?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Confidence in Your Choice\",\"b\":\"The support regulation comes first. The second **firmness** adds a further comfort direction within the engineered mix, reducing the uncertainty of choosing a mattress online. If you like one level's steadiness but the next level's first touch, compare the pair in **Firmness** Mix.\",\"fig\":null},{\"h\":\"Approved Pairs\",\"b\":\"Light Mix pairs Medium with Soft. Safe Mix pairs Firm with Medium. Power Mix pairs Extra Firm with Firm. The **latex mattress** is named first in each pair.\",\"fig\":null},{\"h\":\"Mix Guide\",\"b\":\"Enter the **weight** of the person sleeping here. The guide suggests a pair and shows the **firmness** of each piece. You can compare the other approved pairs before deciding.\",\"fig\":null},{\"h\":\"Manage Your Comfort\",\"b\":\"Use the **latex topper** on top for more adaptation, or the approved alternative with the **latex mattress** uppermost for more direct support. Compare both in your usual position and check your **cover** fitting instructions. The flexibility is designed in; no arrangement is promised to suit every body.\",\"fig\":null}]},{\"label\":\"Your Weight Decides\",\"title\":\"What Sets the Firmness?\",\"lead\":\"**Firmness** is not a marketing label for soft or hard. It is an engineering regulation based on your **weight**, your body proportions and the way your body distributes pressure.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Sets the Firmness?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Your Build\",\"b\":\"Your weight establishes the starting regulation. Height, body geometry and pressure distribution refine it: two people can weigh the same and have different proportions, and a taller person may spread that **weight** over a larger area, changing how far the latex gives.\",\"fig\":null},{\"h\":\"Your Preference\",\"b\":\"Comfort preference helps decide the final mix within those boundaries, rather than replacing them. Once the support suits your build, think about where you would like more give. For many sleepers the difference is easiest to feel at the shoulder.\",\"fig\":null},{\"h\":\"The Pair\",\"b\":\"Support and anatomical adaptation must work together. Too little resistance can allow excessive settling; too much may feel uncomfortable at the shoulder or hip. The latex mattress provides the underlying resistance, matched with a latex topper one **firmness** level away for more room at the shoulder.\",\"fig\":null}]},{\"label\":\"Precision\",\"title\":\"Why Just Two Components?\",\"lead\":\"Dual Plush fine-tunes the feel using two closely matched firmness levels. Each has a specific job.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Why Just Two Components?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Precision at the Surface\",\"b\":\"The **latex topper** responds to smaller changes in pressure as you turn your shoulder or draw a knee forwards.\",\"fig\":null},{\"h\":\"Precision Beneath You\",\"b\":\"The **latex mattress** supports the wider load. With those two roles covered, the design needs no third or fourth comfort component.\",\"fig\":null}]},{\"label\":\"Adapt Your Comfort\",\"title\":\"How Do I Adapt My Comfort?\",\"lead\":\"Adapt your comfort by choosing a **firmness** regulation that matches your body proportions, then using the closely matched second firmness to refine the surface response.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Do I Adapt My Comfort?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Four Firmness Regulations\",\"b\":\"Soft offers lower resistance for lighter bodies. Medium balances support and adaptation. Firm provides stronger resistance for bodies that need more support. Extra Firm is the strongest support direction in the Botanic range. These are engineering groups, not subjective marketing labels.\",\"fig\":null},{\"h\":\"Choose Your Mix\",\"b\":\"Light Mix: Medium **latex mattress**, Soft latex topper. Safe Mix: Firm with Medium. Power Mix: Extra Firm with Firm. Choose by weight and proportions, not softness alone. To compare surfaces, keep your usual bedding; separate **covers** let you lift each piece, a shared cover holds both.\",\"fig\":null}]},{\"label\":\"Original or Dual Plush?\",\"title\":\"Original or Dual Plush?\",\"lead\":\"Botanic Original gives you one overall **firmness**. Dual Plush pairs two neighbouring firmness levels for closer adaptation at the surface.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Original or Dual Plush?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"The Difference\",\"b\":\"Original uses a zoned latex core to vary the response along your body. Dual Plush combines a zoned **latex mattress** with a separate zoned **latex topper**.\",\"fig\":null},{\"h\":\"Which Feel Suits You\",\"b\":\"If you already enjoy the direct response of Dunlop latex, consider Original. If you like that support and want more give at the shoulder, consider Dual Plush.\",\"fig\":null}]},{\"label\":\"Change the Order\",\"title\":\"What If I Want More Direct Support?\",\"lead\":\"Place the **latex topper** beneath the **latex mattress.** You will lie directly on the supporting surface while keeping both pieces in use.\",\"fig\":{\"src\":\"__BASE__v3-f-42d9e2867b46ea56ed5c.webp\",\"w\":682,\"h\":221,\"labels\":[{\"x\":76,\"y\":18,\"size\":22,\"text\":\"**Adaptation First**\",\"light\":false},{\"x\":446,\"y\":18,\"size\":22,\"text\":\"**Support First**\",\"light\":false},{\"x\":107,\"y\":84,\"size\":18,\"text\":\"**Latex Topper**\",\"light\":false},{\"x\":447,\"y\":101,\"size\":18,\"text\":\"**Latex Mattress**\",\"light\":false},{\"x\":97,\"y\":143,\"size\":18,\"text\":\"**Latex Mattress**\",\"light\":false},{\"x\":457,\"y\":160,\"size\":18,\"text\":\"**Latex Topper**\",\"light\":false}],\"links\":[]},\"figAlt\":\"What If I Want More Direct Support?\",\"row\":[{\"text\":\"Choose Mix\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}}],\"dd\":[{\"h\":\"Adaptation First\",\"b\":\"Start with the natural **latex topper** on top. Notice how it follows your **shoulder** as you turn onto your side. The natural **latex mattress** underneath carries your **weight.**\",\"fig\":null},{\"h\":\"Support First\",\"b\":\"For more direct **support,** move the **latex topper** underneath. The **latex mattress** now meets you first. You are changing the order, not the **firmness** of either piece.\",\"fig\":null},{\"h\":\"Check Your Cover\",\"b\":\"Separate **covers** make it easier to swap the two pieces. With one shared **cover,** check the fitting instructions before rearranging them. Keep both pieces aligned and fully supported.\",\"fig\":null}]}]},{\"title\":\"Comfort\",\"bandAs\":2,\"page\":0,\"qs\":[{\"label\":\"What to Expect\",\"title\":\"What Will I Feel First?\",\"lead\":\"Expect more adaptive contact at the surface, with a supportive **latex mattress** beneath. Dual Plush gives you a softer comfort direction without excessive sinking, and you should still feel free to move.\",\"fig\":{\"src\":\"__BASE__v3-p-ea2c558866ed34970dca.webp\",\"w\":334,\"h\":233,\"labels\":[],\"links\":[],\"preview\":true},\"figAlt\":\"What Will I Feel First?\",\"row\":[{\"film\":true,\"text\":\"Watch the Full Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"At the Shoulder\",\"b\":\"On your side, let your **shoulder** settle into the **latex topper**. The surface gives around the shoulder and follows the curve towards your waist, and natural latex recovers promptly when you change position.\",\"fig\":null},{\"h\":\"At the Pelvis\",\"b\":\"The **latex mattress** supports your pelvis and trunk, so your hips feel held while your shoulder has more give. Each mix pairs two related firmnesses: the supporting regulation first, then the topper refines the first contact. The right mix matters more than the softest surface.\",\"fig\":null}]},{\"label\":\"Latex Comfort\",\"title\":\"Why Does It Feel Different Lying Down?\",\"lead\":\"Comfort is the balance between support and adaptation. Lie down in your usual position to feel how the two work together.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"Why Does It Feel Different Lying Down?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Sitting and Lying Down\",\"b\":\"Sitting concentrates your **weight** in a small area near the edge. Lying down spreads the same load across your **shoulders**, back, pelvis and legs.\",\"fig\":null},{\"h\":\"Balanced Support\",\"b\":\"The **latex topper** takes the shape of the points closest to it. The **latex mattress** underneath supports the wider area you rest on once you lie down.\",\"fig\":null}]},{\"label\":\"Your First 15 Days\",\"title\":\"How Long Will It Take to Settle in?\",\"lead\":\"Give yourself at least 15 days to become familiar with the combined feel, particularly if this is your first **natural latex** mattress.\",\"fig\":{\"src\":\"__BASE__v3-p-6edddf9d999402300268.webp\",\"w\":693,\"h\":223,\"labels\":[],\"links\":[]},\"figAlt\":\"How Long Will It Take to Settle in?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":5}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Settling In\",\"b\":\"Use your usual pillow and bedding. Notice how your shoulders feel when you first settle, how easily you turn and how supported your hips feel in the morning. Allow time to judge your preferred comfort direction.\",\"fig\":null}]},{\"label\":\"Keeps You on the Surface\",\"title\":\"Will I Sink into the Latex Mattress?\",\"lead\":\"You can feel the surface adapt without sinking deeply into it. The latex topper follows your shape and the **latex mattress** supports you beneath it.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"Will I Sink into the Latex Mattress?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"How You Settle\",\"b\":\"The surface gives at the shoulder and hip. As more of your side comes into contact with the **latex**, the load spreads across a wider area.\",\"fig\":null},{\"h\":\"How You Move\",\"b\":\"Roll onto your back. The latex topper recovers where your shoulder has moved away and the latex mattress takes the load in your new position.\",\"fig\":null}]},{\"label\":\"Latex Behaviour\",\"title\":\"How Does Latex Respond?\",\"lead\":\"Both pieces of latex respond as soon as your **weight** shifts. The difference in firmness changes how much each one gives.\",\"fig\":{\"src\":\"__BASE__v3-p-42a09cbaadf8d398cbc8.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"How Does Latex Respond?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":7}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Support\",\"b\":\"The latex mattress supplies the resistance you feel underneath the more adaptive surface.\",\"fig\":null},{\"h\":\"Density\",\"b\":\"Density describes how much material occupies a given volume. Two pieces of dense latex can still give different amounts under the same pressure.\",\"fig\":null},{\"h\":\"Elasticity\",\"b\":\"Press the **latex** and let go. Its quick return is the same response you feel when you change position.\",\"fig\":null},{\"h\":\"The Dunlop Process\",\"b\":\"Liquid **latex** from rubber trees becomes resilient foam in a mould. The mould also forms the channels visible in each piece.\",\"fig\":null}]},{\"label\":\"How Density Works\",\"title\":\"What Does Density Tell Me?\",\"lead\":\"The latex mattress and latex topper can both be dense and still feel different. Each has its own resistance to pressure.\",\"fig\":{\"src\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"w\":460,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"What Does Density Tell Me?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":10}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Three Different Properties\",\"b\":\"Imagine two equally sized pieces of **latex**. Their weight tells you about density. Pressing them tells you about **firmness**. Letting go shows how readily they recover. That last quality is **elasticity**.\",\"fig\":null}]}]},{\"title\":\"Benefits\",\"bandAs\":3,\"page\":0,\"qs\":[{\"label\":\"Two Close Firmnesses\",\"title\":\"What Do Two Firmnesses Give Me?\",\"lead\":\"Two closely matched **firmness** regulations make the mix precise. One step apart, the mattress keeps the **support** chosen for your build and the topper adds a related, more adaptive response at your shoulder.\",\"fig\":{\"src\":\"__BASE__v3-p-d0bdac8431f2abbefa8f.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Do Two Firmnesses Give Me?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":6}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Why Two Close Firmnesses?\",\"b\":\"Firmness follows body weight, proportions and pressure distribution, so the supporting **firmness** must suit your build. If Firm is your support direction, Medium is a closely related comfort regulation; Soft may be too far from it. The next level adds give where you want closer contact.\",\"fig\":null},{\"h\":\"Your Pair\",\"b\":\"Light Mix pairs Medium with Soft. Safe Mix pairs Firm with Medium. Power Mix pairs Extra Firm with Firm. The **latex mattress** comes first in each pair.\",\"fig\":null},{\"h\":\"A Choice at Home\",\"b\":\"The two pieces give you a choice of surface feel in the approved arrangement. Compare your shoulder with the latex topper above and then below the latex mattress; the pieces stay together either way. Compare without introducing an unrelated third firmness.\",\"fig\":null}]},{\"label\":\"Why Two, Not Three?\",\"title\":\"Why Two Firmnesses Instead of Three?\",\"lead\":\"Two firmness levels let us adjust the surface feel while keeping the underlying **support** close to you.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Why Two Firmnesses Instead of Three?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"An Example\",\"b\":\"In Safe Mix, a Medium **latex topper** meets your body first. A Firm **latex mattress** underneath supports you across the bed.\",\"fig\":null},{\"h\":\"Why We Stop at Two\",\"b\":\"A third level would put another response between you and the **support** you chose. With two pieces you can tell what each contributes and change which surface you sleep on.\",\"fig\":null}]},{\"label\":\"Origin\",\"title\":\"Where Does the Latex Come from?\",\"lead\":\"Both parts of Dual Plush begin with the same milky liquid collected from the rubber tree, Hevea brasiliensis.\",\"fig\":{\"src\":\"__BASE__v3-p-233e276e01576f848ea0.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"69628a40c697b549\"},\"figAlt\":\"Where Does the Latex Come from?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":5}}],\"dd\":[{\"h\":\"Natural Bio Origin\",\"b\":\"The white liquid that runs from the bark into the collection cup is natural **latex**. We use Dunlop **latex** in both the natural **latex mattress** and the natural latex topper.\",\"fig\":null},{\"h\":\"From Tree to Bed\",\"b\":\"The Dunlop process turns liquid **latex** into resilient foam. The two pieces share that origin and are made to give different amounts under pressure.\",\"fig\":null}]},{\"label\":\"Proven Benefits\",\"title\":\"What Does Natural Latex Offer?\",\"lead\":\"The two pieces flex together as you move. Their different firmness levels give you a choice of surface while keeping the natural **latex** support beneath you.\",\"fig\":{\"src\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"w\":460,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"What Does Natural Latex Offer?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":10}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"What You Can Feel\",\"b\":\"Try resting on your side and moving your upper leg forwards. The **latex** topper adjusts to the new shape at your hip, while the latex mattress continues to carry the **weight** of your pelvis.\",\"fig\":null}]},{\"label\":\"Why Latex?\",\"title\":\"Why Choose Dunlop Latex?\",\"lead\":\"Natural Dunlop latex brings three qualities together in one material: high density for support, high elasticity for adaptation and an open, ventilated structure for a breathable sleep surface. Both pieces use it.\",\"fig\":{\"src\":\"__BASE__v3-p-42a09cbaadf8d398cbc8.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Why Choose Dunlop Latex?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":7}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Natural Origin\",\"b\":\"Natural latex comes from the milky sap of the rubber tree. Dunlop processing forms it into a resilient, porous latex foam. The **latex** mattress and latex topper share this plant origin; their two firmness levels give them distinct roles in the way the bed feels.\",\"fig\":null},{\"h\":\"Density and Support\",\"b\":\"The dense latex structure provides a strong bearing base. Its resistance is regulated through the selected **firmness** and construction, helping your body stay supported rather than settle excessively.\",\"fig\":null},{\"h\":\"Elasticity and Adaptation\",\"b\":\"The same material has a highly responsive elastic structure. It deforms around your body and recovers promptly when pressure changes. Some memory foams hold an impression after you turn; natural **latex** springs back, so you can move across the surface freely.\",\"fig\":null},{\"h\":\"Ventilation\",\"b\":\"Fine connected cells and larger moulded channels let air move within both latex cores, through the supporting and the adaptive parts of the bed, helping disperse warmth and moisture. This is breathability, not artificial cooling.\",\"fig\":null}]},{\"label\":\"Off-Gassing\",\"title\":\"What Am I Breathing in at Night?\",\"lead\":\"Off-gassing is the release of volatile compounds into the air. Some can irritate your eyes, nose or throat. The substance, concentration and time you spend breathing it in all matter.\",\"fig\":{\"src\":\"__BASE__v3-f-3b85aeafbc961b64cf5d.webp\",\"w\":667,\"h\":198,\"labels\":[{\"x\":23,\"y\":19,\"size\":19,\"text\":\"**2019**\",\"light\":false},{\"x\":365,\"y\":19,\"size\":19,\"text\":\"**2022**\",\"light\":false},{\"x\":22,\"y\":60,\"size\":35,\"text\":\"**8 designs**\",\"light\":false},{\"x\":364,\"y\":60,\"size\":35,\"text\":\"**2 products**\",\"light\":false},{\"x\":23,\"y\":129,\"size\":22,\"text\":\"Polyurethane\",\"light\":false},{\"x\":365,\"y\":129,\"size\":22,\"text\":\"Memory foam\",\"light\":false}],\"links\":[]},\"figAlt\":\"What Am I Breathing in at Night?\",\"row\":[{\"text\":\"Read the Studies\",\"to\":{\"k\":\"research\"}}],\"dd\":[{\"h\":\"Heat and Airflow\",\"b\":\"In 2019, researchers tested eight polyurethane designs and measured 18 volatile organic compounds (VOCs). Emissions increased under simulated sleeping conditions, mainly with heat. Air exchange affected estimated exposure.\",\"fig\":null},{\"h\":\"What the Levels Mean\",\"b\":\"A 32-day study of two memory foam products found the highest concentrations on day one. They declined afterwards. For those two products the measured and modelled levels were below the available health benchmarks.\",\"fig\":null},{\"h\":\"Memory Foam and Gel\",\"b\":\"Memory foam is a viscoelastic foam, usually made from polyurethane. A gel label alone tells you little about emissions. Ask which foam is used and whether the finished product has been tested.\",\"fig\":null},{\"h\":\"What to Ask Us\",\"b\":\"**Natural** origin does not mean zero emissions. Ask us for the current test report for the **latex** and check whether it **covers** the fabric and the complete product too. Neither study tested Botanic.\",\"fig\":null}]},{\"label\":\"Time and Value\",\"title\":\"How Much Time Do You Spend in Bed?\",\"lead\":\"Think about the time you spend comparing cars. What would you want to check if you gave your sleep the same attention?\",\"fig\":{\"src\":\"__BASE__v3-f-2099f4117e834545f13f.webp\",\"w\":644,\"h\":169,\"labels\":[{\"x\":0,\"y\":0,\"size\":19,\"text\":\"**Driving**\",\"light\":false},{\"x\":576,\"y\":0,\"size\":19,\"text\":\"**2 hours**\",\"light\":false},{\"x\":0,\"y\":74,\"size\":19,\"text\":\"**In Bed**\",\"light\":false},{\"x\":534,\"y\":74,\"size\":19,\"text\":\"**7 to 8 hours**\",\"light\":false},{\"x\":0,\"y\":146,\"size\":17,\"text\":\"An example day. Your routine may differ.\",\"light\":false}],\"links\":[]},\"figAlt\":\"How Much Time Do You Spend in Bed?\",\"row\":[{\"text\":\"Is It for Me?\",\"to\":{\"k\":\"fit\"}}],\"dd\":[{\"h\":\"Your Time\",\"b\":\"Imagine driving for two hours a day and spending seven to eight hours in bed. That adds up to 730 hours on the road and 2,555 to 2,920 hours in bed each year. How do your own hours compare?\",\"fig\":null},{\"h\":\"Your Priorities\",\"b\":\"What matters more when you wake up? How easily you turned, how your **shoulder** settled or how supported you felt? Start with your answer and compare the designs within your budget.\",\"fig\":null}]}]},{\"title\":\"Support\",\"bandAs\":4,\"page\":0,\"qs\":[{\"label\":\"Dual Plush Support\",\"title\":\"Can a More Adaptive Surface Still Support Me?\",\"lead\":\"The **latex mattress** gives you a stable base for the extra adaptation above it. Your shoulder has room to settle while your pelvis remains supported.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"4a2b21677d2e8623\"},\"figAlt\":\"Can a More Adaptive Surface Still Support Me?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Where Support Comes From\",\"b\":\"The lower latex core resists the broader load of your body. Its seven zones vary that response along the length of the bed.\",\"fig\":null},{\"h\":\"What the Latex Topper Changes\",\"b\":\"The upper latex core can give more closely around your shoulder and hip because the underlying support is already there.\",\"fig\":null}]},{\"label\":\"Sitting and Lying\",\"title\":\"Should I Test the Edge or Lie Down?\",\"lead\":\"Sitting on the edge tells you how a small area responds. Lie down to feel the support of the complete system.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"Should I Test the Edge or Lie Down?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"How the Load Changes\",\"b\":\"Your **weight** is the same in both positions. Once you lie down, it spreads from your **shoulders** to your legs and you can feel the two latex cores working together.\",\"fig\":null}]},{\"label\":\"Dunlop Latex\",\"title\":\"Why Use Latex in Both Parts?\",\"lead\":\"Dunlop latex gives both pieces a quick, elastic response. Their neighbouring **firmness** levels let each play a different role.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"Why Use Latex in Both Parts?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"The Same Material in Two Roles\",\"b\":\"The **latex topper** responds readily to the small curves at the surface. The **latex mattress** resists deeper compression. Both spring back as you move.\",\"fig\":null}]},{\"label\":\"Bearing Force\",\"title\":\"What Is Bearing Force?\",\"lead\":\"Bearing force is the resistance you feel as the **latex mattress** carries your body. Its dense, resilient structure keeps you supported even where the surface adapts.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"What Is Bearing Force?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Holding Your Body\",\"b\":\"Your pelvis and trunk place a wider load on the bed. The supporting **firmness** of the latex mattress, beneath the adaptive surface, limits how far that load settles and helps keep a stable sleeping position.\",\"fig\":null},{\"h\":\"Density and Elasticity\",\"b\":\"Density is the amount of material in a given volume; it is not firmness. The chosen **firmness** regulation and geometry set how strongly the dense latex resists pressure, while its elasticity allows local adaptation and recovery as you move. The topper adds a related comfort response above.\",\"fig\":null}]},{\"label\":\"How Support Feels\",\"title\":\"What Should Support Feel Like?\",\"lead\":\"You should feel held close to the surface, with room for your **shoulders** and **hips** to settle comfortably.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"What Should Support Feel Like?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"What You Feel\",\"b\":\"Lie on your side with your usual pillow. Your hip should be able to settle while your waist still feels supported.\\n**How the Latex Responds**\\nAs you turn, the load moves across both pieces. The area you leave springs back and the new contact points begin to give.\",\"fig\":null}]},{\"label\":\"Keeps You on the Surface\",\"title\":\"What Keeps Me at the Surface?\",\"lead\":\"The **latex topper** follows your contours while the supporting **latex mattress** limits deeper settling, so you stay supported close to the surface and can turn freely.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"What Keeps Me at the Surface?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"How You Settle\",\"b\":\"The upper surface responds first to your shoulders and hips. The dense latex underneath carries the wider body load, so you feel the support as your **weight** settles over a wider area and keep a stable position.\",\"fig\":null},{\"h\":\"How You Move\",\"b\":\"Try rolling slowly from your back onto your side. The latex recovers behind you and adapts beneath the shoulder taking the load. The engineered mix adds comfort without giving up the underlying support.\",\"fig\":null}]},{\"label\":\"Support + Adaptation\",\"title\":\"How Do Support and Adaptation Coexist?\",\"lead\":\"Support makes closer adaptation possible. The same natural **latex** gives both bearing resistance and elastic adaptation, and the two selected firmnesses refine them into one coordinated comfort system.\",\"fig\":{\"src\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"w\":460,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"How Do Support and Adaptation Coexist?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":10}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Density and Elasticity\",\"b\":\"Dense latex provides the supporting structure in both pieces. Density contributes to bearing capacity, the **firmness** regulation controls resistance, and **elasticity** lets each area deform and recover as the **pressure** changes.\",\"fig\":null},{\"h\":\"How They Work Together\",\"b\":\"The latex mattress is chosen for your proportions and carries your trunk and pelvis. On your side, the latex topper yields around your **shoulder** and hip within the closely matched mix. This is why the right pairing matters more than adding more layers.\",\"fig\":null}]},{\"label\":\"How Density Works\",\"title\":\"How Does Density Affect Support?\",\"lead\":\"A high density tells you how much material is present. The **firmness** of the support core tells you more about how far you will settle.\",\"fig\":{\"src\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"w\":460,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"How Does Density Affect Support?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":10}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Under Load\",\"b\":\"A dense piece of **latex** can give quite readily under a hand. When you lie down, the resistance of the latex mattress and the distribution of your weight determine how much support you feel.\",\"fig\":null}]}]},{\"title\":\"7-Zone\",\"bandAs\":4,\"page\":0,\"qs\":[{\"label\":\"Two 7-Zone Cores\",\"title\":\"Do Both Components Have Seven Zones?\",\"lead\":\"Both the latex mattress and the **latex topper** have seven **zones**. Their shoulder and pelvic zones line up from head to foot.\",\"fig\":{\"src\":\"__BASE__v3-p-386ef9c864c68a70cb92.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"4a2b21677d2e8623\"},\"figAlt\":\"Do Both Components Have Seven Zones?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"Each Core\",\"b\":\"Each piece has its own overall firmness. Within it, the pattern of openings varies the local response along the body.\",\"fig\":null},{\"h\":\"Working Together\",\"b\":\"At your shoulder, both pieces allow room to settle. At your pelvis, both give more resistance, with the **latex mattress** carrying the wider load.\",\"fig\":null},{\"h\":\"Zone Map\",\"b\":\"Follow the same area through both pieces in the diagram. The position of the zone matches even though the firmness levels differ.\",\"fig\":null}]},{\"label\":\"Zone by Zone\",\"title\":\"Where Is Support Strongest?\",\"lead\":\"The **shoulders** need more room to settle and the pelvis needs stronger **support**. Both cores follow this pattern along the bed.\",\"fig\":{\"src\":\"__BASE__v3-p-386ef9c864c68a70cb92.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"4a2b21677d2e8623\"},\"figAlt\":\"Where Is Support Strongest?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"Body Areas\",\"b\":\"Trace the zones from the head and neck through the **shoulders**, lower back and pelvis, then along the thighs, calves and ankles.\",\"fig\":null},{\"h\":\"How They Respond\",\"b\":\"The upper core follows the shape of each area closely. The underlying core carries the load through the corresponding zone. The aim is to help your spine rest in a natural line.\",\"fig\":null}]},{\"label\":\"Zone Map\",\"title\":\"Where Are the Seven Zones?\",\"lead\":\"Read the map from head to foot. Each zone in the latex topper sits over the corresponding zone in the latex mattress.\",\"fig\":{\"src\":\"__BASE__v3-p-386ef9c864c68a70cb92.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"4a2b21677d2e8623\"},\"figAlt\":\"Where Are the Seven Zones?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"Reading the Map\",\"b\":\"Find the **shoulder** area, then the pelvis. Compare how much latex surrounds the openings at each point. That difference helps explain why the areas give by different amounts.\",\"fig\":null}]},{\"label\":\"How 7 Zones Work\",\"title\":\"How Does a Zone Change the Feel?\",\"lead\":\"The seven zones come from the size and spacing of the perforations within each core. Each piece keeps its own overall firmness.\",\"fig\":{\"src\":\"__BASE__v3-p-386ef9c864c68a70cb92.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"4a2b21677d2e8623\"},\"figAlt\":\"How Does a Zone Change the Feel?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":3}}],\"dd\":[{\"h\":\"Within Each Core\",\"b\":\"The same **latex** continues across all seven **zones** of each piece. Its shape changes along the length of the bed.\",\"fig\":null},{\"h\":\"Perforations\",\"b\":\"A more open pattern gives the shoulder room to settle. More **latex** between openings offers greater resistance beneath the pelvis.\",\"fig\":null},{\"h\":\"Your Body\",\"b\":\"Your height and sleeping position affect where you meet the zones. The coordinated pattern is designed to help keep your spine naturally aligned.\",\"fig\":null}]}]},{\"title\":\"Adaptation\",\"bandAs\":6,\"page\":0,\"qs\":[{\"label\":\"Dual Plush Adaptation\",\"title\":\"How Far Will I Settle into the Latex Topper?\",\"lead\":\"Dual Plush adaptation is a more responsive contact with your own proportions. The **latex topper** fits first at your **shoulders** and **hips**, then along the curves between, while the mattress keeps the support regulation beneath.\",\"fig\":{\"src\":\"__BASE__v3-p-42a09cbaadf8d398cbc8.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"How Far Will I Settle into the Latex Topper?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":7}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"First Contact\",\"b\":\"Move one **shoulder** slightly forwards. The latex topper responds at that point, even when the rest of your body stays still. Its elastic recovery lets the surface follow changing pressure.\",\"fig\":null},{\"h\":\"How Far You Settle\",\"b\":\"The supporting **latex mattress** regulates how deep that movement goes, so contact stays close without losing support. The topper refines contact; the mattress keeps the bearing role. Two closely matched regulations are more precise than an arbitrary mix of soft and firm.\",\"fig\":null}]},{\"label\":\"Elasticity\",\"title\":\"What Happens When I Turn?\",\"lead\":\"Natural latex springs back as soon as you lift away. That quick recovery lets the surface follow even a small change in position.\",\"fig\":{\"src\":\"__BASE__v3-p-a2e2380a16a8f3d9dee2.webp\",\"w\":507,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"What Happens When I Turn?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Movement\",\"b\":\"When you roll over, the **latex** under your back recovers as the latex under your shoulder begins to give. You can change position without waiting for the surface to reshape itself.\",\"fig\":null},{\"h\":\"Shoulders and Pelvis\",\"b\":\"The **latex** mattress supports your pelvis while the latex topper yields around your **shoulder** and hip. As more of your side comes to rest on the surface, notice whether you can let the muscles around your shoulders relax.\",\"fig\":null},{\"h\":\"Flexible Bases\",\"b\":\"Both pieces can flex with a compatible moving base. Please check the suitability of your particular pairing before using it on an adjustable bed.\",\"fig\":null}]},{\"label\":\"Why It Matters\",\"title\":\"Why Does Adaptation Matter?\",\"lead\":\"Your shoulder needs space, your waist needs contact and your pelvis needs support. The **latex topper** adjusts to those differences.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"Why Does Adaptation Matter?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Contact Pressure\",\"b\":\"Rest on your side. As the **shoulder** and hip settle, the latex reaches the narrower curve of your waist. A larger area can now share the load.\",\"fig\":null}]},{\"label\":\"Support + Adaptation\",\"title\":\"How Do the Two Responses Work Together?\",\"lead\":\"Support and adaptation keep working together every time you move. The **latex topper** reshapes the surface to the changing contact while the **latex mattress** continues to carry the broader load.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"How Do the Two Responses Work Together?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"The Area You Leave\",\"b\":\"As your shoulder lifts, the latex beneath it recovers promptly. The impression you made begins to disappear straight away.\",\"fig\":null},{\"h\":\"The Area You Move Onto\",\"b\":\"The opposite **shoulder** now needs room. Both pieces respond to the new pressure: more adaptation at the surface, regulated resistance beneath. The two firmnesses are selected together for your body, not as unrelated layers, for responsive comfort and stable support as you move.\",\"fig\":null}]},{\"label\":\"How It Feels\",\"title\":\"Where Will I Notice the Difference?\",\"lead\":\"Feel how the surface changes between your **shoulder**, waist and hip. That difference is easiest to notice when you lie on your side.\",\"fig\":{\"src\":\"__BASE__v3-p-10324df3e545c06ad3e2.webp\",\"w\":350,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"Where Will I Notice the Difference?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":9}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"First Contact\",\"b\":\"Rest with your arm in its usual position. Give your whole body time to settle before judging the first touch at the **shoulder**.\",\"fig\":null},{\"h\":\"Your Shoulders\",\"b\":\"Draw your arm gently forwards. The **latex** topper follows the change in shape without the whole surface moving with you.\",\"fig\":null},{\"h\":\"Movement\",\"b\":\"Roll onto your back and notice how the contact spreads across your **shoulder** blades. The latex recovers beneath the point you have just left.\",\"fig\":null}]},{\"label\":\"Adjustable Beds\",\"title\":\"Can the Two Parts Bend Together?\",\"lead\":\"The flexible **latex mattress** and **latex topper** can follow a compatible adjustable base. Suitability depends on your firmness pairing.\",\"fig\":{\"src\":\"__BASE__v3-p-a2e2380a16a8f3d9dee2.webp\",\"w\":507,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"Can the Two Parts Bend Together?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Positions\",\"b\":\"Compare the position you normally sleep in with the raised position you use for reading. Check that the bed can flex through the full range of the base.\",\"fig\":null},{\"h\":\"Movement\",\"b\":\"The two pieces need to follow the base together. Please ask us about any pairing containing Extra Firm before ordering for an adjustable bed.\",\"fig\":null}]}]},{\"title\":\"What to Expect\",\"bandAs\":7,\"page\":1,\"qs\":[{\"label\":\"What to Expect\",\"title\":\"What Will I Feel First?\",\"lead\":\"Expect more adaptive contact at the surface, with a supportive **latex mattress** beneath. Dual Plush gives you a softer comfort direction without excessive sinking, and you should still feel free to move.\",\"fig\":{\"src\":\"__BASE__v3-p-ea2c558866ed34970dca.webp\",\"w\":334,\"h\":233,\"labels\":[],\"links\":[],\"preview\":true},\"figAlt\":\"What Will I Feel First?\",\"row\":[{\"film\":true,\"text\":\"Watch the Full Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"At the Shoulder\",\"b\":\"On your side, let your **shoulder** settle into the **latex topper**. The surface gives around the shoulder and follows the curve towards your waist, and natural latex recovers promptly when you change position.\",\"fig\":null},{\"h\":\"At the Pelvis\",\"b\":\"The **latex mattress** supports your pelvis and trunk, so your hips feel held while your shoulder has more give. Each mix pairs two related firmnesses: the supporting regulation first, then the topper refines the first contact. The right mix matters more than the softest surface.\",\"fig\":null}]},{\"label\":\"Combined Comfort\",\"title\":\"Where Does the Adaptation Come from?\",\"lead\":\"Combined comfort is a precise mix of two **firmness** levels. With the **latex topper** on top, the surface follows your curves over the **latex mattress**; in the approved alternative arrangement, you feel the mattress firmness directly.\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Where Does the Adaptation Come from?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"Precision in the Mix\",\"b\":\"Both levels are chosen within your body's support and adaptation needs: a regulated combination, not softness added to a mattress. On your side, the first movement you feel is the **latex topper** giving beneath your **shoulder**, changing shape as you shift your arm.\",\"fig\":null},{\"h\":\"Two Ways to Experience Comfort\",\"b\":\"With the topper above, the **latex mattress** carries your pelvis while the **latex topper** follows the curves at your waist. With it below, the mattress is the direct sleeping surface. Keep both pieces together and follow the approved **cover**, base and handling instructions when changing the order.\",\"fig\":null}],\"lay\":1},{\"label\":\"How Support Feels\",\"title\":\"What Should Support Feel Like?\",\"lead\":\"You should feel held close to the surface, with room for your **shoulders** and **hips** to settle comfortably.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"What Should Support Feel Like?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"What You Feel\",\"b\":\"Lie on your side with your usual pillow. Your hip should be able to settle while your waist still feels supported.\\n**How the Latex Responds**\\nAs you turn, the load moves across both pieces. The area you leave springs back and the new contact points begin to give.\",\"fig\":null}]},{\"label\":\"How It Feels\",\"title\":\"Where Will I Notice the Difference?\",\"lead\":\"Feel how the surface changes between your **shoulder**, waist and hip. That difference is easiest to notice when you lie on your side.\",\"fig\":{\"src\":\"__BASE__v3-p-10324df3e545c06ad3e2.webp\",\"w\":350,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"21c46a55504574f6\"},\"figAlt\":\"Where Will I Notice the Difference?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":9}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":1}}],\"dd\":[{\"h\":\"First Contact\",\"b\":\"Rest with your arm in its usual position. Give your whole body time to settle before judging the first touch at the **shoulder**.\",\"fig\":null},{\"h\":\"Your Shoulders\",\"b\":\"Draw your arm gently forwards. The **latex** topper follows the change in shape without the whole surface moving with you.\",\"fig\":null},{\"h\":\"Movement\",\"b\":\"Roll onto your back and notice how the contact spreads across your **shoulder** blades. The latex recovers beneath the point you have just left.\",\"fig\":null}]}]},{\"title\":\"Ventilation\",\"bandAs\":8,\"page\":1,\"qs\":[{\"label\":\"Dual Plush Airflow\",\"title\":\"How Does Air Move Through Dual Plush?\",\"lead\":\"Both latex cores are porous and have moulded **ventilation** channels. Air can move within each piece.\",\"fig\":{\"src\":\"__BASE__v3-p-f794333cf88567190a76.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"How Does Air Move Through Dual Plush?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"Open Cells\",\"b\":\"Look at the cutaway. The larger openings are easy to see. Within the **latex**, much smaller connected cells allow air to move through the material itself.\",\"fig\":null},{\"h\":\"Airing Both Pieces\",\"b\":\"With separate **covers** you can lift the **latex topper** to air the surfaces where the two pieces meet. Allow both to dry before putting them back together.\",\"fig\":null}]},{\"label\":\"Airflow\",\"title\":\"What Creates the Airflow?\",\"lead\":\"The fine pores of natural **latex** form a network of air spaces. The larger channels give air another route through each **core**.\",\"fig\":{\"src\":\"__BASE__v3-p-f794333cf88567190a76.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"What Creates the Airflow?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"Warmth\",\"b\":\"Air moving through the **latex** helps disperse warmth. Your bedding and room temperature also influence how warm the sleeping surface feels.\",\"fig\":null},{\"h\":\"Moisture\",\"b\":\"Warmth and moisture can build up close to your body overnight. Fold the duvet back in the morning to let that surface air.\",\"fig\":null},{\"h\":\"Inside the Latex\",\"b\":\"The fine texture may remind you of pores in skin. In **latex**, tiny connected cells let air pass through the foam between the larger channels you can see.\",\"fig\":null}]},{\"label\":\"Why It Matters\",\"title\":\"What Does Ventilation Change at Night?\",\"lead\":\"You rest against the same surface for hours. Airflow through both pieces helps warmth and moisture disperse during that time.\",\"fig\":{\"src\":\"__BASE__v3-p-f794333cf88567190a76.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"What Does Ventilation Change at Night?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":4}}],\"dd\":[{\"h\":\"Before Sleep\",\"b\":\"Let the room air and check that your bedding is dry. Your duvet and cover fabric influence how much warmth stays close to you.\",\"fig\":null},{\"h\":\"What to Expect\",\"b\":\"The latex provides routes for air to move. How cool you feel still depends on the room, your bedding and how much warmth your body gives off.\",\"fig\":null}]}]},{\"title\":\"Hypoallergenic\",\"bandAs\":9,\"page\":1,\"qs\":[{\"label\":\"Dual Plush Care\",\"title\":\"What Makes Daily Care Easier?\",\"lead\":\"Separate **covers** let you air the latex mattress and **latex topper** individually. A shared **cover** keeps them together for everyday handling.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"What Makes Daily Care Easier?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Everyday Care\",\"b\":\"With separate **covers**, lift the **latex topper** and air the surfaces where the two pieces meet. Let both dry before putting them back together.\",\"fig\":null},{\"h\":\"Cover Finish\",\"b\":\"With a shared **cover**, unzip the outer fabric to remove it for washing. With separate covers, you can wash one cover at a time.\",\"fig\":null}]},{\"label\":\"What We Claim\",\"title\":\"What Does Hypoallergenic Mean Here?\",\"lead\":\"Here, hypoallergenic describes the features that help you keep the bed clean and aired. Both cores contain natural rubber latex.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Does Hypoallergenic Mean Here?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"What This Means\",\"b\":\"The covers are washable and the **latex** allows air to circulate. Neither feature can guarantee that you will have no allergic reaction.\",\"fig\":null},{\"h\":\"Daily Use\",\"b\":\"Let the bedding air and the surface dry before making the bed. Wash the removable fabric according to its label.\",\"fig\":null}]},{\"label\":\"Why It Works\",\"title\":\"Why Do Moisture and Airflow Matter?\",\"lead\":\"Tiny connected cells in both cores allow air to move. The removable **covers** let you clean the fabric around the **latex**.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"Why Do Moisture and Airflow Matter?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Material and Airflow\",\"b\":\"Air can pass through the porous **latex** in each piece. Leave space beneath the bed so air can also circulate around it.\",\"fig\":null},{\"h\":\"Dust and Mites\",\"b\":\"Dust can settle on the bedding and covers. Include both in your cleaning routine, even when the latex beneath is well ventilated.\",\"fig\":null}]},{\"label\":\"Hygiene and Allergies\",\"title\":\"How Do I Keep the Surface Clean?\",\"lead\":\"If you are sensitive to a particular material, check both the **latex** cores and the fabric that surrounds them.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"How Do I Keep the Surface Clean?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Cleaning\",\"b\":\"Remove the fabric for washing. Keep both **latex** cores out of the washing machine.\",\"fig\":null},{\"h\":\"Cover Care\",\"b\":\"Follow the sewn-in instructions for each fabric. Let the **cover** dry completely before putting it back.\",\"fig\":null},{\"h\":\"Allergens\",\"b\":\"Both the latex mattress and the latex topper contain natural rubber latex. The choice of **cover** changes the fibres on the outside.\",\"fig\":null},{\"h\":\"Temperature\",\"b\":\"Warm bedding can hold moisture close to your body. Air the bed and adjust your bedding to suit the room.\",\"fig\":null}]},{\"label\":\"Cleaner Sleep\",\"title\":\"What Helps the Surface Stay Fresh?\",\"lead\":\"The ventilated cores help moisture disperse. The zipped covers let you wash the fabric that collects dust through everyday use.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"6c423922a08a738d\"},\"figAlt\":\"What Helps the Surface Stay Fresh?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Moisture and Mites\",\"b\":\"Fold back your duvet in the morning. Give the surface time to dry before making the bed, especially after a warm night.\",\"fig\":null},{\"h\":\"Dust and Ventilation\",\"b\":\"Air the bedroom and include the bedding and outer fabric in your cleaning routine. Keep the space beneath the **latex mattress** clear for air to circulate.\",\"fig\":null}]},{\"label\":\"Zip and Washing\",\"title\":\"Can I Wash the Cover?\",\"lead\":\"All four **cover** fabrics unzip for washing at a maximum of 40°C. Always follow the care label.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Can I Wash the Cover?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Cover Care\",\"b\":\"Take the fabric off the **latex** before washing. With separate covers you can remove one at a time. Let the fabric dry completely before refitting it.\",\"fig\":null}]},{\"label\":\"Realistic Picture\",\"title\":\"What Can a Latex Mattress Realistically Do?\",\"lead\":\"The bed is only one part of your sleeping environment. Your bedding, room and cleaning routine also affect what you come into contact with.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Can a Latex Mattress Realistically Do?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Everyday Limits\",\"b\":\"A washable **cover** makes cleaning easier. It cannot remove every allergen in the room or guarantee a reaction-free night.\",\"fig\":null},{\"h\":\"Your Materials\",\"b\":\"Check the fabric against any known sensitivities. The same natural rubber latex is present in both parts of the system, whichever **cover** you choose.\",\"fig\":null}]}]},{\"title\":\"Quality\",\"bandAs\":10,\"page\":1,\"qs\":[{\"label\":\"Dual Plush Quality\",\"title\":\"Are Both Pieces Made to the Same Standard?\",\"lead\":\"Both the natural **latex mattress** and the natural **latex topper** use natural Dunlop latex and share the same manufacturing controls and structural warranty.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Are Both Pieces Made to the Same Standard?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}}],\"dd\":[{\"h\":\"Common Standards\",\"b\":\"Check the material specification for each **latex** core and for the chosen fabric. A certificate names the material or process it **covers**.\",\"fig\":null},{\"h\":\"Checks and Warranty\",\"b\":\"Production checks follow the materials through manufacture. The 15-year structural warranty sets out the terms for both **latex cores**.\",\"fig\":null}]},{\"label\":\"Overview\",\"title\":\"What Can I Check Before Ordering?\",\"lead\":\"You can check the origin of the latex, how each component is tested and what the warranty covers.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Can I Check Before Ordering?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}}],\"dd\":[{\"h\":\"Reading the Documents\",\"b\":\"Start with the product specification to identify your materials. Use the relevant certificate for test results and the warranty conditions for structural cover.\",\"fig\":null}]},{\"label\":\"Warranty & Durability\",\"title\":\"\",\"lead\":\"The 50-day trial gives you time to experience Dual Plush at home. The 15-year structural warranty covers the **latex cores**.\",\"fig\":{\"src\":\"__BASE__v3-p-ac2fc3f4bfdf8f42a882.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"01f4660ca711fa30\"},\"figAlt\":\"\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}}],\"dd\":[{\"h\":\"Three Time Periods\",\"b\":\"The trial concerns how the bed feels to you. The warranty sets out the conditions for a structural claim. Expected service life is a separate estimate.\",\"fig\":null}]},{\"label\":\"Warranty Conditions\",\"title\":\"How Is an Indentation Assessed?\",\"lead\":\"The structural indentation threshold is 12% of the stated overall depth of your Dual Plush system.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Is an Indentation Assessed?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}}],\"dd\":[{\"h\":\"Measurements\",\"b\":\"Remove the bedding and follow the measurement instructions in the warranty. Use the overall **depth** of the complete system when checking the threshold.\",\"fig\":null},{\"h\":\"Looking After the Cores\",\"b\":\"Keep your care instructions and follow the turning schedule for your particular arrangement. Check that the base remains even and supportive.\",\"fig\":null}]},{\"label\":\"Certificates & Standards\",\"title\":\"What Do the Different Checks Cover?\",\"lead\":\"Material tests, emissions reports and production standards answer different questions. Check the scope of each document against the part you are interested in.\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"69628a40c697b549\"},\"figAlt\":\"What Do the Different Checks Cover?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}}],\"dd\":[{\"h\":\"Materials\",\"b\":\"A certificate may **cover** the **latex** foam or the textile around it. Look for the named material and its stated use.\",\"fig\":null},{\"h\":\"Testing\",\"b\":\"For emissions, look at the sample tested, the standard and the reported result. Check which of your materials that sample represents.\",\"fig\":null},{\"h\":\"Production\",\"b\":\"Production controls follow materials through processing and packing. Factory management standards describe how the plant manages these processes.\",\"fig\":null},{\"h\":\"Eurogarant\",\"b\":\"The Eurogarant information brings together European origin, production and guarantees. The warranty terms set out the structural **cover** for the two latex cores.\",\"fig\":null}]},{\"label\":\"Origin & Manufacturing\",\"title\":\"Where Is the Latex Made?\",\"lead\":\"Rubber trees supply the **natural latex**. European plants process it into foam under German oversight, with checks through to packing.\",\"fig\":{\"src\":\"__BASE__v3-p-233e276e01576f848ea0.webp\",\"w\":414,\"h\":233,\"labels\":[],\"links\":[],\"clip\":\"69628a40c697b549\"},\"figAlt\":\"Where Is the Latex Made?\",\"row\":[{\"film\":true,\"text\":\"Watch This Film\"},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":5}}],\"dd\":[{\"h\":\"Where It Starts\",\"b\":\"The production network includes facilities in Germany, Belgium and Italy. Your order information identifies the manufacturing origin for your system.\",\"fig\":null},{\"h\":\"Monitoring\",\"b\":\"Production checks follow the material from processing through to packing. The factory standards describe how the plant manages that work.\",\"fig\":null}]},{\"label\":\"Covers and Warranty\",\"title\":\"Does the Warranty Include the Covers?\",\"lead\":\"The 15-year structural warranty applies to both **latex cores**. Separate terms apply to the removable fabric, whether you have one cover or two.\",\"fig\":{\"src\":\"__BASE__v3-p-dd002b655f647c3a9501.webp\",\"w\":416,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Does the Warranty Include the Covers?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":-1}}],\"dd\":[{\"h\":\"The Two Cores\",\"b\":\"Keep your order details. The warranty conditions explain the requirements for the supporting base, the care of both pieces and the assessment process.\",\"fig\":null},{\"h\":\"Cover Care\",\"b\":\"Unzip and remove the fabric before washing. Follow the sewn-in instructions and the maximum temperature of 40°C. Keep the **latex** out of the washing machine.\",\"fig\":null}]}]},{\"title\":\"Delivery\",\"bandAs\":11,\"page\":1,\"qs\":[{\"label\":\"Made to Order\",\"title\":\"When Is My Latex Mattress Made?\",\"lead\":\"We confirm the dimensions, firmness pairing, fabric and cover arrangement before making both pieces to order. The stated delivery estimate is 20 days.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"When Is My Latex Mattress Made?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}}],\"dd\":[{\"h\":\"Your Specification\",\"b\":\"Check the finished dimensions and which **firmness** applies to each piece. Your order summary also records whether the covers are shared or separate.\",\"fig\":null},{\"h\":\"Made to Order\",\"b\":\"We make the two pieces together to the dimensions and firmness pairing you confirm. Refer to your order confirmation for the delivery estimate for your address.\",\"fig\":null}]},{\"label\":\"What to Expect\",\"title\":\"How Should I Prepare for Delivery?\",\"lead\":\"Measure tight turns and clear the route to your bed. Keep the protective packaging in place until the delivery reaches the bedroom.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Should I Prepare for Delivery?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}}],\"dd\":[{\"h\":\"Packaging\",\"b\":\"The wrapping and transport bag help keep the fabric clean on the way through your home. Unpack in the room where you will use the bed.\",\"fig\":null},{\"h\":\"Access\",\"b\":\"Check the narrowest doorway, turns on the stairs and the lift entrance against the full dimensions of your natural **latex mattress**.\",\"fig\":null},{\"h\":\"Arrival\",\"b\":\"Confirm your floor level, access and any special handling with the delivery team in advance. Check which services your booking includes.\",\"fig\":null}]},{\"label\":\"Delivery Journey\",\"title\":\"What Happens After I Order?\",\"lead\":\"Delivery is included in the price. You receive updates as your order moves from confirmation through production and dispatch to your door.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"What Happens After I Order?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}}],\"dd\":[{\"h\":\"Order Stages\",\"b\":\"We confirm the specification, make and pack both pieces, then dispatch your order. Keep your order number handy when arranging delivery.\",\"fig\":null},{\"h\":\"Updates and Cost\",\"b\":\"Plan for arrival using the latest update. Check your confirmation for any additional services you have booked separately.\",\"fig\":null}]},{\"label\":\"Installation\",\"title\":\"How Should I Set It Up?\",\"lead\":\"Prepare a clear route to the bedroom. Unpack beside the bed and check the labels on the natural **latex mattress** and natural latex topper.\",\"fig\":{\"src\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Should I Set It Up?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":11}}],\"dd\":[{\"h\":\"Prepare\",\"b\":\"Check that the bed base is clean, even and supportive. Leave enough room to handle the two pieces comfortably.\",\"fig\":null},{\"h\":\"Unpack\",\"b\":\"Open the transport bag carefully and keep sharp tools away from the fabric. Compare the labels with the firmness pairing on your order.\",\"fig\":null},{\"h\":\"Position\",\"b\":\"For the more adaptive surface, place the latex topper above the **latex mattress**. Align the edges and check the orientation of both pieces before adding bedding.\",\"fig\":null},{\"h\":\"Care\",\"b\":\"Keep the supplied care instructions. Follow the turning schedule for your cover arrangement and check the supporting base regularly.\",\"fig\":null}]}]},{\"title\":\"Selection Guide\",\"bandAs\":-1,\"page\":1,\"qs\":[{\"label\":\"Why Depth Matters\",\"title\":\"Which Depth Suits Me?\",\"lead\":\"The 23 cm version combines 18 cm and 5 cm. The 28 cm version combines 20 cm and 8 cm. Both measurements include the **covers.**\",\"fig\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"w\":412,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Which Depth Suits Me?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":1}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":2}}],\"dd\":[{\"h\":\"Depths\",\"b\":\"The 23 cm system combines an 18 cm **latex mattress** and a 5 cm **latex topper.** The 28 cm system combines a 20 cm **latex mattress** and an 8 cm **latex topper.**\",\"fig\":null}]},{\"label\":\"How the Mix Works\",\"title\":\"How Do I Choose a Mix?\",\"lead\":\"Start with your own **weight.** Your proportions and the feel you prefer help you choose between nearby mixes.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Do I Choose a Mix?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"The Starting Point\",\"b\":\"Enter the **weight** of the person sleeping here. The guide suggests a pair and shows the **firmness** of each piece. You can compare the other approved pairs before deciding.\",\"fig\":null}]},{\"label\":\"Two Related Firmnesses\",\"title\":\"Why Are the Levels Close Together?\",\"lead\":\"Each mix pairs neighbouring **firmness** levels. The **latex topper** adapts at the surface and the **latex mattress** supports you underneath.\",\"fig\":{\"src\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"w\":653,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Why Are the Levels Close Together?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":2}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Two Close Levels\",\"b\":\"Light Mix pairs Medium with Soft. Safe Mix pairs Firm with Medium. Power Mix pairs Extra Firm with Firm. The **latex mattress** is named first in each pair.\",\"fig\":null}]},{\"label\":\"What Firmness Means\",\"title\":\"Does Firm Mean Hard?\",\"lead\":\"**Firmness** describes how the **latex mattress** carries your body. The **latex topper** changes the first contact with that underlying **support.**\",\"fig\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"w\":586,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Does Firm Mean Hard?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":0}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":0}}],\"dd\":[{\"h\":\"Firmness\",\"b\":\"**Firmness** describes resistance under load. A Firm **latex mattress** can still have a yielding surface when paired with a Medium **latex topper.**\",\"fig\":null}]},{\"label\":\"One Cover or Two?\",\"title\":\"One Shared Cover or Two?\",\"lead\":\"Separate **covers** let you lift and air the **latex topper.** A shared **cover** holds the two components in one piece. The **latex** and price stay the same.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"One Shared Cover or Two?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Compare Finishes\",\"b\":\"Separate **Covers** let you lift the **latex topper** to air it. One Shared **Cover** holds both pieces inside a single outer **cover.** Both arrangements keep the same overall **depth.**\",\"fig\":null}]},{\"label\":\"Covers and Depth\",\"title\":\"Do the Covers Add Extra Depth?\",\"lead\":\"No. Both the 23 cm and 28 cm measurements already include the **covers.** Changing fabric or finish does not change overall **depth.**\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"Do the Covers Add Extra Depth?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Included Depth\",\"b\":\"The stated 23 cm or 28 cm includes the **covers.** Choosing a different fabric or finish leaves the overall **depth** unchanged.\",\"fig\":null}]},{\"label\":\"Zip and Washing\",\"title\":\"How Should I Wash the Fabric?\",\"lead\":\"Remove the zipped **cover** and check the care label. The maximum wash temperature for all four fabrics is 40 degrees C.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Should I Wash the Fabric?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Cover Care\",\"b\":\"Remove the outer fabric before washing. Follow the sewn-in care label and the stated maximum temperature of 40 degrees C. Keep the **latex** out of the washing machine.\",\"fig\":null}]},{\"label\":\"Cover System\",\"title\":\"How Do the Four Fabrics Differ?\",\"lead\":\"Compare **cotton, cotton** and wool, aloe vera and cashmere with silver ions. Choose the fabric first, then decide how the **covers** fit the two components.\",\"fig\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":311,\"h\":233,\"labels\":[],\"links\":[]},\"figAlt\":\"How Do the Four Fabrics Differ?\",\"row\":[{\"text\":\"View Gallery\",\"to\":{\"k\":\"gal\",\"i\":3}},{\"text\":\"Take a Closer Look\",\"to\":{\"k\":\"study\",\"i\":6}}],\"dd\":[{\"h\":\"Construction\",\"b\":\"The **latex mattress** and **latex topper** remain two components even when enclosed together. Choose how you want to handle them before selecting the finish.\",\"fig\":null},{\"h\":\"Zip and Fabric\",\"b\":\"The zip gives you access to the removable outer fabric. With two **covers** you can remove one fabric **cover** at a time.\",\"fig\":null},{\"h\":\"Care\",\"b\":\"Remove the outer fabric before washing. Follow the sewn-in care label and the stated maximum temperature of 40 degrees C. Keep the **latex** out of the washing machine.\",\"fig\":null},{\"h\":\"Four Fabrics\",\"b\":\"Compare **Natural Cotton,** Double-Sided **Cotton** / Wool, Aloe Vera Blend and Cashmere + Silver Ions. Then choose one shared **cover** or separate **covers.**\",\"fig\":null}]}]}],\"band\":[0,1,2,3,4,6,7,8,9,10,11],\"bandExtra\":[{\"after\":1,\"text\":\"Dual Plush Concept\",\"to\":{\"k\":\"study\",\"i\":7}}],\"index\":[[[0,1,2,3],[4,5,6]],[[7,8,9,10],[11,12]]],\"gallery\":[{\"caption\":\"Latex Topper + Latex Mattress, One Concept\",\"title\":\"Latex Topper + Latex Mattress, One Concept\",\"img\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"thumb\":\"__BASE__v3-p-8eb5bdee7e919e43d444.webp\",\"alt\":\"Latex Topper + Latex Mattress, One Concept\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":2,\"tab\":\"qa\"}},{\"caption\":\"Comfort Layer + Support Layer\",\"title\":\"Comfort Layer + Support Layer\",\"img\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"thumb\":\"__BASE__v3-p-46cbde82b24e79b402dd.webp\",\"alt\":\"Comfort Layer + Support Layer\",\"about\":{\"k\":\"q\",\"t\":12,\"q\":0,\"tab\":\"qa\"}},{\"caption\":\"Two Cores, Two Firmnesses\",\"title\":\"Two Cores, Two Firmnesses\",\"img\":\"__BASE__v3-p-3fc291000557bb373d4c.webp\",\"thumb\":\"__BASE__v3-p-bf55b47e093ee9fb262e.webp\",\"alt\":\"Two Cores, Two Firmnesses\",\"about\":{\"k\":\"q\",\"t\":1,\"q\":1,\"tab\":\"qa\"}},{\"caption\":\"Lift the Latex Topper\",\"title\":\"Lift the Latex Topper\",\"img\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"thumb\":\"__BASE__v3-p-9a4c84857ebd30da70d8.webp\",\"alt\":\"Lift the Latex Topper\",\"about\":{\"k\":\"q\",\"t\":1,\"q\":6,\"tab\":\"qa\"}},{\"caption\":\"In Nature\",\"title\":\"In Nature\",\"img\":\"__BASE__v3-p-886814b3f706622cf4d5.webp\",\"thumb\":\"__BASE__v3-p-1ed3ee03a600f36254c9.webp\",\"alt\":\"In Nature\",\"about\":{\"k\":\"q\",\"t\":11,\"q\":0,\"tab\":\"qa\"}},{\"caption\":\"Made to Your Bed\",\"title\":\"Made to Your Bed\",\"img\":\"__BASE__v3-p-6edddf9d999402300268.webp\",\"thumb\":\"__BASE__v3-p-518d242be928f7a99c3d.webp\",\"alt\":\"Made to Your Bed\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":3,\"tab\":\"qa\"}},{\"caption\":\"Natural Latex\",\"title\":\"Natural Latex\",\"img\":\"__BASE__v3-p-d0bdac8431f2abbefa8f.webp\",\"thumb\":\"__BASE__v3-p-302d35706b439d6b4270.webp\",\"alt\":\"Natural Latex\",\"about\":{\"k\":\"q\",\"t\":0,\"q\":1,\"tab\":\"qa\"}},{\"caption\":\"Elastic Latex\",\"title\":\"Elastic Latex\",\"img\":\"__BASE__v3-p-42a09cbaadf8d398cbc8.webp\",\"thumb\":\"__BASE__v3-p-f46335350fd7c264f388.webp\",\"alt\":\"Elastic Latex\",\"about\":{\"k\":\"q\",\"t\":2,\"q\":4,\"tab\":\"qa\"}},{\"caption\":\"Adjustable Beds\",\"title\":\"Adjustable Beds\",\"img\":\"__BASE__v3-p-1b20fe4b508be31656cd.webp\",\"thumb\":\"__BASE__v3-p-f1ba70efc557a7a73bac.webp\",\"alt\":\"Adjustable Beds\",\"about\":{\"k\":\"q\",\"t\":6,\"q\":5,\"tab\":\"qa\"}},{\"caption\":\"7 Zones\",\"title\":\"7 Zones\",\"img\":\"__BASE__v3-p-10324df3e545c06ad3e2.webp\",\"thumb\":\"__BASE__v3-p-19150249164727a7e207.webp\",\"alt\":\"7 Zones\",\"about\":{\"k\":\"q\",\"t\":5,\"q\":1,\"tab\":\"qa\"}},{\"caption\":\"Open-Cell Ventilation\",\"title\":\"Open-Cell Ventilation\",\"img\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"thumb\":\"__BASE__v3-p-dbb1be4ae93808221668.webp\",\"alt\":\"Open-Cell Ventilation\",\"about\":{\"k\":\"q\",\"t\":2,\"q\":5,\"tab\":\"qa\"}},{\"caption\":\"Made to Order. Final Vision\",\"title\":\"Made to Order. Final Vision\",\"img\":\"__BASE__v3-p-641c9a431cd275fa3648.webp\",\"thumb\":\"__BASE__v3-p-718f6c20ff87a4527978.webp\",\"alt\":\"Made to Order. Final Vision\",\"about\":{\"k\":\"q\",\"t\":2,\"q\":1,\"tab\":\"qa\"}},{\"caption\":\"Dual Plush, Layer by Layer\",\"title\":\"Dual Plush, Layer by Layer\",\"img\":\"__BASE__v3-layers-86c99605ab4451d48555.webp\",\"thumb\":\"__BASE__v3-layersth-901fb027d849f49bb7cd.webp\",\"alt\":\"Botanic Dual Plush in its layers, from the topper cover at the top to the mattress cover at the base\",\"about\":{\"k\":\"study\",\"i\":7}}],\"studies\":[{\"kicker\":\"A CLOSER LOOK / 01\",\"title\":\"What Is Inside My Latex Mattress?\",\"fig\":{\"src\":\"__BASE__v3-f-83a526fdebcc9afa6b56.webp\",\"w\":818,\"h\":516,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**Latex Mattress and Latex Topper**\",\"light\":false},{\"x\":669,\"y\":69,\"size\":16,\"text\":\"**01**\",\"light\":true},{\"x\":756,\"y\":335,\"size\":16,\"text\":\"**02**\",\"light\":true},{\"x\":506,\"y\":421,\"size\":19,\"text\":\"**01 Adaptive Latex Topper**\",\"light\":false},{\"x\":506,\"y\":491,\"size\":19,\"text\":\"**02 Supportive Latex Mattress**\",\"light\":false}],\"links\":[]},\"alt\":\"What Is Inside My Latex Mattress?\",\"items\":[{\"num\":\"01\",\"h\":\"First Contact\",\"b\":\"Your **shoulder** meets the more adaptive **latex topper.**\"},{\"num\":\"02\",\"h\":\"Support\",\"b\":\"The supportive **latex mattress** carries your **weight** as you settle.\"},{\"num\":\"03\",\"h\":\"My Choice\",\"b\":\"Move the **latex topper** underneath for more direct contact with the **latex mattress.**\"}],\"cta\":{\"text\":\"Change the Order\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":8,\"tab\":\"qa\"}}},{\"kicker\":\"A CLOSER LOOK / 02\",\"title\":\"What Happens When I Roll Over?\",\"fig\":{\"src\":\"__BASE__v3-f-84df5cd87fd2d69bd1dc.webp\",\"w\":644,\"h\":519,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**Changes in Pressure**\",\"light\":false}],\"links\":[],\"preview\":true},\"alt\":\"What Happens When I Roll Over?\",\"items\":[{\"num\":\"01\",\"h\":\"Settle\",\"b\":\"Your **shoulder** and hip put more **pressure** on a smaller area when you lie on your side.\"},{\"num\":\"02\",\"h\":\"Turn\",\"b\":\"Roll onto your back and your **weight** spreads over a wider area.\"},{\"num\":\"03\",\"h\":\"Recover\",\"b\":\"The **latex** springs back where you have moved away. Notice how easily you can turn again.\"}],\"cta\":{\"text\":\"Explore Support\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}}},{\"kicker\":\"A CLOSER LOOK / 03\",\"title\":\"How High Will My Bed Be?\",\"fig\":{\"src\":\"__BASE__v3-f-7ac422c3ecb90ffd52eb.webp\",\"w\":844,\"h\":523,\"labels\":[{\"x\":9,\"y\":0,\"size\":22,\"text\":\"**Finished Depths**\",\"light\":false},{\"x\":514,\"y\":431,\"size\":16,\"text\":\"**8 cm**\",\"light\":false},{\"x\":110,\"y\":449,\"size\":16,\"text\":\"**5 cm**\",\"light\":false},{\"x\":255,\"y\":494,\"size\":21,\"text\":\"**23 cm**\",\"light\":false},{\"x\":660,\"y\":494,\"size\":21,\"text\":\"**28 cm**\",\"light\":false},{\"x\":102,\"y\":513,\"size\":18,\"text\":\"**18 cm**\",\"light\":false},{\"x\":506,\"y\":513,\"size\":18,\"text\":\"**20 cm**\",\"light\":false}],\"links\":[]},\"alt\":\"How High Will My Bed Be?\",\"items\":[{\"num\":\"01\",\"h\":\"Measure the Base\",\"b\":\"Measure from the floor to the top of your bed base.\"},{\"num\":\"02\",\"h\":\"Add the Depth\",\"b\":\"Choose 18 + 5 cm or 20 + 8 cm. The **latex topper** is already included.\"},{\"num\":\"03\",\"h\":\"Check the Edge\",\"b\":\"Compare that height with a bed you find comfortable to get out of.\"}],\"cta\":{\"text\":\"Choose Depth\",\"to\":{\"k\":\"step\",\"role\":\"depth\"}}},{\"kicker\":\"A CLOSER LOOK / 04\",\"title\":\"Where Do the Seven Zones Work?\",\"fig\":{\"src\":\"__BASE__v3-f-543d50541d60f8bdf047.webp\",\"w\":736,\"h\":523,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**Follow the Body from Head to Foot**\",\"light\":false},{\"x\":132,\"y\":519,\"size\":19,\"text\":\"**Head Shoulder Back Pelvis Knees Legs Ankles**\",\"light\":false}],\"links\":[]},\"alt\":\"Where Do the Seven Zones Work?\",\"items\":[{\"num\":\"01\",\"h\":\"Shoulder\",\"b\":\"Notice where the **shoulder** settles into the surface when you lie on your side.\"},{\"num\":\"02\",\"h\":\"Waist and Pelvis\",\"b\":\"The surface follows your waist while your pelvis places a different load on the **latex mattress.**\"},{\"num\":\"03\",\"h\":\"One Choice\",\"b\":\"Both the **latex mattress** and **latex topper** are zoned. You choose the mix for the pair.\"}],\"cta\":{\"film\":true,\"text\":\"Watch the Zone Film\"}},{\"kicker\":\"A CLOSER LOOK / 05\",\"title\":\"How Does Air Move Through Latex?\",\"fig\":{\"src\":\"__BASE__v3-f-4897a23787d170820f8f.webp\",\"w\":731,\"h\":516,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**A Closer Look at the Channels**\",\"light\":false},{\"x\":527,\"y\":448,\"size\":22,\"text\":\"**Air Channels**\",\"light\":false},{\"x\":527,\"y\":492,\"size\":18,\"text\":\"Possible airflow\",\"light\":false}],\"links\":[]},\"alt\":\"How Does Air Move Through Latex?\",\"items\":[{\"num\":\"01\",\"h\":\"Look for the Openings\",\"b\":\"The rounded holes in the **latex** are part of the design.\"},{\"num\":\"02\",\"h\":\"Follow the Air\",\"b\":\"As the **latex** compresses and recovers, air can move through the open passages.\"},{\"num\":\"03\",\"h\":\"What You Feel\",\"b\":\"Bedding, the bed base and your room temperature also affect how warm you feel.\"}],\"cta\":{\"film\":true,\"text\":\"Watch the Airflow Film\"}},{\"kicker\":\"A CLOSER LOOK / 06\",\"title\":\"Where Does Natural Latex Come from?\",\"fig\":{\"src\":\"__BASE__v3-f-4421fe52bc017f600906.webp\",\"w\":634,\"h\":523,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**Collecting Latex**\",\"light\":false},{\"x\":311,\"y\":519,\"size\":19,\"text\":\"**From the Rubber Tree**\",\"light\":false}],\"links\":[]},\"alt\":\"Where Does Natural Latex Come from?\",\"items\":[{\"num\":\"01\",\"h\":\"The Tree\",\"b\":\"The milky liquid collected from the rubber tree is **natural latex.**\"},{\"num\":\"02\",\"h\":\"The Process\",\"b\":\"The **Dunlop** process turns this liquid into elastic foam that can **support** your **weight.**\"},{\"num\":\"03\",\"h\":\"The Bed\",\"b\":\"Both the **latex mattress** and **latex topper** use **natural Dunlop latex.**\"}],\"cta\":{\"film\":true,\"text\":\"Watch the Origin Film\"}},{\"kicker\":\"A CLOSER LOOK / 07\",\"title\":\"How Do I Look After the Cover?\",\"fig\":{\"src\":\"__BASE__v3-f-20dff0dc4e9004e9dd86.webp\",\"w\":800,\"h\":516,\"labels\":[{\"x\":0,\"y\":0,\"size\":22,\"text\":\"**The Cover and the Latex**\",\"light\":false},{\"x\":100,\"y\":465,\"size\":19,\"text\":\"**Unzip**\",\"light\":false},{\"x\":324,\"y\":465,\"size\":19,\"text\":\"**Check the Label**\",\"light\":false},{\"x\":588,\"y\":465,\"size\":19,\"text\":\"**Care for the Cover**\",\"light\":false}],\"links\":[]},\"alt\":\"How Do I Look After the Cover?\",\"items\":[{\"num\":\"01\",\"h\":\"Start with the Zip\",\"b\":\"Check whether your **latex mattress** and **latex topper** share one **cover** or have separate **covers.**\"},{\"num\":\"02\",\"h\":\"Read the Label\",\"b\":\"Check the care instructions for your chosen fabric before washing.\"},{\"num\":\"03\",\"h\":\"Keep the Latex Dry\",\"b\":\"The care label applies to the fabric **cover.** Keep the **latex** out of the washing machine.\"}],\"cta\":{\"text\":\"Compare Covers\",\"to\":{\"k\":\"step\",\"role\":\"cover\"}}},{\"kicker\":\"A CLOSER LOOK / 08\",\"title\":\"How Is Dual Plush Built?\",\"sub\":\"Two independent natural latex products working together for personalised comfort.\",\"alt\":\"Botanic Dual Plush in its layers, from the topper cover at the top to the mattress cover at the base\",\"fig\":{\"src\":\"__BASE__v3-layers-86c99605ab4451d48555.webp\",\"w\":994,\"h\":740,\"labels\":[],\"links\":[]},\"layers\":{\"pill\":\"Latex Mattress + Latex Topper\",\"groups\":[{\"label\":\"Latex Topper\",\"y0\":12,\"y1\":348},{\"label\":\"Latex Mattress\",\"y0\":350,\"y1\":722}],\"bands\":[{\"num\":\"01\",\"y0\":12,\"y1\":205},{\"num\":\"01\",\"y0\":285,\"y1\":348},{\"num\":\"02\",\"y0\":205,\"y1\":285},{\"num\":\"03\",\"y0\":350,\"y1\":425},{\"num\":\"03\",\"y0\":575,\"y1\":722},{\"num\":\"04\",\"y0\":428,\"y1\":575}],\"chips\":[\"Dual Plush System\",\"100% Natural Latex\",\"Two Independent Covers\",\"Personalised Comfort\",\"Breathable & Durable\"]},\"items\":[{\"num\":\"01\",\"h\":\"Topper Cover\",\"b\":\"The cover of the **latex topper**, on top and underneath. It is the surface your body meets first.\"},{\"num\":\"02\",\"h\":\"Latex Topper Core\",\"b\":\"The adaptive **latex** core of the topper. It follows your curves at the shoulder and hip.\"},{\"num\":\"03\",\"h\":\"Mattress Cover\",\"b\":\"The cover of the **latex mattress**: on top, between the topper and the core, and around the core at the base and sides.\"},{\"num\":\"04\",\"h\":\"Latex Mattress Core (7 Zones)\",\"b\":\"The supportive **latex** core, shaped in **7 zones**. It carries your **weight**.\"}],\"cta\":{\"text\":\"Why Just Two Components?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":5,\"tab\":\"qa\"}}}],\"fit\":{\"kicker\":\"Botanic Dual Plush\",\"title\":\"Is This the Right Feel for Me?\",\"img\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"w\":440,\"h\":330,\"labels\":[],\"links\":[]},\"alt\":\"Is This the Right Feel for Me?\",\"items\":[{\"h\":\"I Want More Adaptation\",\"b\":\"If your **shoulder** likes a little cushioning but you still want a supportive bed underneath, try a paired feel.\"},{\"h\":\"Can I Change My Mind?\",\"b\":\"Yes. Move the **latex topper** underneath to lie directly on the supporting **latex mattress.**\"},{\"h\":\"When Would I Choose Original?\",\"b\":\"Prefer the same resilient feel as you turn, with no separate **latex topper** to handle? Consider Botanic Original.\"}],\"how\":{\"text\":\"See How It Works\",\"to\":{\"k\":\"study\",\"i\":0}},\"choose\":{\"text\":\"Choose Mix\",\"to\":{\"k\":\"step\",\"role\":\"firmness\"}}},\"home\":{\"kicker\":\"100% NATURAL DUNLOP LATEX MATTRESS AND LATEX TOPPER\",\"title\":[{\"t\":\"Adaptive Latex Topper and\",\"size\":39.1,\"bold\":false},{\"t\":\"Supportive Latex Mattress\",\"size\":39.1,\"bold\":true}],\"text\":\"The function of the **Natural Latex Topper** is to provide **greater adaptation.** The function of the **Natural Latex Mattress** is to provide **support.**\",\"deeper\":{\"k\":\"q\",\"t\":0,\"q\":0,\"tab\":\"qa\"},\"fitLabel\":\"Is Dual Plush for Me?\",\"video\":{\"x\":614,\"y\":114,\"w\":520,\"h\":363},\"band\":[{\"text\":\"Natural Bio Origin\",\"sub\":\"From the Rubber Tree\",\"to\":{\"k\":\"study\",\"i\":5}},{\"text\":\"Two Ways to Sleep\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":8,\"tab\":\"qa\"}},{\"text\":\"Custom Made to Order\",\"to\":{\"k\":\"step\",\"role\":\"size\"}},{\"text\":\"Buy Direct from the Manufacturer\",\"to\":{\"k\":\"q\",\"t\":10,\"q\":5,\"tab\":\"qa\"}}],\"bandPhoto\":\"__BASE__v3-p-31e3d77c1f9389fb0356.webp\",\"tabs\":[{\"name\":\"Comfort\",\"title\":\"What Will I Feel First?\",\"body\":\"With the **latex topper** on top, your **shoulder** settles into the adaptive surface. Want more direct **support?** Place it beneath the **latex mattress.**\",\"img\":{\"src\":\"__BASE__v3-p-7e40b7294b4bcaea39d4.webp\",\"alt\":\"What Will I Feel First?\"},\"clip\":null,\"imgTo\":{\"k\":\"study\",\"i\":0},\"imgLabel\":\"See Both Layers\",\"explore\":{\"text\":\"Explore Comfort\",\"to\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":2,\"q\":0,\"tab\":\"dd\",\"p\":0}},{\"name\":\"Adaptation\",\"title\":\"What Happens When I Turn?\",\"body\":\"The **latex topper** responds to small changes in **pressure** as you turn. The supportive **latex mattress** supports your new position.\",\"img\":{\"src\":\"__BASE__v3-p-5d46080fcd8e69814ca7.webp\",\"alt\":\"What Happens When I Turn?\"},\"clip\":\"21c46a55504574f6\",\"imgTo\":{\"k\":\"study\",\"i\":1},\"imgLabel\":\"See the Contact Points\",\"explore\":{\"text\":\"Explore Adaptation\",\"to\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":6,\"q\":0,\"tab\":\"dd\",\"p\":0}},{\"name\":\"Support\",\"title\":\"Which Part Supports Me?\",\"body\":\"The **latex mattress** carries your **weight.** The **latex topper** adds cushioning above it. Each has seven **zones** running from head to foot.\",\"img\":{\"src\":\"__BASE__v3-p-ca3b304e3a00befbfebc.webp\",\"alt\":\"Which Part Supports Me?\"},\"clip\":\"4a2b21677d2e8623\",\"imgTo\":{\"k\":\"study\",\"i\":3},\"imgLabel\":\"See the Support Pattern\",\"explore\":{\"text\":\"Explore Support\",\"to\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"qa\"}},\"depth\":{\"k\":\"q\",\"t\":4,\"q\":0,\"tab\":\"dd\",\"p\":0}}]},\"selPhoto\":\"__BASE__v3-p-775095ed75655819eab7.webp\",\"selCut\":false,\"film\":{\"poster\":\"__BASE__v3-p-ea2c558866ed34970dca.webp\",\"preview\":\"https://media.divinedunlop.com/ddtv/dual-plush-main-loop-faststart-73957f6bc0b92a0e8cda.mp4\",\"secs\":5},\"clips\":{\"69628a40c697b549\":{\"id\":\"V2\",\"t0\":0.8,\"file\":\"https://media.divinedunlop.com/videos/natural-latex-milk-to-foam-origin.mp4\",\"cap\":\"Natural Origin\",\"alt\":\"Short film, no sound: latex collected from the rubber tree and made into natural Dunlop latex foam\",\"poster\":\"__BASE__v3-p-43b030f846eb6c7930ba.webp\"},\"21c46a55504574f6\":{\"id\":\"V3\",\"fit\":\"contain\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-elasticity-adjustable-bed.mp4\",\"cap\":\"On an Adjustable Base\",\"alt\":\"Short film, no sound: a natural latex mattress bending with an adjustable bed base\",\"poster\":\"__BASE__v3-p-4d09c33ad78917a81a84.webp\"},\"4a2b21677d2e8623\":{\"id\":\"V4\",\"t0\":0.5,\"file\":\"https://media.divinedunlop.com/videos/natural-latex-7-zone-spinal-alignment.mp4\",\"cap\":\"The Seven Zones\",\"alt\":\"Short film, no sound: seven support zones from head to ankle beneath a sleeper\",\"poster\":\"__BASE__v3-p-55afec80dff4479673e8.webp\"},\"6c423922a08a738d\":{\"id\":\"V5\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-airflow-ventilation-channels.mp4\",\"cap\":\"Air Through Latex\",\"alt\":\"Short film, no sound: a fine cloth lifts above open-cell natural latex to show how air moves\",\"poster\":\"__BASE__v3-p-5c32d95f340d33dd4068.webp\"},\"01f4660ca711fa30\":{\"id\":\"V6\",\"file\":\"https://media.divinedunlop.com/videos/natural-latex-durability-pressure-test.mp4\",\"cap\":\"Under Load\",\"alt\":\"Short film, no sound: natural latex compressed under load and recovering\",\"poster\":\"__BASE__v3-p-0516ae677eb293fbf9ef.webp\"}},\"fabrics\":[\"Natural Cotton\",\"Double-Sided Cotton / Wool\",\"Aloe Vera Blend\",\"Cashmere + Silver Ions\"],\"stepPages\":{\"size\":{\"links\":[]},\"depth\":{\"links\":[{\"text\":\"Why Depth Matters\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":0,\"tab\":\"qa\"}},{\"text\":\"Covers and Depth\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":5,\"tab\":\"qa\"}}],\"fig\":{\"src\":\"__BASE__v3-f-l515-4d7340fe6272e77c4790.webp\",\"w\":515,\"h\":340,\"labels\":[],\"links\":[]},\"alt\":\"The finished depth, cover included\",\"head\":\"The Finished Depth Includes the Cover\",\"text\":\"Choose the total height of your bed with the base in mind. Check how high the edge will sit when you get in and out.\",\"compare\":{\"text\":\"Compare Depths\",\"to\":{\"k\":\"study\",\"i\":2}}},\"mix\":{\"links\":[{\"text\":\"How the Mix Works\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":1,\"tab\":\"qa\"}},{\"text\":\"Two Related Firmnesses\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":2,\"tab\":\"qa\"}},{\"text\":\"What Firmness Means\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":3,\"tab\":\"qa\"}}],\"order\":{\"text\":\"Can I Change the Order?\",\"to\":{\"k\":\"q\",\"t\":1,\"q\":8,\"tab\":\"qa\"}}},\"covers\":{\"links\":[{\"text\":\"One Cover or Two?\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":4,\"tab\":\"qa\"}},{\"text\":\"Zip and Washing\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":6,\"tab\":\"qa\"}},{\"text\":\"Cover System\",\"to\":{\"k\":\"q\",\"t\":12,\"q\":7,\"tab\":\"qa\"}}]}},\"research\":{\"title\":\"Off-Gassing / Read the Evidence\",\"items\":[{\"h\":\"2019 / Polyurethane\",\"text\":\"Eight designs tested under different environmental conditions. Heat increased emissions.\",\"url\":\"https://pubmed.ncbi.nlm.nih.gov/31290311/\"},{\"h\":\"2022 / Memory Foam\",\"text\":\"Two products monitored for 32 days. Results below the available health benchmarks for those products.\",\"url\":\"https://pubmed.ncbi.nlm.nih.gov/35588879/\"},{\"h\":\"US EPA / Indoor Air\",\"text\":\"What VOCs are, how they can affect you and how **ventilation** can help.\",\"url\":\"https://www.epa.gov/indoor-air-quality-iaq/care-your-air-guide-indoor-air-quality\"}],\"note\":\"Neither study tested Botanic or established a result for all gel products.\",\"buttons\":[{\"text\":\"Back to Off-Gassing\",\"to\":{\"k\":\"q\",\"t\":3,\"q\":5,\"tab\":\"qa\"}},{\"text\":\"Explore Ventilation\",\"to\":{\"k\":\"q\",\"t\":8,\"q\":0,\"tab\":\"qa\"}}]}}".split('__BASE__').join(window.__DDTVX_CONFIG.base));
    var D18 = {"sizes":[{"label":"Small Single 75x190 cm.- 30” x 75”","dims":[75,190],"mod":800,"name":"Small Single"},{"label":"Small Special Single 75x200 cm.","dims":[75,200],"mod":803,"name":"Small Special Single"},{"label":"Euro Special Single 80x200 cm.","dims":[80,200],"mod":804,"name":"Euro Special Single"},{"label":"Single: 90 x 190 cm (36 x 75 inches)","dims":[90,190],"mod":877,"name":"Single"},{"label":"Special Single 90x200 cm.","dims":[90,200],"mod":888,"name":"Special Single"},{"label":"Large Single 100x200 cm.","dims":[100,200],"mod":999,"name":"Large Single"},{"label":"Small Double: 120 x 190 cm (48 x 75 inches)","dims":[120,190],"mod":1137,"name":"Small Double"},{"label":"Special Small Double 120x200 cm.","dims":[120,200],"mod":1148,"name":"Special Small Double"},{"label":"UK Double: 135 x 190 cm (54 x 75 inches)","dims":[135,190],"mod":1277,"name":"UK Double"},{"label":"Compact Double – 140×190 cm","dims":[140,190],"mod":1333,"name":"Compact Double"},{"label":"Euro Double 140x200 cm.","dims":[140,200],"mod":1355,"name":"Euro Double"},{"label":"UK King 150x200 cm. (60 x 78 inches)","dims":[150,200],"mod":1388,"name":"UK King"},{"label":"King Long – 150×210 cm","dims":[150,210],"mod":1444,"name":"King Long"},{"label":"Euro King 160x200 cm. 63.0” x 78.7”","dims":[160,200],"mod":1455,"name":"Euro King"},{"label":"Euro King Long – 160×210 cm","dims":[160,210],"mod":1555,"name":"Euro King Long"},{"label":"Euro King XL – 160×220 cm","dims":[160,220],"mod":1593,"name":"Euro King XL"},{"label":"Super King 180x200 cm.   70.9” x 78.7”","dims":[180,200],"mod":1599,"name":"Super King"},{"label":"Super King Long – 180×210 cm","dims":[180,210],"mod":1639,"name":"Super King Long"},{"label":"Super King XL – 180×220 cm","dims":[180,220],"mod":1777,"name":"Super King XL"},{"label":"Emperor 200x200 cm.  78.7” x 78.7”","dims":[200,200],"mod":1788,"name":"Emperor"},{"label":"Emperor Long – 200×210 cm","dims":[200,210],"mod":1888,"name":"Emperor Long"},{"label":"Emperor XL – 200×220 cm","dims":[200,220],"mod":1939,"name":"Emperor XL"}],"depths":[{"cm":"23","inch":"cm · 9.1 in","name":"Balanced Plush Depth","desc":"18 cm support mattress + 5 cm comfort topper. A balanced profile with a clear sense of support.","mat":18,"top":5,"mod":0,"native":"H -23 cm. - 18 cm Latex Mattress + 5 cm. Latex Topper Balanced Plush Depth"},{"cm":"28","inch":"cm · 11.0 in","name":"Deep Plush Comfort","desc":"20 cm support mattress + 8 cm comfort topper. More natural latex above and below, for a deeper comfort.","mat":20,"top":8,"mod":200,"native":"H -28 cm - 20 cm. Latex mattress + 8 cm. Latex topper Deep Plush Comfort"}],"covers":[{"key":"cotton","name":"Organic Cotton","tag":"Maximum Breathability","body":"The purest airflow option. Organic cotton is the most breathable natural fibre – ideal for warmer sleepers or warmer climates. Natural, washable, clean. Maximum air circulation at the sleep surface at all times.","img":"https://media.divinedunlop.com/covers/natural-cotton-cover-texture.webp","mod":0,"full":"100% Organic Cotton","line":"Best natural ventilation."},{"key":"wool","name":"Double-Sided Cotton / Wool","tag":"Summer and Winter Versatility","body":"Cotton side for summer – maximum airflow. Wool side for winter – the best natural thermal regulator available. Wool also functions as a natural fire barrier, meeting UK and EU hospitality standards without chemical flame retardants.","img":"https://media.divinedunlop.com/covers/cotton-wool-cover-texture.webp","mod":0,"full":"Cotton & Wool","line":"Double-sided cover · Best insulation."},{"key":"aloe","name":"Aloe Vera Blend","tag":"Elastic, Antibacterial and Plush","body":"Elastic and plush to the touch. Naturally antibacterial. Particularly suited for hotel environments and asthma-sensitive sleepers. The Aloe Vera treatment is integrated into the fibre structure – not a surface coating.","img":"https://media.divinedunlop.com/covers/aloe-vera-cotton-viscose-cover-texture.webp","mod":0,"full":"Aloe Vera + Cotton","line":"More elasticity."},{"key":"cashmere","name":"Cashmere + Silver Ions","tag":"Nano-Silver, Anti-static and Refined","body":"Nano-silver ions provide antibacterial and anti-static protection. Cashmere adds a refined, soft handfeel at the contact layer. The highest material quality option for those who prioritise surface feel and hygiene protection simultaneously.","img":"https://media.divinedunlop.com/covers/cashmere-silver-ions-cover-texture.webp","mod":77,"full":"Cashmere + Silver Ions","line":"Elasticity + softness."}],"finishes":[{"i":0,"key":"separate","name":"Separate Covers","short":"Separate Covers","tag":"Recommended construction","mod":0,"img":"","body":"The mattress and the topper each have their own cover. The topper sits on the mattress and is held in place with elastic straps. Each component stays breathable and easy to handle, and the two keep their separate functions."},{"i":1,"key":"shared","name":"One Shared Cover","short":"One Shared Cover","tag":"Alternative preference","mod":0,"img":"","body":"The mattress and the topper are placed together inside one cover. You see and handle one unified piece. Choose it if you prefer a single, uniform finish."}],"mixes":[{"i":0,"key":"Medium + Soft","mix":"Light Mix","mattress":"Medium","topper":"Soft","mod":0,"native":"medium-soft","range":"Recommended under 60 kg","rangeSt":"under 9.4 st","desc":"A Medium support mattress under a Soft comfort topper: the most adaptive surface of the three, for lighter bodies."},{"i":1,"key":"Firm + Medium","mix":"Safe Mix","mattress":"Firm","topper":"Medium","mod":0,"native":"firm-medium","range":"Recommended 60–95 kg","rangeSt":"9.4–15 st","desc":"A Firm support mattress under a Medium comfort topper: stable bearing with a controlled, adaptive surface."},{"i":2,"key":"Extra Firm + Firm","mix":"Power Mix","mattress":"Extra Firm","topper":"Firm","mod":88,"native":"xfirm-firm","range":"Recommended 95 kg and over","rangeSt":"15 st and over","desc":"An Extra Firm support mattress under a Firm comfort topper: the strongest load-bearing base with a firm, responsive surface."}],"firmness":{"notice":"Firmness is not a preference label. It is a body regulation system. The correct firmness for your body protects Support, Adaptation and long-term comfort. Choosing softer than your body requires is usually the bigger mistake – not the safer one.","sub":"Three approved mixes, each a support mattress with a comfort topper. Your body sets the starting point; your preference refines it.","decision2":"","cards":[],"guide":"Recommended ranges, not limits. Your body weight sets the starting point; your proportions and your comfort preference refine it."},"product":{"name":"Botanic Dual Plush – Organic Latex Mattress + Latex Topper","intro":"A natural Dunlop latex support mattress with a separate natural latex comfort topper, made together as one sleep system."},"specialist":{"key":"xfirm","label":"Specialist Model: Orthopaedic Coconut Core","url":"https://divinedunlop.com/products/orthopaedic-coconut-coirs-100-organic-latex","note":"Extra Firm is a specialist route, not a standard BOTANIC configuration"}};
    var FIN = {"sep":{"vb":"11.3 19.2 1366.6 562.6","w":1367,"h":563,"body":"<path d=\"M46.4 140.1L694 294.5C694 294.5 716.9 297.5 728.4 296.4C741.6 295.2 758.5 291.3 773.3 287C874.8 257.8 1343.9 119.5 1337.2 121.1C1330.6 122.7 932.5 238.7 733.5 296.6\" fill=\"none\" stroke=\"#383626\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M748.2 547.5C859 504.7 1239.8 340.1 1340.3 293.8C1347.2 290.7 1350.9 279.2 1351.5 270.1C1352.6 253.4 1348.1 208.6 1346.8 193.7C1346.3 189.2 1346.9 181.9 1343.4 180.9C1339 179.6 1328.1 183.5 1320.6 186C1224.9 218 868.7 339.8 769.2 372.6C754.1 377.6 738.8 383 723.2 383.1C705.2 383.2 681.4 379 661 373.5C549.8 344 159.8 234.5 56.4 205.5C51 204 43.5 198.2 40.5 199.7C37.5 201.2 38.8 209.5 38.5 214.6C38.1 228.2 37.5 265.9 37.6 281.6C37.6 290.7 37.9 301.3 38.8 308.8C39.6 314.9 40.7 322.7 43.2 326.6C45.5 330.4 49.9 331.2 53.6 332.5C159 369.9 559.6 515.1 675.4 551C698.9 558.3 725 556.5 748.2 547.5Z\" fill=\"none\" stroke=\"#383626\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M41.9 192.8L43.5 137.6C43.5 137.6 90.1 123.5 164.4 113.1C332.4 89.7 622.9 56.9 701.9 46.3C710.1 45.2 718.5 45.2 726.7 46.1C828.3 56.7 1209.6 97.8 1311.7 110.1C1321.2 111.2 1333.9 110.9 1339.2 119.8C1344.6 128.7 1344.1 154.4 1343.7 163.8C1343.4 168.8 1340.4 174.6 1336.4 176C1237.9 210.2 858.3 335.8 752.5 369.1C736.1 374.3 718.5 379.8 701.9 375.7C583.4 346.3 41.9 192.8 41.9 192.8Z\" fill=\"none\" stroke=\"#383626\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"one":{"vb":"125.1 572 2472.7 1028.6","w":2473,"h":1029,"body":"<path d=\"M217.5 1162.5C208.3 1160 201.6 1150.8 197.8 1142.3C193.6 1133 192 1106.7 192 1106.7C192 1106.7 183.6 994.1 186.8 965C188.3 951.5 198.3 935.9 211.7 932.3C403.1 879.9 1140.8 697 1335.4 650.8C1349.9 647.4 1365.1 653.2 1379.8 655.5C1578.5 686 2333.1 803.1 2527.4 834C2533.8 835.1 2543 836.1 2545.3 841.3C2547.7 846.4 2541.9 857 2541.4 865C2540 890.3 2537.6 968.2 2536.8 993.4C2536.5 1001.2 2542.9 1012.5 2536.3 1016.7C2398.6 1103 1861.6 1425.7 1711.1 1511C1688.1 1524 1659.9 1532.6 1633.6 1529C1574.3 1520.7 1447.5 1485.3 1355 1461.3C1119 1400.3 410.3 1215.7 217.5 1162.5Z\" fill=\"none\" stroke=\"#383626\" stroke-width=\"21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M197.7 962.3C553.5 1041.7 1264.9 1200.5 1506.5 1251.5C1552.5 1261.3 1605.4 1272.7 1646.8 1268.2C1685.4 1264.1 1720 1241.8 1755.1 1225.1C1904.4 1154.2 2329.6 946.3 2542.2 842.3\" fill=\"none\" stroke=\"#383626\" stroke-width=\"21\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"}};   /* Revision 19.1: the Dual Plush finish drawings of Revision 18 (Two covers / One cover), as published there */   /* the Revision 18 product data, used only to hand the Classic View's own drawings the objects they know */
    var M = C.model, STEPS = M.steps, ROLES = STEPS.reduce(function (a, s) { a.push(s.role); if (s.also) a.push(s.also); return a; }, []);
    var KEY = 'ddtv-v3:' + M.key, DP = M.key === 'botanic-dual-plush';
    var BW = 1560, BH = 960;

    R.innerHTML = '<style>' + CSS + '</style><div class="v3" id="v3" style="' + Object.keys(M.palette).map(function (k) { return '--' + k + ':' + M.palette[k]; }).join(';') + '">' +
      '<div class="st" id="st" role="application" aria-roledescription="Interactive product guide" aria-label="' + esc(M.name.join(' ')) + ': interactive product guide">' +
      '<header class="hd" id="hd"></header><div class="mn" id="mn"></div><aside class="rt" id="rt" aria-label="Your Selection"></aside>' +
      '<div class="ov" id="ov" hidden></div><div class="toast" id="toast" role="status" aria-live="polite"></div></div></div>';
    var W = R.querySelector('#v3'), ST = R.querySelector('#st');
    function $(s) { return R.querySelector(s); }
    function $$(s) { return [].slice.call(R.querySelectorAll(s)); }
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
    /* the book's emphasis: **word** is Chillax 600 */
    function rich(s) { return esc(s).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<span class="pbr"></span>'); }   /* Revision 19.2: a line break in the copy is a paragraph break */
    function plain(s) { return String(s || '').replace(/\*\*/g, ''); }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    /* ---------- the stage: the 1560 x 960 frame of the book, scaled to the width the page gives it ---------- */
    /* Revision 19: a tablet held upright gets its own composition, 1166 units wide (the menu on a second row, Your Selection under the
       screen, A Closer Look stacked), so its text is about a third larger than the 1560 frame scaled down; the phone has its own file */
    var PW = 1166;
    function portrait(w) { return w < 1100 && (window.innerHeight || 0) > (window.innerWidth || 0) * 1.05; }
    function stageHeight(pt) {
      if (!pt) return BH;
      var k = S && S.at ? S.at.k : 'home';
      return k === 'study' ? 1520 : (k === 'all' || k === 'research') ? 1040 : 1346;
    }
    function fit() {
      var w = W.clientWidth || (R.host && R.host.clientWidth) || BW, pt = portrait(w), bw = pt ? PW : BW;
      W.classList.toggle('pt', pt);
      var u = Math.max(0.42, Math.min(1, w / bw));
      W.style.setProperty('--u', u.toFixed(4) + 'px');
      ST.style.width = Math.round(bw * u) + 'px'; ST.style.height = Math.round(stageHeight(pt) * u) + 'px';
      if (pt) {   /* upright: the stage ends under the lowest card of this screen */
        var top = ST.getBoundingClientRect().top, low = 0;
        [].slice.call(R.querySelectorAll('#mn > *, #rt')).forEach(function (e) { if (e.hidden) return; var b = e.getBoundingClientRect(); if (b.height) low = Math.max(low, b.bottom - top); });
        if (low) ST.style.height = Math.round(Math.max(low + 26 * u, (S.at.k === 'research' ? 1040 : 960) * u)) + 'px';
      }
    }
    if (window.ResizeObserver) { try { new ResizeObserver(fit).observe(W); } catch (e) { /* the resize event does it */ } }
    window.addEventListener('resize', fit);

    var IC = {
      ch: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      hm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      bk: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      ok: '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="M5.6 10.4l2.9 2.9 5.9-6.1" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      pl: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>',
      x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
      cam: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 014.5 5h2l1-1.5h5L13.5 5h2A1.5 1.5 0 0117 6.5v8A1.5 1.5 0 0115.5 16h-11A1.5 1.5 0 013 14.5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10.5" r="2.8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
      tap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.5V5.2a1.7 1.7 0 013.4 0v5.3m0-1.3a1.7 1.7 0 013.4 0v1.6m0-.6a1.7 1.7 0 013.2.8v4.2c0 3.6-2.5 6.3-6 6.3h-.6c-2.1 0-3.6-.9-4.8-2.6L4.6 15a1.6 1.6 0 012.5-2l1.9 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.4 4.6l-1.6-1M3.6 7.6H1.8M14.6 4.6l1.6-1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
    };

    /* ---------- the shop's options -> the television's data (D). The host maps both sides with the same keys. ---------- */
    var D = { sizes: [], depths: [], covers: [], finishes: [] };
    function readOptions() {
      if (!H.options) return false;
      D.sizes = H.options('size').map(function (o) {
        var m = /(\d{2,3})\s*[x×]\s*(\d{2,3})/.exec(o.text); if (!m) return null;
        var name = o.text.slice(0, m.index).replace(/[\s:–-]+$/, '').trim();
        return { dims: [+m[1], +m[2]], name: name, text: o.text, mod: o.mod };
      }).filter(Boolean);
      D.depths = H.options('depth').map(function (o) { var m = /(\d{2})\s*cm/i.exec(o.text); return m ? { cm: +m[1], text: o.text, mod: o.mod } : null; }).filter(Boolean);
      D.covers = [];
      H.options('cover').forEach(function (o) {
        var t = o.text, k = /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1;
        if (k >= 0) D.covers[k] = { i: k, name: C.fabrics[k], text: t, mod: o.mod };
      });
      D.finishes = [];
      if (DP) H.options('finish').forEach(function (o) {   /* the host keys it 0 = separate covers, 1 = one shared cover */
        var t = o.text, k = /under\s+one|one\s+cover|shared/i.test(t) ? 1 : /separate/i.test(t) ? 0 : -1;
        if (k >= 0) D.finishes[k] = { i: k, name: M.finishes[k].name, text: t, mod: o.mod };
      });
      D.firmMod = {};   /* the shop's modifier of each firmness, by the host's own key (Revision 18: the Power Mix +£88) */
      H.options('firmness').forEach(function (o) { if (o.key) D.firmMod[o.key] = o.mod; });
      return D.sizes.length > 0;
    }
    readOptions();

    /* ---------- state ---------- */
    var S = { view: 'tv', at: { k: 'home' }, ht: 0, ret: null, from: null, kg: '', cm: '', bagged: '' };
    ROLES.forEach(function (r) { S[r] = null; });
    try {   /* the reading place and the guide's inputs are kept for this visit (the choices themselves live in the shop's own dropdowns) */
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && saved.at) { S.at = saved.at; S.ht = saved.ht || 0; S.kg = saved.kg || ''; S.cm = saved.cm || ''; S.ret = saved.ret || null; S.from = saved.from || null; }
    } catch (e) { /* private mode: start at the beginning */ }
    function keep() { try { sessionStorage.setItem(KEY, JSON.stringify({ at: S.at, ht: S.ht, kg: S.kg, cm: S.cm, ret: S.ret, from: S.from })); } catch (e) { /* nothing to keep */ } }

    function qOf(at) { var t = C.topics[at.t]; return t && t.qs[at.q]; }

    /* ---------- the choices ---------- */
    function stepOf(role) { for (var i = 0; i < STEPS.length; i++) if (STEPS[i].role === role || STEPS[i].also === role) return STEPS[i]; return null; }
    function keyOf(role) {
      var v = S[role]; if (v == null) return null;
      if (role === 'size') return v.dims ? v.dims.join('x') : null;
      if (role === 'depth') return String(v.cm);
      if (role === 'firmness') return String(v);
      return v.i != null ? String(v.i) : null;
    }
    function bandOf(v) { var B = M.firmness.bands; for (var i = 0; i < B.length; i++) if (B[i].key === v) return B[i]; return null; }
    function sizeText(v) { return v ? (v.name ? v.name + ' / ' : '') + v.dims[0] + ' × ' + v.dims[1] + ' cm' : ''; }
    function valueText(role) {
      var v = S[role]; if (v == null) return '';
      if (role === 'size') return sizeText(v);
      if (role === 'depth') { var d = M.depths[v.cm]; return v.cm + ' cm' + (DP && d ? ' / ' + d.short : ''); }
      if (role === 'firmness') { var b = bandOf(v); return b ? (DP ? b.title + ' / ' + b.show : b.title) : String(v); }
      return v.name || '';
    }
    /* a step's line in Your Selection and the review: the confirmed value(s), or what is still open */
    function stepValue(s) {
      if (s.also) { var a = valueText(s.role), b = valueText(s.also); return a && b ? a + ' / ' + b : a ? a + ' / choose the finish' : b ? 'Choose the fabric / ' + b : ''; }
      return valueText(s.role);
    }
    function stepDone(s) { return keyOf(s.role) != null && (!s.also || keyOf(s.also) != null); }
    function missing() { return STEPS.filter(function (s) { return !stepDone(s); }); }
    function signature() { return missing().length ? '' : ROLES.map(function (r) { return r + '=' + keyOf(r); }).join('|'); }
    function choose(role, v, opts) {
      opts = opts || {};
      S[role] = v;
      try { H.after(); } catch (e) { /* the shop catches up on its next look */ }
      draw();
      var s = stepOf(role);
      toast(opts.toast || (s.title.replace(/^Choose /, '') + ': ' + valueText(role) + (missing().length ? '' : ' / Your selection is complete')));
      if (opts.stay) return;
      /* a choice on a step leads to the next open step (or the review when all are made); the order stays free */
      if (S.at.k === 'step' && stepDone(s) && stepOf(S.at.role) === s) {
        clearTimeout(choose.t);
        choose.t = setTimeout(function () { if (S.at.k === 'step' && stepOf(S.at.role) === s) go(nextAfter(s)); }, 750);
      }
    }
    function nextAfter(s) {
      var i = STEPS.indexOf(s), open = missing();
      for (var j = 1; j <= STEPS.length; j++) { var n = STEPS[(i + j) % STEPS.length]; if (open.indexOf(n) >= 0) return { k: 'step', role: n.role }; }
      return { k: 'review' };
    }

    /* the guide: the rules already in force (Revision 18). A suggestion is shown, never chosen.
       - 'dual': by weight, under 60 kg Light Mix, under 95 kg Safe Mix, then Power Mix; limits 30–250 kg
       - 'original': DDFirmnessCore of the approved start, by weight and height; limits 30–250 kg, 120–230 cm */
    function num(v) { var n = parseFloat(String(v).replace(',', '.')); return isFinite(n) && n > 0 ? n : null; }
    function suggestion() {
      var kg = num(S.kg), cm = num(S.cm), L = (window.DDFirmnessCore && DDFirmnessCore.limits) || { weight: [30, 250], height: [120, 230] };
      if (kg == null) return null;
      kg = Math.round(kg);
      if (kg < L.weight[0] || kg > L.weight[1]) return { outside: true };
      if (M.firmness.rule === 'dual') return { i: kg < 60 ? 0 : kg < 95 ? 1 : 2 };
      if (cm == null) return null;
      cm = Math.round(cm);
      if (cm < L.height[0] || cm > L.height[1] || !window.DDFirmnessCore) return { outside: true };
      var d = DDFirmnessCore.recommend(kg, cm).display, k = { 'SOFT': 0, 'MEDIUM': 1, 'FIRM': 2, 'EXTRA FIRM': 3 }[d];
      return k == null ? { outside: true } : { i: k, specialist: k === 3 };
    }

    /* ---------- the shop's price: its own texts, nothing calculated here ---------- */
    function shopNow() { var p = null; try { p = H.shop ? H.shop(S) : null; } catch (e) { p = null; } return p && p.cur && p.cur !== '…' ? p : null; }

    /* a choice's price on its card, as in Revision 18: the shop's own modifier of that option; while the shop shows an offer (an earlier
       price struck through), the same share is taken off, as the shop does on the total. Nothing else is calculated here. */
    function moneyNum(t) { var n = parseFloat(String(t || '').replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; }
    function factor() { var p = shopNow(); if (!p || !p.old) return null; var a = moneyNum(p.old), b = moneyNum(p.cur); return a > 0 && b > 0 && b < a ? b / a : null; }
    function curSym() { var p = shopNow(), m = p && String(p.cur).match(/^[^\d]*/); return m && m[0].trim() ? m[0].trim() : '£'; }
    function money(v) { var t = Math.abs(v).toFixed(2).split('.'); return curSym() + t[0].replace(/\B(?=(\d{3})+$)/g, ',') + '.' + t[1]; }
    function delta(mod) {
      if (mod == null) return '';
      if (!mod) return '<span class="dl0">Included</span>';
      var f = factor(); return '<span class="dl1">' + (mod > 0 ? '+ ' : '− ') + money(mod * (f || 1)) + (f ? ' <small>' + Math.round((1 - f) * 100) + '% off included</small>' : '') + '</span>';
    }

    /* ---------- navigation ---------- */
    var AWAY = /^(gal|big|study|film|fit|research)$/;
    function go(at, opts) {
      opts = opts || {};
      if (at.k === 'classic') { if (H.classic) H.classic(); return; }   /* the book's Classic View page is the shop page itself */
      /* the gallery, A Closer Look, the film and Is It for Me? remember where the customer came from (the real entry, not the book's sample) */
      if (opts.remember !== false && AWAY.test(at.k) && !AWAY.test(S.at.k)) S.ret = S.at;
      if (at.k === 'home' && at.ht != null) S.ht = at.ht;
      /* Revision 19.9 (owner, 19 Dec), Botanic Dual Plush: one press on Watch the Full Film opens the film already playing from YouTube (the press itself is the touch that lets it play with sound) */
      if (DP && at.k === 'film' && at.play == null) at = { k: 'film', play: 1 };
      S.at = at; keep(); draw();
      if (opts.focus !== false) { var h = $('#mn h1, #ov h1'); if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { /* older browser */ } } }
    }
    function back() { var r = S.ret; S.ret = null; go(r || { k: 'home' }, { remember: false }); }
    function firstOpenStep() { var m = missing(); return m.length ? { k: 'step', role: m[0].role } : { k: 'review' }; }

    /* ---------- drawing helpers ---------- */
    function btn(cls, attrs, html) { return '<button type="button" class="' + cls + '" ' + attrs + '>' + html + '</button>'; }
    function a(at) { return "data-go='" + esc(JSON.stringify(at)) + "'"; }
    function u(n) { return 'calc(var(--u)*' + n + ')'; }
    function link(b, cls, extra) { return b && b.to ? btn(cls, a(b.to), esc(b.text) + (extra || '')) : ''; }

    function header() {
      var k = S.at.k, nav = [['Overview', { k: 'home' }, k === 'home'], ['Gallery', { k: 'gal', i: -1 }, k === 'gal' || k === 'big'], ['All Topics', { k: 'all', p: 0 }, k === 'all' || k === 'q' || k === 'study' || k === 'fit' || k === 'research'],
        ['Select & Buy', firstOpenStep(), k === 'step' || k === 'review']];
      /* Revision 19.8 (owner, 17 Dec): the Home icon leads to the start, so it stands on every screen but the start itself */
      var hi = k !== 'home';   /* the name is the way back: a house, the name and "Back to Overview" */
      return btn('sig' + (hi ? ' ovb' : ''), a({ k: 'home' }) + ' aria-label="' + esc(M.name.join(' ')) + ': back to the Overview"', (hi ? '<span class="hi">' + IC.hm + '</span><span class="ht">' : '') + '<span class="n1">' + esc(M.name[0]) + ' <em>' + esc(M.name[1]) + '</em></span><span class="n2">' + (hi ? 'Back to Overview' : esc(M.sub)) + '</span>' + (hi ? '</span>' : '')) +
        '<nav class="nav" aria-label="Experience">' + nav.map(function (n) { return btn('nv' + (n[2] ? ' on' : ''), a(n[1]) + (n[2] ? ' aria-current="page"' : ''), esc(n[0])); }).join('') + '</nav>' +
        '<div class="vw" role="group" aria-label="View">' + btn('vt on', 'aria-pressed="true"', 'Interactive View') + btn('vt', 'data-classic aria-pressed="false"', 'Classic View') + '</div>';
    }

    /* a figure of the book: its picture (rendered without its words) with the words as live text, its markers and links */
    function figure(f, alt, cls, opts) {
      if (!f) return '';
      opts = opts || {};
      var clip = f.clip ? C.clips[f.clip] : null;
      if (clip) return filmBox(f.clip, cls, 'width:' + u(f.w) + ';height:' + u(f.h));   /* Revision 19.3: the film is the figure, playing in its place */
      var gi = opts.nogal ? -1 : galleryOf(f.src);   /* Revision 19.6: a picture that is also a gallery photo opens the gallery at it */
      var h = '<div class="fig ' + (cls || '') + '"' + (gi >= 0 ? ' data-gi="' + gi + '"' : '') + ' style="width:' + u(f.w) + ';height:' + u(f.h) + '">';
      h += '<img src="' + f.src + '" alt="' + esc(alt || '') + '" draggable="false"' + (opts.lazy ? ' loading="lazy"' : '') + '>';
      (f.labels || []).forEach(function (l, i) {
        var mk = /^0\d$/.test(plain(l.text));
        if (mk) h += btn('mk', 'data-mk="' + plain(l.text) + '" aria-label="Point ' + plain(l.text) + '" style="left:' + u(l.x - 13) + ';top:' + u(l.y - 8) + '"', esc(plain(l.text)));
        else h += '<span class="lb' + (l.light ? ' w' : '') + '"' + (/^0\d\s/.test(plain(l.text)) ? ' data-lg="' + plain(l.text).slice(0, 2) + '"' : '') + ' style="left:' + u(l.x) + ';top:' + u(l.y) + ';font-size:' + u(l.size) + '">' + rich(l.text) + '</span>';
      });
      (f.links || []).forEach(function (l) { if (l.to) h += '<button type="button" class="hot" ' + a(l.to) + ' aria-label="Open" style="left:' + u(l.x) + ';top:' + u(l.y) + ';width:' + u(l.w) + ';height:' + u(l.h) + '"></button>'; });
      if (gi >= 0 && !(f.links || []).length) h += btn('gz', a({ k: 'gal', i: gi }) + ' aria-label="Open this picture in the Gallery"', IC.cam + 'Gallery');
      return h + '</div>';
    }
    function galleryOf(src) { for (var i = 0; i < C.gallery.length; i++) { if (C.gallery[i].img === src || C.gallery[i].thumb === src) return i; } return -1; }
    /* Revision 19.3 (owner): a topic's film is shown, playing, where its picture was: no Play Clip button, no loading. The box holds the film's first frame
       (a poster of a few KB) until the player, warmed in the background, is in it; one transparent control over it pauses and resumes (and plays it
       where the browser holds back an autoplay), so the film can always be stopped */
    function filmBox(id, cls, st) {
      var c = C.clips[id];
      return '<div class="fig clip ' + (cls || '') + (c.fit === 'contain' ? ' ct' : '') + '" data-clip="' + esc(id) + '" style="' + st + '"><img class="fp" src="' + c.poster + '" alt="" draggable="false">' +
        '<span class="fcap">' + esc(c.cap) + '</span>' + btn('cpl', 'data-cliptoggle aria-label="Pause or play the short film: ' + esc(c.cap) + '"', '<i>' + IC.pl + '</i>') + '</div>';
    }

    /* ---------- the preview film (V1 / V0): one active player, muted, in place, while it is visible ---------- */
    var PV = { state: 'idle', user: false };   /* idle | playing | paused | ended | error | poster */
    var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var SAVE = !!(navigator.connection && navigator.connection.saveData);
    function preview(box) {   /* box: the place in frame units; the same player for the Overview and Discover */
      var st = PV.state === 'idle' && (REDUCED || SAVE) ? 'poster' : PV.state;
      var lab = st === 'playing' ? 'Pause Preview' : st === 'paused' ? 'Resume Preview' : st === 'ended' ? 'Replay Preview' : st === 'error' ? 'Try Again' : 'Play Preview';
      return '<div class="pv" style="width:' + u(box.w) + ';height:' + u(box.h) + '"><video id="pvv" muted playsinline' + (DP ? ' loop' : '') + ' preload="' + (REDUCED || SAVE ? 'none' : 'auto') + '"' + (REDUCED || SAVE || st === 'error' ? '' : ' src="' + C.film.preview + '"') + ' poster="' + C.film.poster + '" aria-label="' + esc(M.name.join(' ')) + ': a short preview without sound"></video>' +
        (st === 'error' ? '<p class="pve">The preview could not load. The picture and the text stay here.</p>' : '') + '</div>' +
        '<div class="pvb" style="width:' + u(box.w) + '">' + btn('pvc', 'data-pv aria-pressed="' + (st === 'playing') + '"', esc(lab)) + '<span>' + pad(C.film.secs) + ' sec <i>/</i> Sound Off</span></div>';
    }
    var IO = null;
    function wirePreview() {
      var v = $('#pvv'); if (!v) { if (IO) { IO.disconnect(); IO = null; } return; }
      v.addEventListener('playing', function () { setPV('playing'); });
      v.addEventListener('pause', function () { if (!v.ended && v.isConnected && PV.state === 'playing') setPV('paused'); });   /* a player taken off the screen by a move keeps its state */
      v.addEventListener('ended', function () { setPV('ended'); });
      if (DP) v.loop = true;   /* Revision 19.7 (owner, 17 Dec): on Dual Plush the preview film plays on in a loop, not once */
      v.addEventListener('error', function () { setPV('error'); }, true);
      if (PV.state === 'playing' || (PV.state === 'paused' && PV.t)) { v.src = C.film.preview; try { v.currentTime = PV.t || 0; } catch (e) { /* from the start */ } if (PV.state === 'playing') safePlay(v); }
      if (IO) IO.disconnect();
      if (!window.IntersectionObserver) return;
      IO = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.intersectionRatio > 0.5) {
            /* muted start in place, when visible; never after the customer paused it, never with reduced motion or data saving */
            /* back in view after the page paused it (not the customer): it carries on from where it stopped */
            if (((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto)) && !REDUCED && !SAVE) uiReady(function () {
              if (!v.isConnected || !((PV.state === 'idle' && !PV.user) || (PV.state === 'paused' && PV.auto))) return;
              if (!v.getAttribute('src')) v.src = C.film.preview; PV.auto = false; safePlay(v);
            });
          } else if (PV.state === 'playing') { try { v.pause(); } catch (er) { /* stopped */ } setPV('paused'); PV.auto = true; }
        });
      }, { threshold: [0, 0.5, 1] });
      IO.observe(v);
    }
    /* Revision 19: the pictures of the first screen come first; the preview film starts after them (at most 2.5 s later) */
    function uiReady(cb) {
      var imgs = $$('#mn img, #rt img').filter(function (i) { return !i.complete; }), n = imgs.length, done = false;
      function go() { if (!done) { done = true; cb(); } }
      if (!n) return go();
      imgs.forEach(function (i) { var f = function () { if (--n <= 0) go(); }; i.addEventListener('load', f, { once: true }); i.addEventListener('error', f, { once: true }); });
      setTimeout(go, 500);   /* Revision 19.3: the preview film is not held back for long: it is on screen almost at once */
    }
    function safePlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function () { if (PV.state !== 'playing' && PV.state !== 'error' && !v.error) setPV('poster'); });   /* the browser held back the start: the poster and Play Preview (a film that could not load keeps Try Again) */
    }
    function setPV(s) {
      PV.state = s; var v = $('#pvv'); if (v) PV.t = v.currentTime || 0;
      var b = $('[data-pv]'); if (!b) return;
      b.textContent = s === 'playing' ? 'Pause Preview' : s === 'paused' ? 'Resume Preview' : s === 'ended' ? 'Replay Preview' : s === 'error' ? 'Try Again' : 'Play Preview';
      b.setAttribute('aria-pressed', String(s === 'playing'));
      var box = b.closest('.pvw'); if (box) box.classList.toggle('err', s === 'error');
      var pvb = v && v.parentNode, msg = pvb && pvb.querySelector('.pve');   /* the note under a film that could not load, in place */
      if (s === 'error' && pvb && !msg) { msg = document.createElement('p'); msg.className = 'pve'; msg.textContent = 'The preview could not load. The picture and the text stay here.'; pvb.appendChild(msg); }
      if (s !== 'error' && msg) msg.remove();
    }
    function pvButton() {
      var v = $('#pvv'); if (!v) return;
      PV.user = true; PV.auto = false;
      if (PV.state === 'playing') { v.pause(); setPV('paused'); return; }
      if (PV.state === 'ended') { try { v.currentTime = 0; } catch (e) { /* reload */ } }
      if (PV.state === 'error') { v.removeAttribute('src'); v.load(); }
      if (!v.getAttribute('src')) v.src = C.film.preview;
      safePlay(v);
    }
    /* ---------- the topic films (Revision 19.3): muted, looping, in place, from the first moment ---------- */
    var CV = {}, FIO = null, WARM = false;
    function filmPlayer(id) {   /* one warm player per film, kept for the whole visit: a screen that shows it again gets it already loaded */
      var c = C.clips[id], v = CV[id];
      if (v && v.error) { delete CV[id]; v = null; }   /* a player that failed is not kept: the next screen asks the network again */
      if (v && v.isConnected) v = null;   /* already on this screen (the same film twice): a second player, not kept */
      if (!v) {
        v = document.createElement('video'); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('loop', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-label', c.alt);
        v.preload = REDUCED || SAVE ? 'none' : 'auto'; v.poster = c.poster; v.src = c.file;
        if (c.t0) v.addEventListener('loadedmetadata', function () { try { if (!v.__go && v.currentTime < c.t0) v.currentTime = c.t0; } catch (e) { /* from the start */ } }, { once: true });
        v.addEventListener('playing', function () { v.__go = true; if (v.__fig) v.__fig.classList.remove('hold', 'err'); });
        v.addEventListener('error', function () { if (v.__fig) v.__fig.classList.add('hold', 'err'); }, true);
        if (!CV[id]) CV[id] = v;
      }
      return v;
    }
    function filmPlay(v) {
      v.muted = true;
      var p; try { p = v.play(); } catch (e) { p = null; }
      if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'AbortError' && v.__fig) v.__fig.classList.add('hold'); });   /* the browser held the start back: the play sign, one touch */
    }
    function mountFilms() {
      var figs = $$('.fig.clip[data-clip]');
      if (FIO) { FIO.disconnect(); FIO = null; }
      figs.forEach(function (fig) {
        var id = fig.getAttribute('data-clip'); if (!C.clips[id] || fig.querySelector('video')) return;
        var v = filmPlayer(id); v.__fig = fig; v.__user = false; fig.insertBefore(v, fig.querySelector('.fcap'));
        if (REDUCED || SAVE) { fig.classList.add('hold'); return; }   /* reduced motion or data saving: the first frame, and one touch to play */
        fig.classList.remove('hold', 'err'); filmPlay(v);
      });
      if (!figs.length || !window.IntersectionObserver) return;
      FIO = new IntersectionObserver(function (es) {   /* a film out of sight rests (battery); back in sight it carries on, unless the customer stopped it */
        es.forEach(function (e) {
          var v = e.target.querySelector('video'); if (!v) return;
          if (e.isIntersecting) { if (!v.__user && !REDUCED && !SAVE && v.paused) filmPlay(v); } else if (!v.paused) { try { v.pause(); } catch (er) { /* stopped */ } }
        });
      }, { threshold: [0, 0.25] });
      figs.forEach(function (fig) { FIO.observe(fig); });
    }
    function toggleFilm(fig) {
      var v = fig && fig.querySelector('video'); if (!v) return;
      if (v.paused || v.error) { v.__user = false; fig.classList.remove('hold', 'err'); if (v.error) v.load(); filmPlay(v); }
      else { v.__user = true; try { v.pause(); } catch (e) { /* stopped */ } fig.classList.add('hold'); }
    }
    /* warm-up: after the first screen is on, the posters and then each film are fetched in the background, one at a time, so a screen's film starts at once */
    function warmFilms() {
      if (WARM || REDUCED || SAVE) return; WARM = true;
      var net = navigator.connection && navigator.connection.effectiveType; if (net && /(^|-)2g$/.test(net)) return;
      var ids = Object.keys(C.clips).sort(function (x, y) { return C.clips[x].id < C.clips[y].id ? -1 : 1; });
      ids.forEach(function (id) { var im = new Image(); im.src = C.clips[id].poster; });
      var i = 0;
      function next() {
        if (i >= ids.length) return;
        var id = ids[i++], v = filmPlayer(id);
        var go = function () { setTimeout(next, 120); }, to = setTimeout(go, 6000);
        v.addEventListener('canplaythrough', function () { clearTimeout(to); go(); }, { once: true });
        v.addEventListener('error', function () { clearTimeout(to); go(); }, { once: true });
        try { v.load(); } catch (e) { go(); }
      }
      next();
    }

    /* ----- the right column: Your Selection, on every screen but All Topics and A Closer Look ----- */
    function right() {
      var onStep = S.at.k === 'step' ? stepOf(S.at.role) : null, n = STEPS.length - missing().length, light = S.at.k === 'q';
      var h = '<div class="ysh' + (light ? ' lt' : '') + '"><h2>Your Selection</h2>' + (light ? '' : '<p>' + (n ? n + ' of ' + STEPS.length + ' Chosen' : 'Start with Any Step') + '</p>') + '</div>';
      h += btn('yph' + (C.selCut ? ' cut' : ''), a({ k: 'gal', i: -1 }) + ' aria-label="View the gallery, ' + C.gallery.length + ' photos"', '<img src="' + C.selPhoto + '" alt="" draggable="false" fetchpriority="high">') +
        (light ? '' : btn('ygl', a({ k: 'gal', i: -1 }), 'View Gallery <i>/</i> ' + C.gallery.length + ' Photos'));
      h += '<ol class="ys">';
      STEPS.forEach(function (s, i) {
        var has = stepDone(s), val = stepValue(s), cur = onStep === s;
        h += '<li>' + btn('yr' + (cur ? ' cur' : '') + (has ? ' done' : ''), a({ k: 'step', role: s.role }) + (cur ? ' aria-current="step"' : ''),
          '<span class="nu">' + pad(i + 1) + '</span><span class="tx"><b>' + esc(s.title) + '</b>' + (light && !val ? '' : '<span>' + esc(val || s.hint) + '</span>') + '</span>' + (has ? '<em>Edit</em>' : IC.ch)) + '</li>';
      });
      h += '</ol><div class="yp" id="price">' + priceHtml(light) + '</div>';
      h += btn('yrv', a({ k: 'review' }), 'Review Selection') + bagHtml();
      return h;
    }
    function priceHtml(light) {
      var p = shopNow();
      if (!S.size) return (light ? '' : '<p class="p1">Your Price</p>') + '<p class="p2">Choose a size to see the price.</p>';
      var all = !missing().length;
      if (!p) return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p2">The shop is updating the price…</p>';
      return '<p class="p1">' + (all ? 'Your Price' : 'Price So Far') + '</p><p class="p0">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' +
        (p.old ? '<p class="pb">' + esc(p.save ? p.save.pct + '% off, applied by the shop' : p.badge || 'Offer applied by the shop') + '</p>' : '') +
        '<p class="p2">' + (all ? 'Incl. taxes. The bag shows the final price.' : 'Incl. taxes. Complete every step for your price.') + '</p>';
    }
    function bagHtml() {
      var m = missing(), sig = signature();
      if (m.length) return '<button type="button" class="bag" disabled aria-disabled="true" title="Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '">Add to Bag</button>';
      if (S.bagged && S.bagged === sig) return btn('bag ok', 'data-bag="checkout"', 'Go to Checkout');
      return btn('bag ok', 'data-bag="add"', 'Add to Bag');
    }

    /* Revision 19.11 (owner, 25 Dec), Botanic Dual Plush: a Look Inside button on the opening film, as on the other models; it opens the module that already exists (A Closer Look, How Is Dual Plush Built?) */
    function lookInside() {
      if (!DP) return '';
      var i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) return btn('pvl', a({ k: 'study', i: i }), 'Look Inside'); }
      return '';
    }
    /* ----- Overview: the first screen ----- */
    function home() {
      var O = C.home, t = O.tabs[S.ht] || O.tabs[0];
      var h = '<section class="ovm"><div class="ovt' + (plain(O.text).length > 160 ? ' tight' : '') + '" style="width:' + u(O.video.x - 26 - 56) + '"><p class="kk' + (O.kicker.length > 40 ? ' kl' : '') + '">' + esc(O.kicker) + '</p><h1 class="ott">' + O.title.map(function (l) {
        return '<span style="font-size:' + u(l.size) + ';font-weight:' + (l.bold ? 600 : 400) + '">' + esc(l.t) + '</span>'; }).join('') + '</h1>' +
        '<p class="otx' + (plain(O.text).length > 160 ? ' l1' : '') + '">' + rich(O.text) + '</p><div class="oac">' + btn('fb dk', 'data-film', IC.pl + 'Watch the Full Film') + btn('fb ed', a(O.deeper), 'Explore Deeper<span class="ec">' + IC.ch + '</span>') + '</div>' +
        btn('olk', a({ k: 'fit' }), esc(O.fitLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="pvw" style="left:' + u(O.video.x - 26) + ';top:' + u(O.video.y - 104) + '">' + preview(O.video) + lookInside() + '</div></section>';
      h += '<nav class="oband" aria-label="About ' + esc(M.name.join(' ')) + '">' + O.band.map(function (b, i) {
        return i === 0 ? btn('ob o0', a(b.to), '<img src="' + O.bandPhoto + '" alt="" draggable="false"><span><b>' + esc(b.text) + '</b><small>' + esc(b.sub) + ' ' + IC.ch + '</small></span>') : btn('ob', a(b.to), '<b>' + esc(b.text) + '</b>');
      }).join('') + '</nav>';
      h += '<section class="olow"><div class="otabs" role="tablist" aria-label="Comfort, Adaptation and Support">' + O.tabs.map(function (x, i) {
        var on = i === S.ht; return btn('otab' + (on ? ' on' : ''), 'role="tab" aria-selected="' + on + '" data-ht="' + i + '"', esc(x.name)); }).join('') + '</div>' +
        '<div class="omode">' + btn('om on', 'aria-pressed="true"', 'Quick Answer') + btn('om', a(t.depth), 'In Depth') + '</div>' +
        '<div class="olim">' + (t.clip && C.clips[t.clip] ? filmBox(t.clip, 'oim', '') : btn('oim', a(t.imgTo), '<img src="' + t.img.src + '" alt="' + esc(t.img.alt) + '" draggable="false" fetchpriority="high">')) + btn('olk2', a(t.imgTo), esc(t.imgLabel) + ' ' + IC.ch) + '</div>' +
        '<div class="ocard' + (plain(t.body).length > 300 ? ' l2' : plain(t.body).length > 210 ? ' l1' : '') + '" role="tabpanel" aria-live="polite"><h2>' + esc(t.title) + '</h2><p>' + rich(t.body) + '</p>' + btn('olk3', a(t.explore.to), esc(t.explore.text) + ' ' + IC.ch) + '</div></section>';
      return h;
    }

    /* ----- the reading: two rows of topics, the questions of the topic, Quick Answer / Deep Dive ----- */
    function band() {
      var cur = S.at.k === 'q' ? C.topics[S.at.t].bandAs : -1, X = C.bandExtra || [], cells = [];
      C.band.forEach(function (ti) {
        var t = C.topics[ti], on = ti === cur;
        cells.push(btn('tb' + (on ? ' on' : ''), a({ k: 'q', t: ti, q: 0, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), esc(t.title)));
        X.forEach(function (x) { if (x.after === ti) cells.push(btn('tb ex', a(x.to), esc(x.text))); });   /* a section that opens its own screen (Dual Plush Concept) */
      });
      cells.push(btn('tb gv', a({ k: 'gal', i: -1 }), 'View Gallery'));
      return '<nav class="band' + (cells.length > 12 ? ' b7' : '') + '" aria-label="Topics">' + cells.join('') + '</nav>';
    }
    /* Revision 19.10 (owner, 20 Dec), Botanic Dual Plush: a topic's picture or film (not wide: up to 1.55 to 1) is drawn as large as its place allows, with the text beside it instead of
       under it. scaleFig scales a figure whole (size, words, markers, hot spots) so nothing on it moves against the picture. */
    function scaleFig(f, bw, bh) {
      var k = Math.min(bw / f.w, bh / f.h, 1.7), r = function (n) { return Math.round(n * k * 10) / 10; }, o = {}, i;
      for (i in f) { if (Object.prototype.hasOwnProperty.call(f, i)) o[i] = f[i]; }
      o.w = r(f.w); o.h = r(f.h);
      if (f.labels) o.labels = f.labels.map(function (l) { var c = {}, j; for (j in l) { if (Object.prototype.hasOwnProperty.call(l, j)) c[j] = l[j]; } c.x = r(l.x); c.y = r(l.y); if (l.size != null) c.size = r(l.size); return c; });
      if (f.links) o.links = f.links.map(function (l) { var c = {}, j; for (j in l) { if (Object.prototype.hasOwnProperty.call(l, j)) c[j] = l[j]; } c.x = r(l.x); c.y = r(l.y); c.w = r(l.w); c.h = r(l.h); return c; });
      return o;
    }
    function reading() {
      var t = C.topics[S.at.t], q = qOf(S.at), dd = S.at.tab === 'dd', p = Math.min(S.at.p || 0, q.dd.length - 1);
      var h = band() + '<div class="lc"><h2 class="lh">' + esc(t.title) + '</h2>' + (S.at.t === 0 && !DP ? btn('lk cmo', a({ k: 'step', role: 'size' }), 'Custom Made to Order ' + IC.ch) : '') + '<ul class="ql' + (t.qs.length > 7 ? ' dn' : '') + '">';
      t.qs.forEach(function (x, i) { var on = i === S.at.q; h += '<li>' + btn('qb' + (on ? ' on' : ''), a({ k: 'q', t: S.at.t, q: i, tab: 'qa' }) + (on ? ' aria-current="true"' : ''), '<span>' + esc(x.label) + '</span>' + IC.ch) + '</li>'; });
      h += '</ul>' + btn('fb sm all', a({ k: 'all', p: C.topics[S.at.t].page || 0 }), 'All Topics') + '</div>';
      var fig = dd && q.dd[p].fig ? q.dd[p].fig : q.fig;
      var side = DP && !(q.lay && !dd) && fig && fig.w / fig.h <= 1.55;   /* Revision 19.10: the picture or film large on the left, the text beside it */
      if (side) fig = scaleFig(fig, 400, fig.preview ? 292 : 322);
      h += '<div class="cc' + (side ? ' sd' : '') + '"><div class="tabs" role="tablist" aria-label="Answer">' + btn('tab' + (!dd ? ' on' : ''), 'role="tab" aria-selected="' + !dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer') +
        btn('tab' + (dd ? ' on' : ''), 'role="tab" aria-selected="' + dd + '" ' + a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }) + (q.dd.length ? '' : ' disabled'), 'Deep Dive') + '</div>';
      h += '<h1 class="qt">' + esc(q.title) + '</h1>';
      h += '<div class="qf' + (q.lay && !dd ? ' lq' : '') + '">' + (q.lay && !dd ? layerCompact() : fig && fig.preview ? '<div class="pvw in">' + preview({ w: fig.w, h: fig.h }) + '</div>' : figure(fig, q.figAlt, 'qa')) + '</div>';
      h += '<div class="row' + (q.row.length === 1 ? ' one' : '') + '">' + q.row.map(function (b, i) {
        if (b.film) return btn('fb dk', 'data-film', IC.pl + esc(b.text));
        return b.to ? btn('fb' + (q.row.length === 1 ? ' wide' : ''), a(b.to), esc(b.text) + ' ' + IC.ch) : '';
      }).join('') + '</div>';
      if (!dd) {
        h += (side ? '<div class="sc">' : '') + '<p class="lead">' + rich(q.lead) + '</p>' + (side ? '</div>' : '');
        h += '<div class="ft">' + (q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: 0 }), 'Read the Full Answer ' + IC.ch) : '<span></span>') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') + '</div>';
      } else {
        var part = q.dd[p];
        h += (side ? '<div class="sc">' : '') + '<div class="part"><h2>' + esc(part.h) + '</h2><p class="pn">' + (p + 1) + ' / ' + q.dd.length + '</p></div><p class="body' + (/\n/.test(part.b) ? ' two' : '') + '">' + rich(part.b) + '</p>' + (side ? '</div>' : '');
        h += '<div class="ft">' + (p > 0 ? btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p - 1 }), 'Previous') : btn('fb', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Quick Answer')) +
          (p + 1 < q.dd.length ? btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'dd', p: p + 1 }), 'Next <i>/</i> ' + esc(q.dd[p + 1].h)) : btn('fb dk', a({ k: 'q', t: S.at.t, q: S.at.q, tab: 'qa' }), 'Back to ' + esc(q.label))) + '</div>';
      }
      return h + '</div>';
    }

    /* ----- All Topics: two pages, as the book's index ----- */
    function allTopics() {
      var p = S.at.p || 0, P = C.index[p];
      var h = '<div class="ah"><h1>All Topics <i>/</i> ' + (p + 1) + ' of ' + C.index.length + '</h1>' + btn('fb', a({ k: 'study', i: 0 }), 'A Closer Look') + btn('fb', a({ k: 'fit' }), 'Is It for Me?') +
        btn('fb', a({ k: 'all', p: (p + 1) % C.index.length }), p ? 'Previous Topics' : 'More Topics') + '</div><div class="cols">';
      P.forEach(function (row) {
        h += '<div class="arow">';
        row.forEach(function (ti) {
          var t = C.topics[ti];
          h += '<section class="tg"><h2>' + esc(t.title) + '</h2><ol>' + t.qs.map(function (q, qi) { return '<li>' + btn('ab', a({ k: 'q', t: ti, q: qi, tab: 'qa' }), '<span>' + esc(q.label) + '</span>' + IC.ch) + '</li>'; }).join('') + '</ol></section>';
        });
        h += '</div>';
      });
      return h + '</div>';
    }

    /* ----- Gallery: the grid, one photo, the enlarged photo ----- */
    function backLabel() { return S.ret ? 'Back to My Topic' : 'Back to Overview'; }
    function gallery() {
      var i = S.at.i, G = C.gallery, h;
      if (i < 0) {
        h = '<div class="gh"><h1>Gallery</h1>' + btn('fb', 'data-back', esc(backLabel())) + '</div><ul class="gg' + (G.length > 12 ? ' dg' : '') + '">';
        G.forEach(function (g, k) { h += '<li>' + btn('gt', a({ k: 'gal', i: k }), '<span class="im"><img src="' + g.thumb + '" alt="" loading="lazy" draggable="false"></span><span class="cp">' + esc(g.caption) + '</span>') + '</li>'; });
        return h + '</ul>';
      }
      var g = G[i], P = (i + G.length - 1) % G.length, N = (i + 1) % G.length;
      /* Revision 19.6: a side arrow each side of the photo, a strip of all the photos under it (the one shown is marked) and a way back to the selection */
      h = '<div class="gh"><h1>' + esc(g.title) + '</h1>' + btn('fb', 'data-back', esc(backLabel())) + btn('fb', a({ k: 'gal', i: -1 }), 'All Photos') + '</div>';
      h += btn('gx pr', a({ k: 'gal', i: P }) + ' aria-label="Previous photo: ' + esc(G[P].title) + '"', IC.bk + '<span>Prev</span>');
      h += btn('gm', a({ k: 'big', i: i }) + ' aria-label="Enlarge Photo: ' + esc(g.title) + '"', '<img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false">');
      h += btn('gx nx', a({ k: 'gal', i: N }) + ' aria-label="Next photo: ' + esc(G[N].title) + '"', '<span>Next</span>' + IC.ch);
      h += '<ul class="gs" aria-label="All photos">' + G.map(function (x, k) {
        return '<li>' + btn('gsb' + (k === i ? ' on' : ''), a({ k: 'gal', i: k }) + ' aria-label="' + esc(x.title) + '"' + (k === i ? ' aria-current="true"' : ''), '<img src="' + x.thumb + '" alt="" loading="lazy" draggable="false">') + '</li>'; }).join('') + '</ul>';
      h += '<div class="gn"><p>' + (i + 1) + ' / ' + G.length + '</p>' + btn('fb', a({ k: 'big', i: i }), 'Enlarge Photo') +
        (g.about ? btn('fb', a(g.about), 'Read About It') : '') + btn('fb dk', a(firstOpenStep()), 'Continue Your Selection ' + IC.ch) + '</div>';
      return h;
    }
    function enlarged() {
      var g = C.gallery[S.at.i];
      return '<div class="bgh"><h1>' + esc(g.title) + '</h1>' + btn('fb', a({ k: 'gal', i: S.at.i }), 'All Photos') + btn('xc', 'data-close aria-label="Close the enlarged photo"', IC.x) + '</div>' +
        '<div class="bgi"><img src="' + g.img + '" alt="' + esc(g.alt) + '" draggable="false"></div>';
    }

    /* ----- A Closer Look 08, the exploded view (Revision 19.5): the picture has no words in it; the numbers, the two group names, the six layer bands and the
       five chips are live text. A number, a band and its point in the list light together (hover, focus, touch); the 888 x 642 card is laid out in frame units */
    function layerBoard(s) {
      var L = s.layers, f = s.fig, PX = 120, PY = 12, PW = 744, K = PW / f.w, PH = f.h * K;   /* the picture sits right of a 120-unit gutter that holds the bracket, the group names and the numbers */
      var h = '<div class="lyb" style="width:' + u(888) + ';height:' + u(642) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:' + u(PY) + ';width:' + u(PW) + ';height:' + u(PH) + '">';
      var seen = {};
      L.bands.forEach(function (b) {   /* every band of a selection is a button of that selection: a touch or a click on either lights both */
        var y0 = PY + b.y0 * K, y1 = PY + b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 10) + ';top:' + u(y0) + ';width:' + u(PW - 20) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.groups.forEach(function (g) {
        var y0 = PY + g.y0 * K + 4, y1 = PY + g.y1 * K - 4;
        h += '<div class="gb" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '"></div><p class="gl" style="top:' + u(y0) + ';height:' + u(y1 - y0) + '">' + esc(g.label) + '</p>';
      });
      L.bands.forEach(function (b) {
        var mid = PY + (b.y0 + b.y1) / 2 * K, first = !seen[b.num], it = nameOf(s, b.num); seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(88) + ';width:' + u(PX + 14 - 88) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(it.h) + '" style="left:' + u(58) + ';top:' + u(mid - 15) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(58) + ';top:' + u(mid - 15) + '">' + esc(b.num) + '</span>');   /* the same number again on the selection's second band: it lights with it */
      });
      h += '<ul class="chs" aria-label="' + esc(L.pill) + '" style="top:' + u(PY + PH + 14) + '">' + L.chips.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
      return h;
    }
    function nameOf(s, num) { for (var i = 0; i < s.items.length; i++) { if (s.items[i].num === num) return s.items[i]; } return { h: num }; }
    /* the same picture and the same four selections as a compact board, for Combined Comfort: the picture left with its numbers, the four buttons right */
    function layerCompact() {
      var s = null, i; for (i = 0; i < C.studies.length; i++) { if (C.studies[i].layers) s = C.studies[i]; }
      if (!s) return '';
      var L = s.layers, f = s.fig, PH = 233, K = PH / f.h, PW = f.w * K, PX = 40, seen = {};
      var h = '<div class="lyb lyc" style="width:' + u(700) + ';height:' + u(233) + '"><img class="lyp" src="' + f.src + '" alt="' + esc(s.alt) + '" draggable="false" style="left:' + u(PX) + ';top:0;width:' + u(PW) + ';height:' + u(PH) + '">';
      L.bands.forEach(function (b) {
        var y0 = b.y0 * K, y1 = b.y1 * K;
        h += '<button type="button" class="bd" data-mk="' + b.num + '" tabindex="-1" aria-hidden="true" style="left:' + u(PX + 4) + ';top:' + u(y0) + ';width:' + u(PW - 8) + ';height:' + u(y1 - y0) + '"></button>';
      });
      L.bands.forEach(function (b) {
        var mid = (b.y0 + b.y1) / 2 * K, first = !seen[b.num]; seen[b.num] = 1;
        h += '<i class="ld" style="top:' + u(mid) + ';left:' + u(26) + ';width:' + u(PX + 8 - 26) + '"></i>' +
          (first ? btn('mk', 'data-mk="' + b.num + '" aria-label="' + esc(nameOf(s, b.num).h) + '" style="left:' + u(4) + ';top:' + u(mid - 10) + '"', esc(b.num))
            : '<span class="mk ek" data-mk="' + b.num + '" aria-hidden="true" style="left:' + u(4) + ';top:' + u(mid - 10) + '">' + esc(b.num) + '</span>');
      });
      h += '<ol class="lyl" style="left:' + u(PX + PW + 24) + ';width:' + u(700 - PX - PW - 24) + '">' + s.items.map(function (it) {
        return '<li>' + btn('lyi', 'data-mk="' + it.num + '"', '<b>' + esc(it.num) + '</b><span>' + esc(it.h) + '</span>') + '</li>'; }).join('') + '</ol></div>';
      return h;
    }

    /* ----- A Closer Look ----- */
    function study() {
      var s = C.studies[S.at.i], n = C.studies.length;
      var L = s.layers;
      var h = '<div class="sh' + (s.sub ? ' hs' : '') + '"><p class="kk">' + esc(s.kicker) + '</p><h1>' + esc(s.title) + '</h1>' + (s.sub ? '<p class="sb">' + rich(s.sub) + '</p>' : '') + btn('fb', 'data-back', esc(backLabel())) + '</div>';
      h += '<div class="sfig' + (L ? ' lay' : '') + '">' + (L ? layerBoard(s) : figure(s.fig, s.alt, 'sf', { nogal: true })) + '</div><div class="sic"><ol class="si' + (L ? ' six' : '') + '">' + s.items.map(function (it) {
        return '<li data-it="' + esc(it.num) + '"><p class="no">' + esc(it.num) + '</p><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></li>'; }).join('') + '</ol>';
      if (s.cta) h += (s.cta.film ? btn('fb dk cta', 'data-film', IC.pl + esc(s.cta.text)) : btn('fb dk cta', a(s.cta.to), esc(s.cta.text) + ' ' + IC.ch));
      h += '</div><div class="sn">' + btn('lk', a({ k: 'gal', i: -1 }), 'View Gallery ' + IC.ch) + '<nav aria-label="A Closer Look">' + C.studies.map(function (x, k) {
        var on = k === S.at.i; return btn('sno' + (on ? ' on' : ''), a({ k: 'study', i: k }) + ' aria-label="' + esc(x.title) + '"' + (on ? ' aria-current="true"' : ''), pad(k + 1)); }).join('') + '</nav>' +
        btn('lk', a(firstOpenStep()), 'Your Selection ' + IC.ch) + '</div>';
      return h;
    }

    /* ----- Is It for Me? ----- */
    function fitScreen() {
      var F = C.fit;
      var h = '<p class="kk2">' + esc(F.kicker) + '</p><h1 class="ft1">' + esc(F.title) + '</h1>' + figure(F.img, F.alt, 'fitf');
      h += '<div class="fi">' + F.items.map(function (it, i) { return '<section class="' + (i === F.items.length - 1 ? 'alt' : '') + '"><h2>' + esc(it.h) + '</h2><p>' + rich(it.b) + '</p></section>'; }).join('') + '</div>';
      h += '<div class="ft">' + btn('fb', 'data-back', esc(S.ret ? 'Back to My Topic' : 'Back to Overview')) + link(F.how, 'fb') + link(F.choose, 'fb dk') + '</div>';
      return h;
    }

    /* ----- Research & Sources: the book's evidence page; each source opens on its own site, the limit of the claim stays in view ----- */
    function research() {
      var E = C.research, h = '<div class="rsh"><p class="kk2">Research &amp; Sources</p><h1>' + esc(E.title) + '</h1></div><ol class="rsl">';
      E.items.forEach(function (it) {
        h += '<li><div><h2>' + esc(it.h) + '</h2><p>' + rich(it.text) + '</p></div><a class="fb rsa" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer" aria-label="Read Source: ' + esc(it.h) + ' (opens a new tab)">Read Source ' + IC.ch + '</a></li>';
      });
      h += '</ol><p class="rsn">' + rich(E.note) + '</p><div class="ft">';
      E.buttons.forEach(function (b, i) {
        var mine = i === 0 && S.ret && S.ret.k === 'q' && b.to.k === 'q' && S.ret.t === b.to.t && S.ret.q === b.to.q;   /* back to the very part the customer came from */
        h += mine ? btn('fb', 'data-back', esc(b.text)) : link(b, 'fb' + (i ? ' dk' : ''));
      });
      return h + '</div>';
    }

    /* ----- the full film: the model's own film, loaded only when asked for; Close Film returns to the place ----- */
    function film() {
      var where = S.ret && S.ret.k === 'q' ? C.topics[S.ret.t].title : S.ret && S.ret.k === 'study' ? 'A Closer Look' : 'Overview';
      var on = !!S.at.play;
      var h = '<div class="fmh"><h1>' + esc(M.name.join(' ')) + ' <i>/</i> ' + esc(where) + '</h1>' + btn('fb', 'data-back', 'Close Film') + '</div>';
      h += '<div class="fmp">' + (on ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(M.film.youtube) + '?autoplay=1&rel=0&playsinline=1&cc_load_policy=1" title="' + esc(M.name.join(' ')) + ': the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' :
        btn('fmpo', 'data-filmplay aria-label="Play the full film"', '<img src="' + C.film.poster + '" alt="" draggable="false"><span>' + IC.pl + 'Play the Full Film</span>')) + '</div>';
      h += '<div class="fmf"><p>Watch the Full Film <small>The film opens from YouTube with sound and captions.</small></p>' + btn('fb', 'data-back', 'Read the Answer') + '</div>';
      return h;
    }

    /* ----- Select & Buy: one step at a time, in any order; the shop's own options ----- */
    function stepScreen() {
      var s = stepOf(S.at.role), i = STEPS.indexOf(s), P = C.stepPages[s.kind] || {}, h = '';
      h += '<div class="sth"><h1>' + esc(s.title) + '</h1><p>Custom Made to Order <i>/</i> Step ' + (i + 1) + ' of ' + STEPS.length + '</p></div><div class="sbody k-' + s.kind + '">';
      if (s.kind === 'size') {
        h += '<h2 class="s2 szh">Width × Length in cm<span>Custom Made to Order' + (D.sizes.length ? ' <i>/</i> ' + D.sizes.length + ' Sizes' : '') + '</span></h2>' +
          how('<b>Tap a size to select it.</b> Your size is ticked, added to Your Selection, and the shop\'s price appears.') + '<div class="sz">';
        D.sizes.forEach(function (z) { var on = S.size && S.size.dims.join('x') === z.dims.join('x');
          h += btn('zt' + (on ? ' on' : ''), 'data-pick="size" data-v="' + z.dims.join('x') + '" aria-pressed="' + on + '"', '<i class="rd">' + (on ? IC.ok : '') + '</i><span>' + esc(z.name || 'Size') + '</span><b>' + z.dims[0] + ' × ' + z.dims[1] + '</b>'); });
        h += '<a class="zt cu" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener"><i class="rd"></i><span>Contact Us</span><b>More Sizes</b></a></div>';
        if (!D.sizes.length) h += '<p class="note">The sizes appear as soon as the shop has loaded its options.</p>';
      } else if (s.kind === 'depth') {
        h += '<div class="dl">' + (P.fig ? figure(P.fig, P.alt, 'dfig') : '') + '<div class="dr">' + how('<b>Tap a depth to select it.</b>');
        D.depths.forEach(function (d, n) { var on = S.depth && S.depth.cm === d.cm, w = M.depths[d.cm] || {};
          h += btn('lv ld' + (on ? ' on' : ''), 'data-pick="depth" data-v="' + d.cm + '" aria-pressed="' + on + '"', '<span class="lvg">' + lvDots(n) + lvBar(n, D.depths.length) + '</span><span class="lvx"><b>' + d.cm + ' cm</b><span class="rg">' + esc(w.line || '') + '</span></span><span class="lvr"><em class="pr">' + delta(d.mod) + '</em>' + (on ? IC.ok : '') + '</span>'); });
        h += (P.syn ? btn('lk', a(P.syn.to), esc(P.syn.text) + ' ' + IC.ch) : '') + '</div></div>';
        h += '<div class="dn"><h2>' + esc(P.head || '') + '</h2>' + (P.compare ? btn('fb', a(P.compare.to), esc(P.compare.text)) : '') + '<p>' + rich(P.text || '') + '</p></div>';
      } else if (s.kind === 'mix' || s.kind === 'firmness') {
        var sg = suggestion(), B = M.firmness.bands, mix = s.kind === 'mix';
        h += '<h2 class="s2">' + (mix ? 'Find Your Mix' : 'Find Your Firmness') + '</h2><div class="inp"><label><span>Body Weight (kg)</span><input type="number" inputmode="decimal" min="30" max="250" id="kg" value="' + esc(S.kg) + '"></label>' +
          (mix ? '' : '<label><span>Height (cm)</span><input type="number" inputmode="decimal" min="120" max="230" id="cm" value="' + esc(S.cm) + '"></label>') + '<p class="sgl" aria-live="polite">' + sugLine(sg) + '</p></div>';
        h += '<h3 class="s3">' + (mix ? 'Latex Mattress First <i>/</i> Latex Topper Second' : 'Compare Firmness Options') + '</h3>' +
          how('<b>Tap a ' + (mix ? 'mix' : 'firmness') + ' to select it.</b> Or type your details above: the recommended one is selected for you, and you can still choose any other.') + '<div class="fc n' + B.length + '">';
        B.forEach(function (b, k) {
          var on = S.firmness === b.key, rec = sg && !sg.outside && sg.i === k, spec = !mix && b.key === 'Extra Firm' && D18.specialist;
          var body = lvDots(k) + '<b>' + esc(b.title) + '</b>' + (mix ? '<span class="sh2">' + esc(b.show) + '</span>' : '') + lvBar(k, B.length) + '<span class="rg">' + esc(b.label) + '</span>';
          if (spec) { h += '<a class="lv lf spec' + (rec ? ' sug' : '') + '" href="' + esc(D18.specialist.url) + '" target="_blank" rel="noopener">' + body + '<span class="sp">' + esc(D18.specialist.label) + '</span><em class="tag">' + (rec ? 'Recommended for You' : 'Specialist') + '</em></a>'; return; }
          var md = mix ? D.firmMod[b.key] : null;
          h += btn('lv lf' + (on ? ' on' : '') + (rec ? ' sug' : ''), 'data-pick="firmness" data-v="' + esc(b.key) + '" aria-pressed="' + on + '"', body +
            '<span class="pr">' + (mix ? delta(md) : '<span class="dl0">Included</span> <small>same price</small>') + '</span>' +
            (on ? '<em class="tag on">' + IC.ok + (rec ? ' Recommended for You' : sg && !sg.outside ? ' Your Own Choice' : ' Selected') + '</em>' : rec ? '<em class="tag">Recommended for You</em>' : ''));
        });
        h += '</div>';   /* Revision 19.1: the instruction line above the buttons says it; the paragraph that repeated it is gone */
        h += '<div class="gl2">' + (P.order ? btn('lk', a(P.order.to), esc(P.order.text) + ' ' + IC.ch) : '') + (sg && (sg.outside || sg.specialist) ? '<a class="lk" href="' + esc(M.contactUrl) + '" target="_blank" rel="noopener">Outside the Guide? Ask Us ' + IC.ch + '</a>' : '') + '</div>';
      } else if (s.kind === 'covers' || s.kind === 'cover') {
        h += '<h2 class="s2">Choose Your Fabric</h2>' + how('<b>Tap a fabric to select it.</b>' + (s.also ? ' Then choose the finish below.' : '')) + '<div class="cv">';
        D.covers.forEach(function (c) { if (!c) return; var on = S.cover && S.cover.i === c.i, f18 = (D18.covers || [])[c.i] || {};
          h += btn('cc fab' + (on ? ' on' : ''), 'data-pick="cover" data-v="' + c.i + '" aria-pressed="' + on + '"',
            '<i class="sw"' + (f18.img ? ' style="background-image:url(\'' + esc(f18.img) + '\')"' : '') + '></i><b>' + esc(c.name) + '</b><span>' + delta(c.mod) + '</span>' + (on ? IC.ok : IC.ch)); });
        h += '</div>';
        if (s.also) {
          h += '<h2 class="s2">Choose Your Finish</h2><div class="cv">';
          D.finishes.forEach(function (f) { if (!f) return; var on = S.finish && S.finish.i === f.i;
            var fg = FIN && FIN[f.i ? 'one' : 'sep'];
            h += btn('cc fin' + (fg ? ' fdr' : '') + (on ? ' on' : ''), 'data-pick="finish" data-v="' + f.i + '" aria-pressed="' + on + '"', (fg ? '<i class="fd"><em>' + (f.i ? 'One cover' : 'Two covers') + '</em><svg viewBox="' + fg.vb + '" role="img" aria-label="' + esc(f.name) + ' drawing">' + fg.body + '</svg></i>' : '') + '<b>' + esc(f.name) + '</b><span>' + esc(M.finishes[f.i].line) + (f.mod ? ' ' + delta(f.mod) : '') + '</span>' + (on ? IC.ok : IC.ch)); });
          h += '</div>';
        }
      }
      h += '</div>' + (P.links && P.links.length ? '<div class="slk">' + P.links.map(function (l) { return btn('fb sm', a(l.to), esc(l.text)); }).join('') + '</div>' : '');
      var nx = i + 1 < STEPS.length ? { k: 'step', role: STEPS[i + 1].role } : { k: 'review' };
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(nx), i + 1 < STEPS.length ? 'Next <i>/</i> ' + esc(STEPS[i + 1].title) : 'Review Selection') + '</div>';
      return h;
    }
    /* Revision 19.1: every choice step says plainly that its buttons are chosen by a tap (the owner, 15 Dec: "not just a table of sizes") */
    /* Revision 19.2: the level tiles of the owner's reference (light tile, dots, the name, a segmented bar, the range; dark with white words when chosen).
   The dots and the bar count the position among the options the shop offers: nothing is typed here. */
  function lvDots(i) { var h = '<i class="dots" aria-hidden="true">'; for (var k = 0; k <= i; k++) h += '<s></s>'; return h + '</i>'; }
  function lvBar(i, n) { var h = '<i class="lvb" aria-hidden="true">'; for (var k = 0; k < n; k++) h += '<s' + (k <= i ? ' class="f"' : '') + '></s>'; return h + '</i>'; }
  function how(t) { return '<p class="how">' + IC.tap + '<span>' + t + '</span></p>'; }
    function recName(i) { var b = M.firmness.bands[i]; return b.title + (b.show ? ' / ' + b.show : ''); }
    function sugLine(sg) {
      var mix = M.firmness.rule === 'dual';
      if (!sg) return mix ? 'Type your weight: the recommended mix is selected for you.' : 'Type your weight and height: the recommended firmness is selected for you.';
      if (sg.outside) return 'Your details are outside the guide. Choose by hand, or ask us for personal guidance.';
      var who = Math.round(num(S.kg)) + ' kg' + (mix ? '' : ' / ' + Math.round(num(S.cm)) + ' cm'), b = M.firmness.bands[sg.i], mine = S.firmness === b.key;
      if (sg.specialist) return '<b>Recommended by the Dunlop regulation for ' + who + ': Extra Firm.</b> Extra Firm is our specialist model; open it from its card, or choose another firmness outside the regulation.';
      return '<b>Recommended by the Dunlop regulation for ' + who + ': ' + esc(recName(sg.i)) + '.</b> ' + (mine ? 'It is selected for you. ' : !S.firmness ? 'It is being selected for you now. ' : 'You chose ' + esc(valueText('firmness')) + ', outside the regulation for your body. ') + 'You can choose any other ' + (mix ? 'mix' : 'firmness') + '.';
    }
    /* Revision 18 autoRec: 0.9 s after typing, the recommendation becomes the selection (never the Original's Extra Firm, the specialist
       model); the field keeps its focus and the screen stays on the step. The customer can choose any other card afterwards. */
    function autoRec(fid) {
      var sg = suggestion(); if (!sg || sg.outside || sg.specialist || S.at.k !== 'step' || stepOf(S.at.role).role !== 'firmness') return;
      var b = M.firmness.bands[sg.i]; if (!b || S.firmness === b.key) return;
      var f = $('#' + fid), at = f ? f.selectionStart : null;
      choose('firmness', b.key, { stay: true, toast: (M.firmness.rule === 'dual' ? 'Firmness Mix' : 'Firmness') + ': ' + recName(sg.i) + ', recommended by the Dunlop regulation. The shop\'s option is set.' });
      var g = $('#' + fid); if (g) { try { g.focus({ preventScroll: true }); if (at != null) g.setSelectionRange(at, at); } catch (e) { /* number inputs */ } }
    }
    function reviewScreen() {
      var m = missing(), first = m[0], p = shopNow();
      var h = '<div class="sth"><h1>Review Selection</h1><p>' + esc(M.name.join(' ')) + ' <i>/</i> Custom Made to Order</p></div><div class="rv">';
      STEPS.forEach(function (s) {
        var done = stepDone(s), v = stepValue(s);
        h += '<div class="rr' + (done ? ' done' : '') + (s === first ? ' need' : '') + '"><b>' + esc(s.title) + '</b><span>' + (done ? esc(v) : esc(v || (s.also ? 'Choose both fabric and finish' : 'Choose an option'))) + '</span>' +
          btn('fb sm', a({ k: 'step', role: s.role }), done ? 'Edit' : 'Choose') + '</div>';
      });
      h += '</div>';
      if (m.length) h += '<div class="rs"><h2>Complete Your Selection to See Your Price</h2><p>Still to choose: ' + esc(m.map(function (s) { return s.title.replace(/^Choose /, ''); }).join(', ')) + '.</p></div>';
      else h += '<div class="rs ok"><h2>Your Selection Is Complete</h2><p>Made to order for you, to exactly this specification. Check the details above before adding to your bag.</p>' + (p ? '<p class="rp">' + esc(p.cur) + (p.old ? ' <s>' + esc(p.old) + '</s>' : '') + '</p>' : '') + '</div>';
      h += '<div class="ft">' + btn('fb', a({ k: 'home' }), 'Overview') + btn('fb dk', a(m.length ? { k: 'step', role: m[0].role } : { k: 'step', role: STEPS[0].role }), m.length ? 'Back to Selection' : 'Edit Selection') + '</div>';
      return h;
    }

    /* ---------- the whole screen ---------- */
    function draw() {
      if (!D.sizes.length) readOptions();
      var k = S.at.k;
      if (k === 'q' && !qOf(S.at)) S.at = { k: 'q', t: 0, q: 0, tab: 'qa' };
      if ((k === 'gal' || k === 'big') && !C.gallery[S.at.i] && S.at.i !== -1) S.at = { k: 'gal', i: -1 };
      if (k === 'big' && S.at.i < 0) S.at = { k: 'gal', i: -1 };
      if (k === 'study' && !C.studies[S.at.i]) S.at = { k: 'study', i: 0 };
      if (k === 'step' && !stepOf(S.at.role)) S.at = { k: 'step', role: STEPS[0].role };
      k = S.at.k;
      if (k === 'research' && !C.research) S.at = { k: 'home' }, k = 'home';
      var full = k === 'all' || k === 'study' || k === 'research';
      W.className = 'v3 k-' + k + (full ? ' full' : '') + (M.palette.dsel ? ' dsel' : '') + (DP ? ' dp' : '');
      var pv0 = $('#pvv'); if (pv0 && pv0.getAttribute('src')) PV.t = pv0.currentTime || PV.t || 0;   /* where the preview was, before the screen changes */
      $('#hd').innerHTML = header();
      var html = k === 'home' ? home() : k === 'q' ? reading() : k === 'all' ? allTopics() : (k === 'gal' || k === 'big') ? gallery() : k === 'study' ? study() :
        k === 'fit' ? fitScreen() : k === 'research' ? research() : k === 'film' ? film() : k === 'step' ? stepScreen() : k === 'review' ? reviewScreen() : home();
      var mn = $('#mn'); mn.className = 'mn m-' + k; mn.innerHTML = html;
      var ov = $('#ov'); ov.hidden = k !== 'big'; ov.innerHTML = k === 'big' ? enlarged() : '';
      if (k === 'big') { ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Enlarged photo'); }
      $('#rt').innerHTML = full ? '' : right();
      $('#rt').hidden = full;
      wirePreview();
      mountFilms();
      fit();
    }
    function drawPrice() {   /* the shop's price changed (an offer arrived or ended): only what shows a price follows */
      var p = $('#price'); if (p) p.innerHTML = priceHtml(S.at.k === 'q');
      if (S.at.k === 'review') { var mn = $('#mn'); mn.innerHTML = reviewScreen(); }
    }
    function toast(m) { var t = $('#toast'); t.textContent = m; t.className = 'toast on'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600); }

    /* ---------- input ---------- */
    R.addEventListener('click', function (e) {
      var gp = e.target.closest && e.target.closest('.fig[data-gi]'); if (gp && !e.target.closest('button,a')) { go({ k: 'gal', i: +gp.getAttribute('data-gi') }); return; }   /* the picture itself, not a control on it */
      var el = e.target.closest ? e.target.closest('button,a') : null; if (!el || !R.contains(el)) return;
      var g = el.getAttribute('data-go');
      if (g) { e.preventDefault(); go(JSON.parse(g)); return; }
      if (el.hasAttribute('data-classic')) { if (H.classic) H.classic(); return; }
      if (el.hasAttribute('data-film')) { go({ k: 'film' }); return; }
      if (el.hasAttribute('data-filmplay')) { var pv = $('#pvv'); if (pv) pv.pause(); S.at.play = 1; draw(); return; }
      if (el.hasAttribute('data-pv')) { pvButton(); return; }
      if (el.hasAttribute('data-cliptoggle')) { toggleFilm(el.closest('.fig')); return; }
      if (el.hasAttribute('data-back')) { back(); return; }
      if (el.hasAttribute('data-close')) { go({ k: 'gal', i: S.at.i }, { remember: false }); return; }
      var ht = el.getAttribute('data-ht');
      if (ht != null) { S.ht = +ht; keep(); var mn = $('#mn'), lo = mn.querySelector('.olow'), tmp = document.createElement('div'); tmp.innerHTML = home(); lo.parentNode.replaceChild(tmp.querySelector('.olow'), lo); mountFilms(); var f3 = $('[data-ht="' + ht + '"]'); if (f3) f3.focus({ preventScroll: true }); return; }
      var mk = el.getAttribute('data-mk');
      if (mk) { markers(mk, true); return; }
      var pk = el.getAttribute('data-pick');
      if (pk) { var v = valueOf(pk, el.getAttribute('data-v')); if (v != null) { choose(pk, v); var f4 = $('[data-pick="' + pk + '"][data-v="' + el.getAttribute('data-v') + '"]'); if (f4) f4.focus({ preventScroll: true }); } return; }
      var bg = el.getAttribute('data-bag');
      if (bg === 'add') { var ok = false; try { ok = H.addToBag(signature()); } catch (er) { ok = false; } if (ok) S.bagged = signature(); toast(ok ? 'Adding to your bag…' : 'The shop is not ready yet. Please try again in a moment.'); return; }
      if (bg === 'checkout') { try { H.checkout(); } catch (er) { /* the shop's own cart link remains */ } return; }
    });
    /* A Closer Look: a marker lights its own words on the figure and its point beside it, on focus, hover or touch */
    function markers(n, on) {
      $$('[data-lg],[data-it],[data-mk]').forEach(function (x) { x.classList.remove('hi'); });
      if (!on) return;
      $$('[data-lg="' + n + '"],[data-it="' + n + '"],[data-mk="' + n + '"]').forEach(function (x) { x.classList.add('hi'); });
    }
    R.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('.six [data-it]'); if (t) markers(t.getAttribute('data-it'), true); });   /* a touch on a point lights its layer */
    R.addEventListener('focusin', function (e) { var m = e.target.getAttribute && e.target.getAttribute('data-mk'); if (m) markers(m, true); });
    R.addEventListener('mouseover', function (e) { var t = e.target.closest && e.target.closest('[data-mk],.six [data-it]'); if (t) markers(t.getAttribute('data-mk') || t.getAttribute('data-it'), true); });
    R.addEventListener('mouseout', function (e) { var t = e.target.closest && e.target.closest('.lyb [data-mk],.six [data-it]'); if (t && !(e.relatedTarget && t.contains && t.contains(e.relatedTarget))) markers('', false); });
    function valueOf(pk, val) {
      var i;
      if (pk === 'size') for (i = 0; i < D.sizes.length; i++) { if (D.sizes[i].dims.join('x') === val) return D.sizes[i]; }
      if (pk === 'depth') for (i = 0; i < D.depths.length; i++) { if (String(D.depths[i].cm) === val) return Object.assign({ i: i }, D.depths[i]); }
      if (pk === 'firmness') return bandOf(val) ? val : null;
      if (pk === 'cover') return D.covers[+val] || null;
      if (pk === 'finish') return D.finishes[+val] ? Object.assign({}, D.finishes[+val]) : null;
      return null;
    }
    R.addEventListener('input', function (e) {
      var t = e.target; if (!t || (t.id !== 'kg' && t.id !== 'cm')) return;
      S[t.id] = t.value; keep();
      clearTimeout(R.__t); R.__t = setTimeout(function () {   /* the recommendation and the cards follow; the field keeps the finger */
        var pos = t.selectionStart, id = t.id, mn = $('#mn'); mn.innerHTML = stepScreen();
        var n = $('#' + id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(pos, pos); } catch (er) { /* number inputs */ } }
      }, 350);
      clearTimeout(autoRec.t); autoRec.t = setTimeout(function () { autoRec(t.id); }, 900);
    });
    /* keys on the document, only while the television is shown and never while the customer types in a field */
    document.addEventListener('keydown', function (e) {
      var t = e.composedPath ? e.composedPath()[0] : e.target, D0 = document;
      if (t && !(R.contains(t) || t === R.host || t === D0.body || t === D0.documentElement)) return;
      if (!R.host || !R.host.isConnected || !R.host.getClientRects().length) return;
      if (t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
      if (e.key === 'Escape') {
        if (S.at.k === 'big') { e.preventDefault(); go({ k: 'gal', i: S.at.i }, { remember: false }); }
        else if (/^(gal|study|film|fit)$/.test(S.at.k)) { e.preventDefault(); back(); }
      }
      if ((S.at.k === 'gal' && S.at.i >= 0) && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); var n = C.gallery.length; go({ k: 'gal', i: (S.at.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n }, { remember: false }); }
    });

    /* ---------- the Classic View's own drawings and pickers: from the unchanged standard file, loaded only when it is opened (Revision 17/18) ---------- */
    var STD = null, STDL = false;
    function stdLoad() {
      if (STD || STDL || !window.__DDTVX_CONFIG.stdUrl) return; STDL = true;
      window.__ddtvStdReady = function (make) {
        try {
          var box = document.implementation.createHTMLDocument('').body;   // an inert document: nothing in it loads or plays
          make(box, { shop: H.shop, addToBag: function () { return false; }, checkout: H.checkout, classic: function () {}, after: function () {}, firstTime: function () { return false; }, attach: function (api) { STD = api; } });
        } catch (e) { if (window.console) console.warn('[ddtv3] standard drawings unavailable', e); }
        if (H.stdReady) H.stdReady();
      };
      var s = document.createElement('script'); s.async = true; s.src = window.__DDTVX_CONFIG.stdUrl; document.head.appendChild(s);
    }
    /* the standard file knows the Revision 18 objects: hand it the one with the same key */
    function std18(role) {
      var k = keyOf(role), i, L; if (k == null) return null;
      if (role === 'size') { L = D18.sizes || []; for (i = 0; i < L.length; i++) if (L[i].dims.join('x') === k) return L[i]; return S.size; }
      if (role === 'depth') { L = D18.depths || []; for (i = 0; i < L.length; i++) if (String(L[i].cm) === k) return Object.assign({ i: i }, L[i]); return null; }
      if (role === 'firmness') return S.firmness;
      if (role === 'cover') { L = D18.covers || []; return L[+k] ? Object.assign({ i: +k }, L[+k]) : null; }
      if (role === 'finish') { L = D18.finishes || []; return L[+k] ? Object.assign({ i: +k }, L[+k]) : null; }
      return null;
    }
    function stdSync() { if (!STD || !STD.S) return; ['size', 'depth', 'firmness', 'cover', 'finish'].forEach(function (r) { STD.S[r] = std18(r); }); }
    function art(k) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.art ? STD.art(k) : ''; }
    function pick(r, ui) { if (!STD) { stdLoad(); return ''; } stdSync(); return STD.pick ? STD.pick(r, ui) : ''; }

    /* ---------- start: test addresses ?ddat=<route json> ---------- */
    (function () {
      var m = location.search.match(/[?&]ddat=([^&]+)/);
      if (m) { try { S.at = JSON.parse(decodeURIComponent(m[1])); } catch (e) { /* keep */ } }
      if (/[?&]ddhome=1/.test(location.search)) S.at = { k: 'home' };
    })();
    draw();
    H.attach({ S: S, go: go, draw: draw, drawPrice: drawPrice, D: D, art: art, pick: pick });
    /* Revision 19.3: the preview film comes first; once it is loaded (or after 3.5 s) the topic films are fetched in the background, one by one */
    setTimeout(function () {
      var pv = $('#pvv');
      if (pv && pv.readyState < 4 && !pv.error && !REDUCED && !SAVE) { var t = setTimeout(warmFilms, 3500); pv.addEventListener('canplaythrough', function () { clearTimeout(t); setTimeout(warmFilms, 300); }, { once: true }); }
      else warmFilms();
    }, 600);
    var app = { S: S, draw: draw, go: go, C: C, PV: PV };
    window.__ddtvApp = app;   /* for the checks and for support: read the state, open a screen (no shop data is changed through it) */
    return app;
  };
})();
/* Botanic Dual Plush Experience: the host of the television (Revision 18 host, reused; see v3/build-v3.mjs for every change) on the Ecwid product page (inherited unchanged from Botanic, five native options).
 *
 * Ecwid is the executor. This file mounts the approved television (built from docs/tv-preview by tools/build-experience.mjs)
 * above Ecwid's own product block, in its own Shadow DOM, and binds it to the shop:
 *   - a choice on the television is set on Ecwid's own dropdown, exactly as a customer would (value + input + change);
 *   - a choice in Ecwid's dropdown appears on the television (OnProductSelectedOptionsChanged, change events, a slow poll);
 *   - the price texts (price, struck price, discount note) are read from what Ecwid shows; nothing is computed here;
 *   - Add to Bag on the television presses Ecwid's own Add to Bag, only when the customer presses it; Go to Checkout opens Ecwid's cart.
 * Nothing in the store is written, no text of the description is changed, Ecwid's own options and button never leave the page.
 * ?ddtv=off switches everything off. Only listed products start it. Phones get the phone layer, never this file's television.
 *
 * Exposes window.DDTVX (mount, unmount, state, version) for the tests and for support.
 */
(function (global, doc) {
  'use strict';
  if (/[?&]ddtv=off\b/.test((global.location && global.location.search) || '')) return;
  if (global.DDTVX) return;

  var CFG = global.__DDTVX_CONFIG || {};                         // set by the build (products, phone limit, assets base)
  var PRODUCTS = (global.__ddtvAllow || CFG.products || []).map(Number);
  var PHONE_MAX_SHORT_SIDE = CFG.phoneMaxShortSide || 600;
  var ROLE = { size: /^\s*size\b/i, depth: /depth|height/i, firmness: /firmness/i, cover: /^\s*covers?\b(?!\s*finish)/i, finish: /cover\s*finish/i };   // COVERS and COVER FINISH are two options
  var ROLES = ['size', 'depth', 'firmness', 'cover', 'finish'];
  var host = null, app = null, mo = null, poll = null, pending = null, bagAt = 0, lastPid = null, foldBtn = null, infoBox = null;

  function txt(n) { return n ? (n.textContent || '').replace(/\s+/g, ' ').trim() : ''; }
  var ro;   /* a ResizeObserver on the shop's column and the page width: a re-laid column or a scrollbar that comes and goes re-centres the television (declared, not assigned: mount can run before this line) */
  var ignited = false;   /* the start-up has played in this page load (in memory, so a fresh load plays it again) */
  var AP = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>';
  var AN = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  var AX = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var HIDE = { position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', 'clip-path': 'inset(50%)', opacity: '0', 'pointer-events': 'none', margin: '0', padding: '0', border: '0' };
  function isPhone() { var s = global.screen || {}; return Math.min(s.width || 9999, s.height || 9999) < PHONE_MAX_SHORT_SIDE; }
  function fire(node, type) { var ev; try { ev = new Event(type, { bubbles: true, cancelable: true }); } catch (e) { ev = doc.createEvent('Event'); ev.initEvent(type, true, true); } node.dispatchEvent(ev); }

  /* ---------- the shop's own product block (the visible copy: Ecwid can keep two on slow phones) ---------- */
  function shopRoot() {
    var c = doc.querySelectorAll('.product-details');
    for (var i = 0; i < c.length; i++) if (c[i].offsetParent || c[i].getClientRects().length) return c[i];
    return c[0] || null;
  }
  function selectFor(role) {
    var r = shopRoot(); if (!r) return null;
    var bs = r.querySelectorAll('.details-product-option');
    for (var i = 0; i < bs.length; i++) {
      var t = txt(bs[i].querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
      if (ROLE[role].test(t)) return bs[i].querySelector('select');
    }
    return null;
  }
  function chosenText(sel) {
    if (!sel || sel.selectedIndex < 0) return null;
    var o = sel.options[sel.selectedIndex], t = txt(o);
    if (!t || o.disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) return null;
    return t;
  }

  /* ---------- how a shop label maps onto the television's data (D) ---------- */
  function dimsOf(t) { var m = String(t || '').match(/(\d{2,3})\s*[x×]\s*(\d{2,3})/); return m ? [+m[1], +m[2]] : null; }
  function cmOf(t) { var m = String(t || '').match(/(\d{2})\s*cm/i); return m ? m[1] : null; }
  function firmOf(t) { t = String(t || ''); return /extra/i.test(t) ? 'Extra Firm + Firm' : /soft/i.test(t) ? 'Medium + Soft' : /firm/i.test(t) ? 'Firm + Medium' : null; }   // the three approved mixes, by the shop's own labels
  function coverOf(t) { t = String(t || ''); return /cashmere|silver/i.test(t) ? 3 : /aloe/i.test(t) ? 2 : /wool/i.test(t) ? 1 : /cotton/i.test(t) ? 0 : -1; }
  /* the same key for both sides, so a difference is a real difference */
  function shopKey(role, t) {
    if (t == null) return null;
    if (role === 'size') { var d = dimsOf(t); return d ? d.join('x') : null; }
    if (role === 'depth') return cmOf(t);
    if (role === 'firmness') return firmOf(t);
    if (role === 'finish') return /under\s+one|one\s+cover|shared/i.test(t) ? '1' : /separate/i.test(t) ? '0' : null;
    var c = coverOf(t); return c < 0 ? null : String(c);
  }
  function tvKey(role, S) {
    var v = S[role]; if (v == null) return null;
    if (role === 'size') return v.dims ? v.dims.join('x') : null;
    if (role === 'depth') return String(v.cm);
    if (role === 'firmness') return String(v);
    return v.i != null ? String(v.i) : null;
  }
  function tvValue(role, key, D) {
    var i;
    if (role === 'size') { for (i = 0; i < D.sizes.length; i++) if (D.sizes[i].dims.join('x') === key) return D.sizes[i]; return null; }
    if (role === 'depth') { for (i = 0; i < D.depths.length; i++) if (String(D.depths[i].cm) === key) return Object.assign({ i: i }, D.depths[i]); return null; }
    if (role === 'firmness') return key;
    if (role === 'finish') { var f = +key; return D.finishes[f] ? Object.assign({ i: f }, D.finishes[f]) : null; }
    var k = +key; return D.covers[k] ? Object.assign({ i: k }, D.covers[k]) : null;
  }

  /* ---------- the television's side of the binding (A = { S, draw, D } given by the television when it starts) ---------- */
  var A = null, busy = false;
  function readShop() { var o = {}; ROLES.forEach(function (r) { o[r] = shopKey(r, chosenText(selectFor(r))); }); return o; }

  /* the shop changed (or the price arrived): bring the television up to date, never the other way round in the same step */
  function pull() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S, changed = false;
    ROLES.forEach(function (r) {
      if (tvKey(r, S) === shop[r]) return;
      if (shop[r] == null) { S[r] = null; changed = true; return; }
      var v = tvValue(r, shop[r], A.D); if (v == null) return;
      S[r] = v; if (S.pick) S.pick[r] = null; if (S.edit) S.edit[r] = false; changed = true;
    });
    /* a change of the choices draws the whole screen; a change of the price alone draws only what shows a price (the screen does not blink
       while the shop's price arrives a moment after a choice) */
    var ps = priceSig(), priceChanged = ps !== pull.ps; if (priceChanged) pull.ps = ps;
    if (changed || priceChanged) { busy = true; try { if (!changed && A.drawPrice) A.drawPrice(); else A.draw(); } finally { busy = false; } }
  }

  /* the television changed: set the shop's own dropdowns, the way a customer would */
  function push() {
    if (!A || busy) return;
    var shop = readShop(), S = A.S;
    ROLES.forEach(function (r) {
      var want = tvKey(r, S);
      if (want == null || want === shop[r]) return;
      var sel = selectFor(r); if (!sel) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (shopKey(r, txt(sel.options[i])) === want && !sel.options[i].disabled) {
          sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change');
          return;
        }
      }
    });
  }

  /* ---------- price: Ecwid's own texts ---------- */

  /* the number inside one of Ecwid's price texts: £1 003 · £1,003.50 · 1.003,50 € */
  function ddNum(t) {
    var s = String(t || '').replace(/[\s\u00a0\u202f]/g, '').replace(/[^\d.,]/g, ''); if (!s) return NaN;
    var c = s.lastIndexOf(','), d = s.lastIndexOf('.'), k = Math.max(c, d); if (k < 0) return +s;
    var frac = s.length - k - 1;
    if ((c >= 0 && d >= 0) || frac <= 2) return +(s.slice(0, k).replace(/[.,]/g, '') + '.' + s.slice(k + 1));
    return +s.replace(/[.,]/g, '');
  }
  /* { amount: '£100', pct: 10 } when the shop shows an earlier, higher price; otherwise null */
  function ddSave(cur, old) {
    var a = ddNum(old), b = ddNum(cur); if (!(a > b) || !(b > 0)) return null;
    var diff = a - b, c = String(cur), pre = (c.match(/^[^\d]*/) || [''])[0].replace(/[\s\u00a0]+$/, ''), post = pre ? '' : ((c.match(/[^\d]*$/) || [''])[0]);
    var sep = /\d[\s\u00a0\u202f]\d{3}/.test(c) ? ' ' : /\d,\d{3}/.test(c) ? ',' : '';
    var two = /[.,]\d{2}\s*[^\d]*$/.test(c) || Math.abs(diff - Math.round(diff)) > 0.004, n = two ? diff.toFixed(2) : String(Math.round(diff));
    var parts = n.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+$)/g, sep || '');
    return { amount: pre + parts.join('.') + post, pct: Math.round(diff / a * 100) };
  }
  function priceTexts() {
    var r = shopRoot(); if (!r) return null;
    var cur = txt(r.querySelector('.details-product-price__value'));
    /* the struck earlier price and the discount note exist only while the store has a promotion; whatever its kind (a percentage, an
       amount, a sale price), the television shows the shop's own texts and nothing else */
    var old = txt(r.querySelector('.details-product-price-compare__container s, .details-product-price-compare__container del, .details-product-price-compare__price, .product-details__product-price s, .product-details__product-price del'));
    var badge = txt(r.querySelector('.product-details__product-price-discount, .details-product-price-compare__discount'));
    old = old && old !== cur ? old : '';
    return { cur: cur, old: old, badge: badge, save: ddSave(cur, old) };
  }
  function priceSig() { var p = priceTexts(); return p ? p.cur + '|' + p.old + '|' + p.badge : ''; }
  /* what the television shows: nothing before a size, Ecwid's texts after it, a quiet ellipsis while Ecwid is still updating */
  function shop(S) {
    if (!S.size) return null;
    var p = priceTexts(); if (!p || !p.cur) return null;
    if (/^[^\d]*0([.,]0+)?[^\d]*$/.test(p.cur.replace(/[\s\u00a0]/g, ''))) return { cur: '…', old: '', badge: '' };   /* Ecwid is still updating (its base price is zero): never show a zero */
    return p;
  }

  /* ---------- the bag: Ecwid's own button, pressed only by the customer ---------- */
  function shopBagButton() {
    var r = shopRoot(); if (!r) return null;
    var b = r.querySelectorAll('button');
    for (var i = 0; i < b.length; i++) if (/add\s+to\s+(bag|cart)/i.test(txt(b[i]))) return b[i];
    return null;
  }
  function addToBag(sig) {
    push();
    var b = shopBagButton(); if (!b) return false;
    bagAt = Date.now(); addToBag.sig = sig;
    b.click();
    return true;
  }
  function onCart() {
    if (!A || !bagAt || Date.now() - bagAt > 15000) return;
    bagAt = 0; A.S.bagged = addToBag.sig; A.draw();
  }
  function checkout() { if (global.Ecwid && global.Ecwid.openPage) global.Ecwid.openPage('cart'); }

  /* ---------- the long description: still in the page (it is the indexed text), folded under the television ---------- */
  var PAGE_CSS = 'html.ddtv-on .product-details__sidebar,html.ddtv-on .details-product-share{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;margin:0!important;padding:0!important}' +
    /* owner, 26 Nov: the row "Home / Store / Collection" with its two arrows and the 100 px the page leaves above it are not needed with the television
       (the site menu and the logo already lead everywhere); the row stays in the page for readers and search engines, only not shown;
       the standard view gives the page back exactly as the shop made it */
    /* owner, 26 Nov: the shop's own product title (a draft name on the test product) is not shown above the television; it stays in the page */
    'html.ddtv-on .product-details__product-title{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    'html.ddtv-on .product-details__top{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;opacity:0!important;pointer-events:none!important;border:0!important;padding:0!important;margin:0!important}' +
    /* owner, 4 Dec (Round LVII): the television stands directly under the site menu, no white strip between them */
    'html.ddtv-on #tile-product-details .ins-tile__wrap{margin-top:0!important}' +
    /* owner, 26 Nov: no peek and no fade ("snow"): folded, the text is simply not shown (it stays in the page); one centred button opens it */
    'html.ddtv-on:not(.ddtv-desc-open) .product-details__description{max-height:0;overflow:hidden;padding:0!important;margin:0!important}' +
    /* owner, 26 Nov: where the two views meet, a short information block says what each is for (so nobody does the choosing twice);
       rounded boxes, no pills; a button is only drawn where it does something; the colours are the television's */
    '.ddtv-info{display:block!important;clear:both!important;float:none!important;box-sizing:border-box!important;max-width:100%!important;margin:18px 0 10px!important;padding:16px 18px!important;border:1px solid #D6CFBC!important;border-left:4px solid #A7A93B!important;border-radius:14px!important;background:#FBFBED!important;color:#2C2A1E!important;font:400 15px/1.55 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info p{margin:0 0 8px!important;color:#2C2A1E!important;font:inherit!important}' +
    '.ddtv-info .ddtv-info__h{margin:0 0 10px!important;font:700 17px/1.3 Chillax,"Helvetica Neue",Arial,sans-serif!important}' +
    '.ddtv-info__g{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;gap:10px!important;margin:0 0 10px!important}' +
    '.ddtv-info__c{margin:0!important;padding:10px 14px!important;border:1px solid #D6CFBC!important;border-radius:12px!important;background:#FEFEF6!important}' +
    '.ddtv-info__c b{display:block;margin:0 0 2px;font-weight:700}' +
    '.ddtv-info__a{display:flex!important;flex-wrap:wrap!important;gap:10px!important;margin:12px 0 0!important}' +
    '.ddtv-btn,.ddtv-fold,#ddtv-back{display:inline-block!important;float:none!important;box-sizing:border-box!important;width:auto!important;max-width:100%!important;margin:0!important;padding:11px 20px!important;border-radius:12px!important;font:700 15px/1.2 Chillax,"Helvetica Neue",Arial,sans-serif!important;text-align:center!important;cursor:pointer!important}' +
    '.ddtv-btn,#ddtv-back{border:1.5px solid #A7A93B!important;background:#A7A93B!important;color:#FFFFFF!important}' +
    '.ddtv-btn:hover,#ddtv-back:hover{background:#4B4732!important;border-color:#4B4732!important}' +
    '.ddtv-fold{border:1.5px solid #383626!important;background:#FEFEF6!important;color:#2C2A1E!important}' +
    '.ddtv-fold:hover{background:#383626!important;color:#FBFBED!important}' +
    'html.ddtv-classic #ddtv-info{display:none!important}' +
    '#ddtv-backbox.ddtv-info{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:10px 22px!important;margin:6px 0 18px!important;padding:14px 18px!important}#ddtv-backbox .ddtv-sw__t{flex:1 1 360px;min-width:0}#ddtv-backbox .ddtv-sw__t p{margin:0 0 4px!important;line-height:1.5!important}#ddtv-backbox .ddtv-info__a{margin:0!important;flex:0 0 auto}#ddtv-backbox .ddtv-info__h{margin:0 0 4px!important}' +
    /* owner, 26-27 Nov: the gallery of the standard module: dots that can be tapped, and its enlargement (a picture at most 70 % of the screen, no field behind it, a close X; Esc and a tap outside close it) */
    '.dd-gal__dot:focus-visible{outline:2px solid #A7A93B;outline-offset:2px}' +
    '#ddtv-lb{position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;background:rgba(24,29,27,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:Chillax,"Helvetica Neue",Arial,sans-serif}' +
    '#ddtv-lb .ddtv-lb__b{flex:none;position:relative;width:auto;height:auto;max-width:90vw;max-height:82vh;display:flex;align-items:center;justify-content:center;background:none}#ddtv-lb img{display:block;width:auto;height:auto;max-width:90vw;max-height:82vh;object-fit:contain;background:none;-webkit-user-drag:none;user-select:none}#ddtv-lb .ddtv-lb__b.cut img{filter:drop-shadow(0 14px 16px rgba(0,0,0,.45))}#ddtv-lb .ddtv-lb__b.whole img{border-radius:12px}' +
    '#ddtv-lb .ddtv-lb__t{flex:none;color:rgba(251,251,237,.88);font:600 12px/16px Chillax,"Helvetica Neue",Arial,sans-serif;letter-spacing:.18em;text-transform:uppercase}#ddtv-lb .ddtv-lb__d{flex:none;display:flex;justify-content:center;height:15px}' +
    '#ddtv-lb .ddtv-lb__d i{all:unset;box-sizing:content-box;width:7px;height:7px;padding:4px;background:rgba(254,254,246,.42) content-box;border-radius:50%;cursor:pointer}#ddtv-lb .ddtv-lb__d i.on{background-color:#FBFBED}' +
    '#ddtv-lb button{all:unset;box-sizing:border-box;position:absolute;top:-12px;right:-12px;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(46,54,51,.86);color:#FBFBED;cursor:pointer;border:1.5px solid rgba(251,251,237,.5);z-index:2}#ddtv-lb button:hover{background:#FBFBED;color:#2C2A1E}#ddtv-lb button:focus-visible{outline:2px solid #FBFBED;outline-offset:2px}' +
    '#ddtv-lb button[data-s="p"],#ddtv-lb button[data-s="n"]{top:50%;margin-top:-23px;right:auto}#ddtv-lb button[data-s="p"]{left:max(12px,env(safe-area-inset-left))}#ddtv-lb button[data-s="n"]{right:max(12px,env(safe-area-inset-right))}' +
    'html.ddtv-on,html.ddtv-on body{overflow-x:hidden}@supports (overflow:clip){html.ddtv-on,html.ddtv-on body{overflow-x:clip}}' +
    '#ddtv-experience{display:block;width:100%;margin:0 0 24px;clear:both}' +
    'html.ddtv-classic #ddtv-experience{display:none}';

  function pageStyle() {
    if (doc.getElementById('ddtv-page-css')) return;
    var st = doc.createElement('style'); st.id = 'ddtv-page-css'; st.textContent = PAGE_CSS; (doc.head || doc.documentElement).appendChild(st);
    /* owner, 26 Nov (iPad): Safari holds back the page's style updates while a stylesheet link added to the head is still loading, so the television stood
       with the shop's top row, sidebar and old description around it until the font host answered. The font is therefore fetched as a print-media link in the
       body (never render-blocking) and switched on when it has arrived; the page's own rules are inline text and do not wait for any network. */
    if (CFG.fontCss && !doc.getElementById('ddtv-font')) { var l = doc.createElement('link'); l.id = 'ddtv-font'; l.rel = 'stylesheet'; l.media = 'print'; l.onload = function () { l.media = 'all'; }; l.href = CFG.fontCss; (doc.body || doc.head || doc.documentElement).appendChild(l); }
  }
  var BOTH = 'Both show the same mattress and the same choices, so you only need one of them.';
  function infoHtml(inStd) {
    if (inStd) return '<div class="ddtv-sw__t"><p class="ddtv-info__h">You are in the Classic View</p><p>The full page: every detail, every question in a menu and the drop-down selectors beside the text. Prefer a guided screen? The Interactive View shows the same mattress and the same choices.</p></div>';
    var tv = '<div class="ddtv-info__c"><b>Interactive View</b>The guided way: explore the answers and make your choices in one screen.</div>',
        sd = '<div class="ddtv-info__c"><b>Classic View</b>The full page: drop-down selectors beside the text and all the information in menus.</div>';
    return '<p class="ddtv-info__h">You are in the Interactive View</p><div class="ddtv-info__g">' + tv + sd + '</div><p>' + BOTH + '</p>';
  }
  function ensureFold() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;   // the standard view has its own block and no fold
    var d = doc.querySelector('.product-details__description'); if (!d) return;
    if (infoBox && infoBox.parentNode && infoBox.nextSibling === d) return;
    if (!infoBox) {
      infoBox = doc.createElement('div'); infoBox.id = 'ddtv-info'; infoBox.className = 'ddtv-info'; infoBox.setAttribute('role', 'region'); infoBox.setAttribute('aria-label', 'Two ways to view this mattress');
      infoBox.innerHTML = infoHtml(false) + '<div class="ddtv-info__a"></div>';
      var to = doc.createElement('button'); to.type = 'button'; to.className = 'ddtv-btn'; to.id = 'ddtv-to-standard'; to.textContent = 'Open the Classic View'; to.onclick = classic;
      foldBtn = doc.createElement('button'); foldBtn.type = 'button'; foldBtn.className = 'ddtv-fold';
      foldBtn.onclick = function () { var on = doc.documentElement.classList.toggle('ddtv-desc-open'); foldBtn.setAttribute('aria-expanded', String(on)); foldBtn.textContent = on ? 'Fold the description' : 'Read the full description'; if (fallback) inlineApply(true); };
      var a = infoBox.querySelector('.ddtv-info__a'); a.appendChild(to); a.appendChild(foldBtn);
    }
    var open = doc.documentElement.classList.contains('ddtv-desc-open');
    foldBtn.setAttribute('aria-expanded', String(open)); foldBtn.textContent = open ? 'Fold the description' : 'Read the full description';
    d.parentNode.insertBefore(infoBox, d);
  }

  /* the classic view: the shop's own page, the television steps aside; one button brings it back */
  /* Revision 17: while the television is shown, the films of the folded description do not download; the Standard view wakes them */
  function ddHush() {
    if (doc.documentElement.classList.contains('ddtv-classic')) return;
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (v[i].__ddh) continue; v[i].__ddh = 1;
      try { v[i].pause(); } catch (e) { /* not playing */ }
      if (v[i].hasAttribute('autoplay')) { v[i].setAttribute('data-ddtv-autoplay', ''); v[i].removeAttribute('autoplay'); }
      if (v[i].getAttribute('src')) { v[i].setAttribute('data-ddtv-src', v[i].getAttribute('src')); v[i].removeAttribute('src'); }
      s = v[i].querySelectorAll('source[src]'); for (j = 0; j < s.length; j++) { s[j].setAttribute('data-ddtv-src', s[j].getAttribute('src')); s[j].removeAttribute('src'); }
      v[i].setAttribute('preload', 'none'); try { v[i].load(); } catch (e) { /* nothing to stop */ }
    }
  }
  function ddWake() {
    var v = doc.querySelectorAll('.product-details__description video'), i, j, s;
    for (i = 0; i < v.length; i++) {
      if (!v[i].__ddh) continue; v[i].__ddh = 0;
      s = v[i].querySelectorAll('source[data-ddtv-src]'); for (j = 0; j < s.length; j++) s[j].setAttribute('src', s[j].getAttribute('data-ddtv-src'));
      if (v[i].getAttribute('data-ddtv-src')) v[i].setAttribute('src', v[i].getAttribute('data-ddtv-src'));
      v[i].setAttribute('preload', 'metadata');
      if (v[i].hasAttribute('data-ddtv-autoplay')) { v[i].setAttribute('autoplay', ''); v[i].muted = true; }
      try { v[i].load(); if (v[i].autoplay) { var pr = v[i].play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) { /* the film stays still */ }
    }
  }
  function classic() {
    try { setTimeout(ddWake, 0); } catch (e) { /* the films are an extra */ }
    if (!host) return; var wasStd = doc.documentElement.classList.contains('ddtv-classic') || !classic.done; classic.done = true;   /* the page's first draw is the start, not a step: no scrolling */
    if (fallback) inlineApply(false);
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open');
    doc.documentElement.classList.add('ddtv-classic');
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox); infoBox = null; foldBtn = null;
    if (!doc.getElementById('ddtv-backbox')) {
      var r = shopRoot(); if (!r) return;
      var bx = doc.createElement('div'); bx.id = 'ddtv-backbox'; bx.className = 'ddtv-info'; bx.setAttribute('role', 'region'); bx.setAttribute('aria-label', 'Two ways to view this mattress');
      bx.innerHTML = infoHtml(true) + '<div class="ddtv-info__a"></div>';
      var bk = doc.createElement('button'); bk.id = 'ddtv-back'; bk.type = 'button'; bk.textContent = 'Open the Interactive View'; bk.onclick = tvOn;
      bx.querySelector('.ddtv-info__a').appendChild(bk); r.parentNode.insertBefore(bx, r);
    }
    if (!wasStd) try { global.scrollTo && global.scrollTo(0, Math.max(0, (doc.getElementById('ddtv-backbox').getBoundingClientRect().top + (global.pageYOffset || 0)) - 80)); } catch (e) { /* the page stays where it is */ }
  }
  function tvOn() {
    try { setTimeout(ddHush, 0); } catch (e) { /* the films are an extra */ }
    doc.documentElement.classList.remove('ddtv-classic');
    doc.documentElement.classList.add('ddtv-on');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
    if (A) { A.S.view = 'tv'; A.draw(); }
    ensureFold();
    try { var hy = host ? host.getBoundingClientRect().top + (global.pageYOffset || 0) : 0; global.scrollTo(0, Math.max(0, hy - 8)); } catch (e) { /* the page stays where it is */ }   /* the Compact Module opens at its own top, wherever the visitor was in the Standard Module */
    /* the television's start-up plays the first time the visitor opens the Compact Module (never in automated browsers or with ?ignite=0) */
    /* Version 3: the start-up animation is not played; the Overview with its preview film is the start */
  }

  /* The approved design is drawn for the whole width of the screen (its own maximum is 1440 px, centred); the shop's column is
     narrower (1120 px). The television therefore takes the page's full width and the design centres itself, as approved. */
  /* full width (the television spans the whole screen whatever column the shop puts it in). Owner, 27 Nov (iPad): after a choice the television was
     pushed to the right by ~270 px. The old code measured the host against the VIEWPORT (getBoundingClientRect) and only on 'resize'; on an iPad the
     viewport itself moves (the toolbar, the rubber-band bounce, zoom) and the shop re-lays its columns after a choice, so a measurement taken at the
     wrong moment, or never retaken, left the television off-centre. Now the position is taken in DOCUMENT coordinates (the offset chain, which no
     scrolling, bounce or zoom can disturb), it is re-checked whenever the shop's page changes or anything resizes, and the page cannot scroll sideways. */
  function docLeft(el) { var x = 0; for (var e = el; e; e = e.offsetParent) x += e.offsetLeft || 0; return x; }
  function bleed() {
    if (!host || !host.parentNode) return;
    var cw = doc.documentElement.clientWidth || global.innerWidth;
    var cur = parseFloat(host.style.marginLeft) || 0, natural = docLeft(host) - cur;
    var vv = global.visualViewport, r = host.getBoundingClientRect(), sx = global.pageXOffset || 0;
    /* the box measurement is exact to the sub-pixel, but only to be trusted when the viewport is plain (no zoom, no offset) and agrees with the offsets */
    if ((!vv || (Math.abs(vv.scale - 1) < 0.001 && !vv.offsetLeft)) && Math.abs((r.left + sx - cur) - natural) < 2) natural = r.left + sx - cur;
    host.style.maxWidth = 'none';
    if (host.style.width !== cw + 'px') host.style.width = cw + 'px';
    if (Math.abs(-natural - cur) > 0.5) host.style.marginLeft = (-natural) + 'px';
  }
  var onResize = function () { clearTimeout(onResize.t); onResize.t = setTimeout(bleed, 60); };

  /* ---------- mount and unmount (Ecwid swaps product pages without reloading) ---------- */
  function schedule() { if (pending) return; pending = setTimeout(function () { pending = null; try { ddHush(); } catch (e) { /* the films are an extra */ } pull(); ensureFold(); galScan(); stdLive(); bleed(); }, 80); }
  function mount(pid) {
    if (host && doc.body.contains(host)) return host;
    if (isPhone() && !global.__ddtvForceTv) return null;
    var pd = shopRoot(); if (!pd || !pd.parentNode) return null;
    pageStyle();
    /* first of all: from this moment the shop's own top row (the path Home / Store / ..., the title, the 100 px above) is hidden, so the loader's
       hold can pass the job on without a gap and nothing shows while the television is built (on a slow tablet that takes seconds) */
    doc.documentElement.classList.add('ddtv-on');
    try {
    host = doc.createElement('div'); host.id = 'ddtv-experience'; host.setAttribute('data-ddtv', 'tv');
    pd.parentNode.insertBefore(host, pd);
    var R = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    global.__DDCERT(R); global.__DDWAY(R); global.__DDMARK(R); app = global.__DDTVX_TV(R, {   // the television, built from the approved design
      options: function (role) { var s = ROLE[role] ? selectFor(role) : null; if (!s) return []; var o = [], i, t; for (i = 0; i < s.options.length; i++) { t = txt(s.options[i]); if (!t || s.options[i].disabled || /^please\s+choose/i.test(t) || /contact\s+us/i.test(t)) continue; var b = t.replace(/\s*\([+−-][^)]*\)\s*$/, ''), m = /\(\s*([+−-])\s*([^)]*)\)\s*$/.exec(t), v = m && !/%/.test(m[2]) ? ddNum(m[2]) : NaN; o.push({ text: b, mod: m && v === v ? (m[1] === '+' ? v : -v) : (m ? null : 0), key: role === 'firmness' ? shopKey('firmness', b) : null }); } return o; },
      shop: shop, addToBag: addToBag, checkout: checkout, classic: classic, after: push, stdReady: function () { try { stdLive(true); } catch (e) { /* the drawings are an extra */ } },
      firstTime: function () { return false; },   // Version 3: no start-up animation
      attach: function (api) { A = api; pull.ps = priceSig(); pull(); }
    });
    } catch (err) { unmount(); return null; }   // if the television cannot be built, the shop's page is given back whole
    bleed(); global.addEventListener('resize', onResize); global.addEventListener('orientationchange', onResize);
    if (global.visualViewport) global.visualViewport.addEventListener('resize', onResize);
    if (global.ResizeObserver) { try { ro = new global.ResizeObserver(onResize); ro.observe(doc.documentElement); if (host.parentNode) ro.observe(host.parentNode); } catch (e) { ro = null; } }
    ensureFold();
    mo = new MutationObserver(schedule);
    mo.observe(pd, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'selected', 'disabled'] });
    doc.addEventListener('change', onNativeChange, true); doc.addEventListener('focusin', stdFocus, true); doc.addEventListener('pointerdown', stdFocus, true);
    poll = setInterval(function () { if (!doc.hidden) { keep(); pull(); } }, 1500);
    lastPid = pid;
    galScan();
    keep();
    return host;
  }
  /* the page's state is asserted, not assumed: if the shop's own script ever removes the style or the class while the television is on, it is put back within a moment */
  function keep() {
    var cl = doc.documentElement.classList; if (!host || !A) return;
    if (!doc.getElementById('ddtv-page-css')) pageStyle();
    galScan();
    if (A.S && A.S.view === 'tv' && !cl.contains('ddtv-classic')) {
      if (!cl.contains('ddtv-on')) cl.add('ddtv-on');
      if (!inForce()) { adopt(); fallback = true; }
      if (fallback) inlineApply(true);
    }
  }
  function onNativeChange(e) { if (e.target && e.target.closest && e.target.closest('.details-product-option')) schedule(); }
  function unmount() {
    if (mo) mo.disconnect(); mo = null; clearInterval(poll); poll = null;
    doc.removeEventListener('change', onNativeChange, true); doc.removeEventListener('focusin', stdFocus, true); doc.removeEventListener('pointerdown', stdFocus, true); global.removeEventListener('resize', onResize);
    global.removeEventListener('orientationchange', onResize); if (global.visualViewport) global.visualViewport.removeEventListener('resize', onResize); if (ro) ro.disconnect(); ro = null;
    if (host && host.parentNode) host.parentNode.removeChild(host);
    if (infoBox && infoBox.parentNode) infoBox.parentNode.removeChild(infoBox);
    if (fallback) inlineApply(false); fallback = false;
    host = null; app = null; A = null; foldBtn = null; infoBox = null;
    doc.documentElement.classList.remove('ddtv-on', 'ddtv-desc-open', 'ddtv-classic');
    var bx = doc.getElementById('ddtv-backbox'); if (bx && bx.parentNode) bx.parentNode.removeChild(bx);
  }

  function onPage(page) {
    var pid = page && page.type === 'PRODUCT' ? Number(page.productId) : null;
    if (pid != null && PRODUCTS.indexOf(pid) >= 0) { if (lastPid !== pid) unmount(); var tries = 0; (function go() { if (!mount(pid) && ++tries < 40 && !isPhone()) setTimeout(go, 150); })(); }
    else unmount();
  }
  /* The id of the product page on screen (the class Ecwid puts on it); used when Ecwid announced the page before this file ran. */
  function currentProductId() {
    var n = doc.querySelector('[class*="ecwid-productBrowser-ProductPage-"]');
    var m = n && /ecwid-productBrowser-ProductPage-(\d+)/.exec(String(n.className));
    return m ? Number(m[1]) : null;
  }
  var booted = false;
  function boot() {
    if (booted) return; booted = true;
    var E = global.Ecwid;
    E.OnPageLoaded.add(onPage);
    if (E.OnProductSelectedOptionsChanged) E.OnProductSelectedOptionsChanged.add(function () { schedule(); });
    if (E.OnCartChanged) E.OnCartChanged.add(onCart);
    var id = currentProductId(); if (id == null && global.__ddtvPage) id = Number(global.__ddtvPage.productId);
    if (id != null) onPage({ type: 'PRODUCT', productId: id });
  }
  (function waitEcwid(n) {
    if (global.Ecwid && global.Ecwid.OnPageLoaded) { boot(); return; }
    if (n < 300) setTimeout(function () { waitEcwid(n + 1); }, 100);
  })(0);

  /* the page's rules are checked, not assumed: if the stylesheet is in the page but not in force (a browser that holds style updates), the same rules
     are also given as a constructable sheet, which does not depend on the head */
  var adopted, fallback;   // (declared, not assigned here: boot() above has already mounted and may have set them)
  function inForce() {
    try {
      var t = doc.querySelector('.product-details__top'); if (t) return global.getComputedStyle(t).width === '1px';
      if (infoBox && infoBox.isConnected) return global.getComputedStyle(infoBox).borderLeftWidth === '4px';
    } catch (e) { /* cannot tell: leave it */ }
    return true;
  }
  function adopt() { if (adopted) return; try { var sh = new global.CSSStyleSheet(); sh.replaceSync(PAGE_CSS); doc.adoptedStyleSheets = (doc.adoptedStyleSheets || []).concat([sh]); adopted = true; } catch (e) { /* an older browser: nothing more to try */ } }
  /* insurance by effect, not by cause (owner, 26 Nov, iPad: the television stood with the shop's top row, sidebar and old description around it until
     something made Safari apply the page's rules): if the rules are not in force while the television is on, the same hiding is also written on the elements
     themselves; it is taken back with the classic view and with unmount */
  function inlineApply(on) {
    var each = function (sel, props, set) { var n = doc.querySelectorAll(sel); for (var i = 0; i < n.length; i++) for (var k in props) { if (set) n[i].style.setProperty(k, props[k], 'important'); else n[i].style.removeProperty(k); } };
    each('.product-details__top,.product-details__product-title,.product-details__sidebar,.details-product-share', HIDE, on);
    each('#tile-product-details .ins-tile__wrap', { 'margin-top': '0' }, on);
    each('.product-details__description', { 'max-height': '0', overflow: 'hidden', padding: '0', margin: '0' }, on && !doc.documentElement.classList.contains('ddtv-desc-open'));
  }

  /* ===== the gallery of the standard module (owner, 26 Nov). The module's markup (.dd-gal) is a plain slider that works without script; the engine makes the dots
     tappable, adds the arrows and a mouse drag, and opens the picture large (a lightbox) with a close button, Esc and a tap outside. ===== */
  var lb, lbKey, lbFrom;
  function lbClose() {
    if (!lb) return; if (lb.parentNode) lb.parentNode.removeChild(lb); lb = null; doc.removeEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = '';
    if (lbFrom && lbFrom.focus) try { lbFrom.focus({ preventScroll: true }); } catch (e) { /* none */ } lbFrom = null;
  }
  function lbShow(items, i, from) {
    i = (i + items.length) % items.length; var it = items[i]; lbFrom = from || lbFrom;
    if (!lb) {
      lb = doc.createElement('div'); lb.id = 'ddtv-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Picture');
      lb.addEventListener('click', function (e) { var t = e.target.closest ? e.target.closest('button,i') : null; if (t) { var ds = t.getAttribute('data-s'); if (ds === 'p') lbShow(items, lb.__i - 1); else if (ds === 'n') lbShow(items, lb.__i + 1); else if (t.tagName === 'BUTTON') lbClose(); else lbShow(items, +t.getAttribute('data-i')); return; } if (e.target === lb || (e.target.classList && e.target.classList.contains('ddtv-lb__b'))) lbClose(); });
      var sx = null; lb.addEventListener('pointerdown', function (e) { sx = e.clientX; }); lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 60) lbShow(items, lb.__i + (dx < 0 ? 1 : -1)); });
      lbKey = function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); lbClose(); } else if (e.key === 'ArrowRight') { e.preventDefault(); lbShow(items, lb.__i + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); lbShow(items, lb.__i - 1); } };
      doc.addEventListener('keydown', lbKey, true); doc.documentElement.style.overflow = 'hidden'; (doc.body || doc.documentElement).appendChild(lb);
    }
    lb.__i = i; var dots = ''; for (var k = 0; k < items.length; k++) dots += '<i data-i="' + k + '"' + (k === i ? ' class="on"' : '') + '></i>';
    lb.innerHTML = '<div class="ddtv-lb__b' + (it.cut ? ' cut' : ' whole') + '"><img alt=""><button type="button" data-s="x" aria-label="Close the picture">' + AX + '</button></div><div class="ddtv-lb__t"></div><div class="ddtv-lb__d">' + dots + '</div>' + (items.length > 1 ? '<button type="button" data-s="p" aria-label="Previous picture">' + AP + '</button><button type="button" data-s="n" aria-label="Next picture">' + AN + '</button>' : '');
    lb.querySelector('img').src = it.url; lb.querySelector('img').setAttribute('alt', it.alt || ''); lb.querySelector('.ddtv-lb__t').textContent = it.label || '';
    var c = lb.querySelector('button'); if (c && c.focus) try { c.focus({ preventScroll: true }); } catch (e) { /* none */ }
  }
  function galWire(g) {
    var v = g.querySelector('.dd-gal__v'); if (!v) return; g.setAttribute('data-ddg', '1');
    var sl = v.querySelectorAll('.dd-gal__s'), dots = g.querySelectorAll('.dd-gal__dot'), n = sl.length, raf = 0, drag = null, moved = false, cur = 0;
    var items = []; for (var k = 0; k < n; k++) { var im = sl[k].querySelector('img'); items.push({ url: im ? (im.currentSrc || im.src) : '', alt: im ? im.getAttribute('alt') : '', label: g.getAttribute('data-label') || '', cut: /\bdd-cut\b/.test(sl[k].className) }); }
    var show = function (i) { cur = i; for (var d = 0; d < dots.length; d++) dots[d].className = 'dd-gal__dot' + (d === i ? ' on' : ''); };
    var go = function (i, smooth) { i = Math.max(0, Math.min(n - 1, i)); v.scrollTo({ left: i * v.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); show(i); };
    show(0);
    for (var d = 0; d < dots.length; d++) (function (d2) { dots[d2].setAttribute('role', 'button'); dots[d2].setAttribute('tabindex', '0'); dots[d2].setAttribute('aria-label', 'Picture ' + (d2 + 1) + ' of ' + n); dots[d2].addEventListener('click', function () { go(d2, true); }); dots[d2].addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(d2, true); } }); })(d);
    g.removeAttribute('aria-hidden'); var dw = g.querySelector('.dd-gal__d'); if (dw) dw.removeAttribute('aria-hidden');
    v.addEventListener('scroll', function () { if (raf) return; raf = global.requestAnimationFrame(function () { raf = 0; var i = Math.max(0, Math.min(n - 1, Math.round(v.scrollLeft / (v.clientWidth || 1)))); if (i !== cur) show(i); }); });
    v.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse' || e.button !== 0) return; drag = { x: e.clientX, s: v.scrollLeft, i: cur }; moved = false; });
    v.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x; if (!moved && Math.abs(dx) > 5) { moved = true; v.className += ' dd-drag'; try { v.setPointerCapture(e.pointerId); } catch (x) { /* none */ } } if (moved) v.scrollLeft = drag.s - dx; });
    var end = function (e) { if (!drag) return; var dd = drag, dx = e.clientX - dd.x; drag = null; v.__moved = moved; if (!moved) return; v.className = v.className.replace(/\s*dd-drag/, ''); var t = Math.round(v.scrollLeft / (v.clientWidth || 1)); if (t === dd.i && Math.abs(dx) > 40) t = dd.i + (dx < 0 ? 1 : -1); go(t, true); };
    v.addEventListener('pointerup', end); v.addEventListener('pointercancel', end);
    v.addEventListener('click', function (e) { if (v.__moved) { v.__moved = false; return; } var s = e.target.closest ? e.target.closest('.dd-gal__s') : null; if (!s) return; if (e.target.closest('summary')) e.preventDefault(); var i = 0; while ((s = s.previousElementSibling)) i++; lbShow(items, i, e.target); });
  }
  /* ===== Revision 04: THE LIVE LAYER OF THE STANDARD MODULE. The shop's description holds the text; the television (already on the page)
     fills its drawings and pickers, keeps them in step with the shop's own dropdowns, and, when the customer opens a dropdown beside the text,
     brings the topic of that choice into view. A picker never orders anything: it sets the shop's dropdown, as the customer would. ===== */
  var stdFam = null, stdSig = '';
  var STD_SEC = { size: 'bdp-size', depth: 'bdp-depth', firmness: 'bdp-firmness', cover: 'bdp-covers', finish: 'bdp-finish' };

  /* ===== Revision 08: THE GUIDED SELECTION. The television guides the visitor from one choice to the next; so does the Standard Module.
     Whatever the visitor chooses first (a picker beside the text, or the shop's own dropdown), the next choice still to make opens,
     comes into view and is marked "Step n of 4". When the four steps are made, the page leads to Add to Bag. Nothing is ordered: the
     visitor presses Add to Bag. ===== */
  var STD_ORDER = ['size', 'depth', 'firmness', 'cover', 'finish'];
  var STD_ASK = { size: 'Choose your size', depth: 'Choose your depth', firmness: 'Choose your firmness', cover: 'Choose your cover', finish: 'Choose your cover finish' };
  function stdClearNext() { var o = doc.querySelectorAll('.dd-next'); for (var i = 0; i < o.length; i++) { o[i].classList.remove('dd-next'); o[i].removeAttribute('data-dd-step'); } }
  function stdFinishDone() { var r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [], k, s; for (k = 0; k < os.length; k++) if (/finish/i.test(txt(os[k].querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')))) { s = os[k].querySelector('select'); return !!(s && chosenText(s)); } return true; }
  function stdAdvance(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic') || !stdTop()) return;
    var o = e && e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o) return;
    clearTimeout(stdAdvance.t); stdCancelMove();
    stdAdvance.t = setTimeout(function () {      // after the television has caught up with the shop's choice
      var shop = readShop(), done = 0, next = null, r;
      var fin = stdFinishDone();
      for (var i = 0; i < STD_ORDER.length; i++) { r = STD_ORDER[i]; if (r === 'finish' ? fin : shop[r]) done++; else if (!next) next = r; }
      stdClearNext(); try { stdOrder(); } catch (x) { /* extra */ }
      /* Revision 13: CONFIRM FIRST, THEN MOVE. The card just chosen winks once; about a second later the page moves to the next choice.
         If the visitor scrolls, touches, clicks or presses a key in that second, the move is cancelled: the visitor is in charge. */
      var tt = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')), role = null, k2, card = null, topEl = stdTop();
      for (k2 in ROLE) if (ROLE[k2].test(tt)) { role = k2; break; }
      if (topEl && role) card = topEl.querySelector('[data-pk="' + role + '"][aria-pressed="true"]');
      if (card) { card.classList.remove('dd-flash'); void card.offsetWidth; card.classList.add('dd-flash'); setTimeout(function () { card.classList.remove('dd-flash'); }, 1000); }
      stdArmMove(function () {
        if (next) {
          var el = doc.getElementById(STD_SEC[next]); if (!el) return;
          el.classList.add('dd-next'); el.setAttribute('data-dd-step', 'Next: ' + STD_ASK[next] + ' · ' + done + ' of 5 chosen');
          stdOpen(el); stdScrollTo(el); stdHit(el);
        } else {
          var bag = doc.getElementById('ddtv-order') || doc.querySelector('.details-product-purchase__add-to-bag') || doc.querySelector('.details-product-purchase');
          if (bag) { try { bag.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (x) { bag.scrollIntoView(); } stdHit(bag); }
        }
      }, card ? 1100 : 300);
    }, 260);
  }
  var stdPend = null;
  function stdCancelMove() { var p = stdPend; if (!p) return; stdPend = null; clearTimeout(p.t); p.off(); }
  function stdArmMove(go, wait) {
    stdCancelMove();
    /* Revision 14: only a deliberate act cancels the move: a finger dragging, the wheel, a navigation key, or a new press after the first 0.6 s.
       The browser's own scroll events (iPad Safari sends them when a dropdown closes or the page settles) no longer stop the process. */
    var t0 = Date.now(), evs = ['wheel', 'touchmove', 'pointerdown', 'mousedown', 'keydown'], p = {}, i;
    p.on = function (ev) {
      if (ev && ev.type === 'keydown' && !/^(Arrow|Page|Home|End|Tab| |Spacebar)/.test(ev.key || '')) return;
      if (ev && (ev.type === 'pointerdown' || ev.type === 'mousedown') && Date.now() - t0 < 600) return;   // the tail of the very tap that made the choice
      stdCancelMove();
    };
    p.off = function () { for (var j = 0; j < evs.length; j++) doc.removeEventListener(evs[j], p.on, true); };
    for (i = 0; i < evs.length; i++) doc.addEventListener(evs[i], p.on, { capture: true, passive: true });
    p.t = setTimeout(function () { stdPend = null; p.off(); go(); }, wait);
    stdPend = p;
  }

  /* ===== Revision 09: YOUR ORDER. When every choice of the shop is made, the shop's own Add to Bag turns green and a short card under it says that the
     order is ready for Checkout and Place Your Order. Until then a quiet line says what is still to choose. Nothing is pressed or ordered here:
     the customer presses Add to Bag. ===== */
  var DDO_CSS = 'button.dd-ready{background:#3E6B1F!important;color:#fff!important;border-color:#fff!important;box-shadow:0 0 0 3px #fff,0 0 0 6px #3E6B1F!important;animation:ddoGlow 1.7s ease-out 1}' +
    'button.dd-ready:hover,button.dd-ready:focus-visible{background:#2F5416!important;color:#fff!important}button.dd-ready .form-control__button-text::before{content:"\\2713\\00a0"}' +
    '@keyframes ddoGlow{0%{box-shadow:0 0 0 3px #fff,0 0 0 3px #3E6B1F}45%{box-shadow:0 0 0 3px #fff,0 0 0 13px rgba(62,107,31,.28)}100%{box-shadow:0 0 0 3px #fff,0 0 0 6px #3E6B1F}}' +
    '#ddtv-order{margin:12px 0 0;font-family:inherit;color:#26331A}#ddtv-order .ddo__c{background:#fff;border:1.5px solid #3E6B1F;border-radius:12px;padding:12px 14px;box-shadow:0 6px 18px rgba(38,51,26,.10)}' +
    '#ddtv-order .ddo__h{display:flex;gap:10px;align-items:flex-start}#ddtv-order .ddo__t{flex:none;width:26px;height:26px;border-radius:8px;background:#3E6B1F;color:#fff;display:grid;place-items:center}' +
    '#ddtv-order b{display:block;font-size:16px;font-weight:600;line-height:1.25;letter-spacing:.005em}#ddtv-order p{margin:3px 0 0;font-size:14px;font-weight:400;line-height:1.45;color:#33412A}#ddtv-order p strong{font-weight:700}' +
    '#ddtv-order .ddo__p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:10px 0 0;padding-top:9px;border-top:1px solid #D5DCC8}#ddtv-order .ddo__p span{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#4B5440;margin-right:auto}#ddtv-order .ddo__p s{font-size:14px;font-weight:500;color:#5A5A44}#ddtv-order .ddo__p b{display:inline;font-size:22px;font-weight:700;color:#26331A}#ddtv-order .ddo__s{margin:4px 0 0;font-size:13px;color:#33412A}#ddtv-order .ddo__s strong{color:#2F5416}' +
    '#ddtv-order ol{list-style:none;display:flex;gap:6px;margin:11px 0 0;padding:0}#ddtv-order li{flex:1 1 0;min-width:0;text-align:center;padding:6px 4px;border-radius:8px;border:1.5px solid #8A9477;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#4B5440;background:#fff;line-height:1.2}' +
    '#ddtv-order li.on{background:#3E6B1F;border-color:#3E6B1F;color:#fff}#ddtv-order .ddo__hint{margin:0;font-size:13px;font-weight:500;color:#4B4732}' +
    '@media (prefers-reduced-motion:reduce){button.dd-ready{animation:none}}';
  function ddEsc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var DDO_WORDS = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  var DDG_CSS = '#ddtv-guide{margin:0 0 14px;padding:12px 12px 12px;border:1.5px solid #3E6B1F;border-radius:12px;background:#fff;font-family:inherit;color:#26331A;box-shadow:0 6px 18px rgba(38,51,26,.10)}' +
    '#ddtv-guide .ddg__t{display:flex;justify-content:space-between;align-items:baseline;gap:6px 10px;flex-wrap:wrap}#ddtv-guide .ddg__t b{font-size:16px;font-weight:700;line-height:1.25}#ddtv-guide .ddg__t span{font-size:13px;font-weight:600;color:#4B5440}' +
    '#ddtv-guide ol{list-style:none;display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 0;padding:0}#ddtv-guide li{margin:0;padding:0}' +
    '#ddtv-guide li button{min-height:38px;padding:6px 11px;border-radius:8px;border:1.5px solid #8A9477;background:#fff;color:#33412A;font-family:inherit;font-size:12px;font-weight:700;line-height:1.2;letter-spacing:.05em;text-transform:uppercase;cursor:pointer}' +
    '#ddtv-guide li button.on{background:#3E6B1F;border-color:#3E6B1F;color:#fff}#ddtv-guide li button.cur{border-color:#3E6B1F;box-shadow:0 0 0 3px #C9DDA8;color:#26331A}' +
    '#ddtv-guide .ddg__n{display:block;width:100%;margin:11px 0 0;min-height:46px;padding:8px 12px;border-radius:10px;border:0;background:#3E6B1F;color:#fff;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}' +
    '#ddtv-guide .ddg__n:hover,#ddtv-guide .ddg__n:focus-visible,#ddtv-guide li button:hover,#ddtv-guide li button:focus-visible{outline:2px solid #26331A;outline-offset:1px}#ddtv-guide .ddg__n:hover{background:#2F5416}';
  var STD_LBL = { size: 'Size', depth: 'Depth', firmness: 'Firmness', cover: 'Cover', finish: 'Finish' };
  function stdGuide() {
    var old = doc.getElementById('ddtv-guide'), r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [];
    if (!doc.documentElement.classList.contains('ddtv-classic') || !stdTop() || !os.length) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    var shop = readShop(), fin = stdFinishDone(), done = 0, next = null, chips = '', i, k, on;
    for (i = 0; i < STD_ORDER.length; i++) { k = STD_ORDER[i]; on = k === 'finish' ? fin : !!shop[k]; if (on) done++; else if (!next) next = k; }
    for (i = 0; i < STD_ORDER.length; i++) { k = STD_ORDER[i]; on = k === 'finish' ? fin : !!shop[k]; chips += '<li><button type="button" data-g="' + k + '" class="' + (on ? 'on' : k === next ? 'cur' : '') + '">' + (on ? '&#10003; ' : '') + STD_LBL[k] + '</button></li>'; }
    if (!next) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }   // all five made: the order card takes over
    if (!doc.getElementById('ddtv-guide-css')) { var st = doc.createElement('style'); st.id = 'ddtv-guide-css'; st.textContent = DDG_CSS; (doc.head || doc.documentElement).appendChild(st); }
    var h = '<div class="ddg__t"><b>Your selection</b><span>' + done + ' of 5 chosen &middot; start anywhere</span></div><ol>' + chips + '</ol><button type="button" class="ddg__n" data-g="' + next + '">Next: ' + STD_ASK[next] + ' &rarr;</button>';
    if (!old) {
      old = doc.createElement('div'); old.id = 'ddtv-guide'; old.setAttribute('role', 'group'); old.setAttribute('aria-label', 'Your five choices, step by step');
      old.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-g]') : null; if (!b) return;
        var el = doc.getElementById(STD_SEC[b.getAttribute('data-g')]); if (!el) return;
        stdCancelMove(); stdClearNext(); el.classList.add('dd-next'); stdOpen(el); stdScrollTo(el); stdHit(el);
      });
    }
    if (old.nextElementSibling !== os[0]) os[0].parentNode.insertBefore(old, os[0]);
    if (old.__h !== h) { old.__h = h; old.innerHTML = h; }
  }
  function stdOrder() {
    try { stdGuide(); } catch (x) { /* the guide is an extra */ }
    var old = doc.getElementById('ddtv-order'), btn = doc.documentElement.classList.contains('ddtv-classic') ? shopBagButton() : null;
    if (!btn) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!doc.getElementById('ddtv-order-css')) { var st = doc.createElement('style'); st.id = 'ddtv-order-css'; st.textContent = DDO_CSS; (doc.head || doc.documentElement).appendChild(st); }
    var r = shopRoot(), os = r ? r.querySelectorAll('.details-product-option') : [], n = 0, done = 0, miss = [], i, o, s, ok, t;
    for (i = 0; i < os.length; i++) {
      o = os[i]; s = o.querySelector('select');
      if (s) ok = !!chosenText(s); else if (o.querySelector('input[type=radio]')) ok = !!o.querySelector('input[type=radio]:checked'); else continue;
      n++; if (ok) done++; else { t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label')); miss.push(t.charAt(0).toUpperCase() + t.slice(1).toLowerCase()); }
    }
    var ready = n > 0 && !miss.length, h = '', pt = ready ? priceTexts() : null, pr = '';
    if (pt && pt.cur) pr = '<div class="ddo__p"><span>Your price</span>' + (pt.old ? '<s>' + ddEsc(pt.old) + '</s>' : '') + '<b>' + ddEsc(pt.cur) + '</b></div>' + (pt.old ? '<p class="ddo__s">' + (pt.save ? '<strong>You save ' + ddEsc(pt.save.amount) + ' (' + pt.save.pct + '%)</strong>' : '<strong>Promotion applied</strong>') + (!pt.save && pt.badge ? ' &middot; ' + ddEsc(pt.badge) : '') + '. The discount is already in this price.</p>' : '');
    btn.classList.toggle('dd-ready', ready);
    if (ready) h = '<div class="ddo__c"><div class="ddo__h"><span class="ddo__t" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><div><b>Your order is ready</b><p>All ' + (DDO_WORDS[n] || n) + ' choices are made. Press <strong>Add to Bag</strong>, then go on to Checkout and Place Your Order.</p></div></div>' + pr + '<ol aria-label="Your order, step by step"><li class="on">Choices</li><li>Add to Bag</li><li>Checkout</li><li>Place order</li></ol></div>';
    else if (done) h = '<p class="ddo__hint">Still to choose: ' + miss.join(' &middot; ') + '</p>';
    if (!h) { if (old && old.parentNode) old.parentNode.removeChild(old); return; }
    if (!old) { old = doc.createElement('div'); old.id = 'ddtv-order'; old.setAttribute('role', 'status'); old.setAttribute('aria-live', 'polite'); }
    var anchor = btn.closest('.details-product-purchase__add-to-bag') || btn;
    if (old.previousElementSibling !== anchor) anchor.insertAdjacentElement('afterend', old);
    if (old.__h !== h) { old.__h = h; old.innerHTML = h; }
  }
  function stdTop() { return doc.getElementById('bdp-top'); }
  /* ===== Revision 11: A PICTURE OR FILM THAT CANNOT BE LOADED NEVER LEAVES A HOLE. If a file is missing on the media host, its picture/film is hidden,
     the gallery counts only the pictures that really loaded, and a gallery with none left disappears. The rest of the page is untouched. ===== */
  function mgUp(el, sel) { for (var e = el; e && e.nodeType === 1; e = e.parentNode) { if (e.matches && e.matches(sel)) return e; } return null; }
  function mgGallery(fig) {
    var s = fig.querySelectorAll('.dd-gal__s'), good = 0, i;
    for (i = 0; i < s.length; i++) if (!s[i].getAttribute('data-dd-miss')) good++;
    var d = fig.querySelectorAll('.dd-gal__dot'); for (i = 0; i < d.length; i++) d[i].style.display = i < good ? '' : 'none';
    var cm = fig.querySelector('.dd-gal__cam b'); if (cm) cm.textContent = good; var h = fig.querySelector('.dd-gal__h'); if (h) h.textContent = h.textContent.replace(/^\d+ pictures?/, good + (good === 1 ? ' picture' : ' pictures'));
    if (!good) fig.style.display = 'none';
  }
  function mgBad(el) {
    if (!el || el.__ddMiss) return; var t = el.tagName;
    if (t === 'SOURCE') el = el.parentNode; if (!el || el.__ddMiss) return; t = el.tagName; el.__ddMiss = 1;
    if (t === 'IMG') {
      var s = mgUp(el, '.dd-gal__s');
      if (s) { s.setAttribute('data-dd-miss', '1'); s.style.display = 'none'; var g = mgUp(s, 'figure'); if (g) mgGallery(g); }
      else el.style.display = 'none';
    } else if (t === 'VIDEO') { var w = mgUp(el, 'figure.dd-v') || el; w.style.display = 'none'; }
  }
  function mgSweep() {
    var roots = [doc], h = doc.getElementById('ddtv-experience'); if (h && h.shadowRoot) roots.push(h.shadowRoot);
    for (var r = 0; r < roots.length; r++) {
      var R = roots[r]; if (!R.__ddMg) { R.__ddMg = 1; R.addEventListener('error', function (ev) { var x = ev.target; if (x && (x.tagName === 'IMG' || x.tagName === 'SOURCE' || x.tagName === 'VIDEO')) mgBad(x); }, true); }
      var im = R.querySelectorAll('img'), k;
      for (k = 0; k < im.length; k++) if (im[k].complete && im[k].naturalWidth === 0 && (im[k].getAttribute('src') || '').indexOf('data:') !== 0 && (im[k].getAttribute('src') || '') !== '' && !im[k].__ddMiss) mgBad(im[k]);
      var vd = R.querySelectorAll('video');
      for (k = 0; k < vd.length; k++) if (vd[k].error || (vd[k].networkState === 3 && vd[k].readyState === 0 && vd[k].currentSrc)) mgBad(vd[k]);
    }
  }
  function stdHome() {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var top = stdTop(); if (!top) return; var bar = top.querySelector('#bdp-bar,#bp-bar') || doc.getElementById('bdp-bar') || doc.getElementById('bp-bar'); if (!bar) return;
    if (!doc.getElementById('ddhome-css')) {
      var st = doc.createElement('style'); st.id = 'ddhome-css';
      st.textContent = '#bdp-bar a.bdp-home,#bp-bar a.bdp-home{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:27px;padding:0 10px;border-radius:8px;font-weight:600;background:var(--lime);border-color:var(--lime);color:#2C2A1E!important}#bdp-bar a.bdp-home svg,#bp-bar a.bdp-home svg{width:18px;height:18px}.dd-title[data-dd-home]{cursor:pointer}.dd-title[data-dd-home]:hover{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:6px}';
      doc.head.appendChild(st);
    }
    if (!bar.querySelector('.bdp-home')) {
      var h = doc.createElement('a'); h.className = 'bdp-home'; h.href = '#' + top.id; h.setAttribute('data-dd-home', '1'); h.setAttribute('aria-label', 'Back to Overview: the start of the Interactive View');
      h.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 11.4L12 4.2l8.4 7.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.2 10v9h4.1v-5.2h3.4V19h4.1v-9" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      h.innerHTML += '<span>Back to Overview</span>'; bar.insertBefore(h, bar.firstChild);
      var up = bar.querySelector('.bdp-up,.bp-up'); if (up) { up.textContent = '\u2191 Top'; h.style.setProperty('color', getComputedStyle(up).color, 'important'); }
    }
    var t = top.querySelector('.dd-title');
    if (t && !t.hasAttribute('data-dd-home')) {
      t.setAttribute('data-dd-home', '1'); t.setAttribute('role', 'link'); t.setAttribute('tabindex', '0'); t.title = 'Open the Interactive View';
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); t.click(); } });
    }
  }
  function stdLive(force) {
    try { stdHome(); } catch (e) { /* the Home icon is an extra */ }
    try { mgSweep(); } catch (e) { /* the guard is an extra */ }
    try { stdOrder(); } catch (e) { /* the order card is an extra */ }
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;   /* Revision 17: the Standard Module's live layer works only while it is open */
    var top = stdTop(); if (!top || !A || !A.art || !A.pick) return;
    if (!top.__ddw) { top.__ddw = 1; top.addEventListener('click', stdClick); doc.addEventListener('change', stdAdvance, true); }
    top.classList.add('dd-live');
    var sig = JSON.stringify(readShop()) + '|' + stdFam;
    if (!force && sig === stdSig && top.__ddd) return; stdSig = sig; top.__ddd = 1;
    var a = top.querySelectorAll('[data-dd-art]'), i, h;
    for (i = 0; i < a.length; i++) { try { h = A.art(a[i].getAttribute('data-dd-art')); } catch (e) { h = ''; } if (h) { a[i].innerHTML = h; a[i].classList.add('on'); } }
    var p = top.querySelectorAll('[data-dd-pick]');
    for (i = 0; i < p.length; i++) { try { h = A.pick(p[i].getAttribute('data-dd-pick'), { fam: stdFam }); } catch (e) { h = ''; } if (h) { p[i].innerHTML = h; p[i].classList.add('on'); } }
  }
  function setNative(r, k) {
    var sel = selectFor(r); if (!sel) return false;
    for (var i = 0; i < sel.options.length; i++) if (shopKey(r, txt(sel.options[i])) === k && !sel.options[i].disabled) { if (sel.selectedIndex !== i) { sel.selectedIndex = i; fire(sel, 'input'); fire(sel, 'change'); } return true; }
    return false;
  }
  function stdOff() { var b = doc.getElementById('bdp-bar'); return (b ? b.offsetHeight : 0) + 18; }
  function stdScrollTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + (global.pageYOffset || 0) - stdOff(); try { global.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } catch (e) { global.scrollTo(0, Math.max(0, y)); } }
  function stdOpen(el) { for (var e = el; e && e !== doc.body; e = e.parentNode) if (e.tagName === 'DETAILS') e.open = true;
    if (el && el.classList && el.classList.contains('bdp-tw')) { var dd = el.querySelector(':scope > details'); if (dd) dd.open = true; } }   // Revision 07: a preview card (film or photograph) sits outside its section; opening the card's id opens the section below it
  function stdJump(id) { var el = doc.getElementById(id); if (!el) return; stdOpen(el); stdScrollTo(el); stdHit(el); }
  function stdHit(el) { el.classList.add('dd-hit'); clearTimeout(el.__hit); el.__hit = setTimeout(function () { el.classList.remove('dd-hit'); }, 1700); }
  function stdClick(e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-pk],[data-dd-jump],[data-dd-top],[data-dd-compact],[data-dd-home],[data-dd-yt]') : null; if (!t) return;
    if (t.hasAttribute('data-dd-jump')) { e.preventDefault(); stdJump(t.getAttribute('data-dd-jump')); return; }
    if (t.hasAttribute('data-dd-top')) { e.preventDefault(); stdScrollTo(doc.getElementById('bdp-top-head')); return; }
    if (t.hasAttribute('data-dd-compact')) { e.preventDefault(); tvOn(); return; }
    if (t.hasAttribute('data-dd-home')) { e.preventDefault(); tvOn(); try { if (A && A.go) A.go({ k: 'home' }); } catch (er) { /* the television stays where it is */ } return; }
    if (t.hasAttribute('data-dd-yt')) {   // Revision 07: the full film loads only now, in the privacy-enhanced player; the plain YouTube link stays under it in case the shop blocks embedded players
      e.preventDefault(); var yid = t.getAttribute('data-dd-yt'), yb = doc.createElement('div'); yb.className = 'bdp-ytp';
      yb.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yid + '?autoplay=1&rel=0&playsinline=1" title="Botanic Dual Plush: the full film" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=' + yid + '" target="_blank" rel="noopener">Open the film on YouTube</a>';
      t.parentNode.replaceChild(yb, t); return;
    }
    var r = t.getAttribute('data-pk'), k = t.getAttribute('data-k');
    if (r === 'fam') { stdFam = k; stdLive(true); return; }
    if (setNative(r, k)) schedule();
  }
  /* the customer opens a dropdown beside the text: the topic of that choice comes into view, open, and answers the choice being made */
  function stdFocus(e) {
    if (!doc.documentElement.classList.contains('ddtv-classic')) return;
    var o = e.target && e.target.closest ? e.target.closest('.details-product-option') : null; if (!o || !stdTop()) return;
    var t = txt(o.querySelector('.details-product-option__title, .product-details-module__title, legend, label.form-control__label'));
    for (var r in ROLE) if (ROLE[r].test(t)) {
      var el = doc.getElementById(STD_SEC[r]); if (!el) return;
      if (stdFocus.r === r && Date.now() - stdFocus.t < 1500) return; stdFocus.r = r; stdFocus.t = Date.now();
      stdOpen(el); var rc = el.getBoundingClientRect(), vh = global.innerHeight || 800;
      if (rc.top < stdOff() - 4 || rc.top > vh * 0.4) stdScrollTo(el);
      stdHit(el); return;
    }
  }
  function galScan() { var g = doc.querySelectorAll('.dd-gal:not([data-ddg])'); for (var i = 0; i < g.length; i++) { try { galWire(g[i]); } catch (e) { g[i].setAttribute('data-ddg', 'x'); } } }

  /* ?ddtv=debug (kept for the tab, ?ddtv=nodebug ends it): a small read-out in the corner with what the page is doing, for a screenshot from a device that cannot be inspected */
  (function debugPanel() {
    var q = global.location.search, on = false;
    try { if (/[?&]ddtv=debug\b/.test(q)) global.sessionStorage.setItem('ddtvDebug', '1'); if (/[?&]ddtv=nodebug\b/.test(q)) global.sessionStorage.removeItem('ddtvDebug'); on = global.sessionStorage.getItem('ddtvDebug') === '1'; } catch (e) { on = /[?&]ddtv=debug\b/.test(q); }
    if (!on) return;
    var b = doc.createElement('pre'); b.id = 'ddtv-debug';
    b.setAttribute('style', 'position:fixed;left:6px;bottom:6px;z-index:2147483647;margin:0;padding:6px 8px;max-width:94vw;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.35 Menlo,monospace;white-space:pre-wrap;pointer-events:none;border-radius:6px');
    var vis = function (sel) { var e = doc.querySelector(sel); if (!e) return '-'; var r = e.getBoundingClientRect(), cs = global.getComputedStyle(e); return (r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.opacity !== '0') ? 'SHOWN ' + Math.round(r.height) : 'hidden'; };
    setInterval(function () {
      if (!b.parentNode) (doc.body || doc.documentElement).appendChild(b);
      var f = doc.getElementById('ddtv-font'), pc = doc.getElementById('ddtv-page-css'), e = doc.getElementById('ddtv-early'), h = doc.getElementById('ddtv-experience');
      b.textContent = 'ddtv ' + (CFG.version || 'dev') + '  t=' + Math.round(global.performance ? global.performance.now() : 0) + ' ms  ' + global.innerWidth + 'x' + global.innerHeight + ' screen ' + (global.screen && global.screen.width) + 'x' + (global.screen && global.screen.height) + '\n' +
        'html: ' + doc.documentElement.className.replace(/\s+/g, ' ') + '\n' +
        'page css: ' + (pc ? (pc.sheet ? pc.sheet.cssRules.length + ' rules' : 'NO SHEET') : 'MISSING') + '  in force: ' + (infoBox ? inForce() : 'n/a') + '  adopted: ' + adopted + '  inline: ' + fallback + '  early: ' + (e ? 'yes' : 'no') + '\n' +
        'font link: ' + (f ? 'media=' + f.media + (f.sheet ? ' loaded' : ' loading') : 'none') + '  fonts: ' + (doc.fonts ? doc.fonts.status : '?') + '\n' +
        'top row: ' + vis('.product-details__top') + '   title: ' + vis('.product-details__product-title') + '\n' +
        'sidebar: ' + vis('.product-details__sidebar') + '   description: ' + vis('.product-details__description') + '\n' +
        'host: ' + (h ? Math.round(h.getBoundingClientRect().height) : 'none') + '  A: ' + (A ? 'set' : 'null') + '  view: ' + (A && A.S ? A.S.view : '-') + '  hidden: ' + doc.hidden;
    }, 700);
  })();

  global.DDTVX = {
    version: CFG.version || 'dev', mount: mount, unmount: unmount, pull: pull, push: push,
    state: function () { return { shop: readShop(), tv: A ? ROLES.reduce(function (o, r) { o[r] = tvKey(r, A.S); return o; }, {}) : null, price: priceTexts(), mounted: !!host } },
    _test: { shopKey: shopKey, onPage: onPage, isPhone: isPhone, currentProductId: currentProductId }
  };
})(window, document);
/* Botanic Dual Plush Experience: ANALYTICS PROPOSAL LAYER (docs/ANALYTICS.md).
   OFF by default. Nothing leaves the page unless BOTH are true:
     1. the owner switches it on: window.__ddtvAnalytics = true (set in the approved site code, not here), and
     2. the visitor has accepted analytics in Ecwid's own consent banner (Ecwid.getTrackingConsent()).
   Then events go to window.dataLayer only (no new script, no new vendor). Until then they are kept in memory
   (window.__ddtvEvents, last 200) for testing. Never sent: body measurements, health information, names, e-mails.
   Never duplicated: Ecwid's own add_to_cart / begin_checkout / purchase stay Ecwid's; the television sends no bag,
   checkout or purchase event of its own. Names follow the package's proposed map (08 Experience Analytics).
   A tracking failure never blocks browsing or buying: every call is wrapped, nothing here is in the selection path. */
(function (w, d) {
  'use strict';
  if (w.__ddtvA) return; w.__ddtvA = 1;
  var Q = w.__ddtvEvents = w.__ddtvEvents || [], last = '', lastT = 0;
  function consent() {
    try { var c = w.Ecwid && w.Ecwid.getTrackingConsent && w.Ecwid.getTrackingConsent(); return !!(c && /ACCEPTED|ANALYTICS/i.test(String(c.userResponse || ''))); } catch (e) { return false; }
  }
  function send(name, p) {
    var o = { event: name, ddtv_model: 'botanic-dual-plush', ddtv_version: '8565896453' };
    for (var k in p) if (p[k] != null && p[k] !== '') o[k] = String(p[k]).slice(0, 80);
    var sig = JSON.stringify(o), t = Date.now(); if (sig === last && t - lastT < 800) return; last = sig; lastT = t;   // one tap, one event
    Q.push(o); if (Q.length > 200) Q.shift();
    if (w.__ddtvAnalytics === true && consent()) { (w.dataLayer = w.dataLayer || []).push(o); }
  }
  w.__ddtvTrack = send;
  var STEP = ['size', 'depth', 'firmness', 'cover', 'review'];   // Revision 01: four steps (Covers holds fabric + Cover Finish) and the review
  var done = '';
  function choice(group, action) {   // the option group and the action only: never the value chosen
    send('ddtv_selection_change', { ddtv_option_group: group, ddtv_action: action });
    if (action !== 'confirm') return;
    setTimeout(function () {   // all five chosen: report completion once for each distinct configuration
      try { var t = w.DDTVX.state().tv, sig = t && JSON.stringify(t); if (!t) return;
        for (var k in t) if (t[k] == null) return;
        if (sig !== done) { done = sig; send('ddtv_configuration_complete', { ddtv_status: 'complete' }); } } catch (e) {}
    }, 1600);
  }
  (function opened(n) {   // the television was built on this page
    if (d.getElementById('ddtv-experience')) return send('ddtv_open', { ddtv_surface: 'tv' });
    if (n < 40) setTimeout(function () { opened(n + 1); }, 750);
  })(0);
  d.addEventListener('click', function (e) { try { track(e); } catch (x) { /* analytics never breaks the page */ } }, true);
  function track(e) {
    var path = e.composedPath ? e.composedPath() : [], host = null, el = null, i;
    for (i = 0; i < path.length; i++) { var n = path[i]; if (!el && n.getAttribute && n.closest) { el = n.closest('[data-ch],[data-pn],[data-goto],[data-go],[data-firm],[data-fconfirm],[data-confirm],[data-size],[data-depth],[data-cover],[data-finish],[data-view],[data-mgz],[data-playfull],[data-bag],[data-checkout]'); }
      if (n.id === 'ddtv-experience' || (n.host && n.host.id === 'ddtv-experience')) { host = n; break; } }
    if (!host) { for (i = 0; i < path.length; i++) if (path[i].nodeType === 11 && path[i].host && /ddtv/i.test(path[i].host.id || '')) host = path[i]; }
    if (!host || !el) return;
    var ds = el.dataset || {}, root = host.shadowRoot || host.host && host.host.shadowRoot || null, cur = root && root.querySelector('[data-ch][aria-current="true"]'), S = { ch: cur ? cur.getAttribute('data-ch') : '' };
    var cc = el.getAttribute('data-cc') === '1';   // the second tap on the chosen card confirms it
    var inNav = !!(el.closest && el.closest('#chbar'));
    if (ds.ch != null) send('ddtv_topic_view', { ddtv_topic: ds.ch });
    else if (ds.goto != null) send('ddtv_topic_view', { ddtv_topic: ds.goto.split('/')[0], ddtv_subtopic: ds.goto });
    else if (ds.pn != null) { if (S.ch) send('ddtv_topic_view', { ddtv_topic: S.ch, ddtv_subtopic: S.ch + '/' + ds.pn }); else send('ddtv_guidance_use', { ddtv_guidance: ds.pn }); }
    else if (ds.bag != null || ds.checkout != null) send('ddtv_purchase_handoff', { ddtv_action: ds.checkout != null ? 'checkout_tap' : 'bag_tap' });   // a hand-off to Ecwid's own button, not a conversion
    else if (ds.go != null) { if (STEP[+ds.go] === 'review') send('ddtv_review_view', { ddtv_surface: 'tv' }); if (!inNav && S.ch) send('ddtv_context_link', { ddtv_topic: S.ch, ddtv_option_group: STEP[+ds.go] || ds.go }); else send('ddtv_topic_view', { ddtv_topic: 'step', ddtv_subtopic: STEP[+ds.go] || ds.go }); }
    else if (ds.fconfirm != null || ds.confirm != null) choice(ds.confirm || 'firmness', 'confirm');
    else if (ds.firm != null) choice('firmness', cc ? 'confirm' : 'pick');
    else if (ds.finish != null) choice('finish', cc ? 'confirm' : 'pick');
    else if (ds.depth != null || ds.cover != null || ds.size != null) choice(ds.depth != null ? 'depth' : ds.cover != null ? 'cover' : 'size', cc ? 'confirm' : 'pick');
    else if (ds.view != null) send('ddtv_path_switch', { ddtv_path: ds.view });
    else if (ds.mgz != null) send('ddtv_media_engagement', { ddtv_media: 'gallery', ddtv_topic: S.ch || '' });
    else if (ds.playfull != null) send('ddtv_media_engagement', { ddtv_media: 'film', ddtv_milestone: 'start', ddtv_topic: S.ch || 'discover' });
  }
})(window, document);
