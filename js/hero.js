/* A lightbox sign on a dark street: its letters switch on one by one as you scroll (right to left),
   with a short flicker, then a plotter line traces the cut around it. */
(() => {
  const sign = document.querySelector("[data-sign]");
  if (!sign) return;
  const letters = [...sign.querySelectorAll(".l")];
  const cut = sign.querySelector("[data-cut]");
  const sub = sign.querySelector("[data-sub]");
  const stage = document.querySelector(".hero__stage");
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const N = letters.length;
  window.HERO = {
    update(p, raw, t = 0) {
      letters.forEach((el, i) => {
        const start = 0.04 + (i / N) * 0.46;
        let on = ease((p - start) / 0.07);
        // a neon-tube flicker while the letter is warming up
        if (on > 0.05 && on < 0.95) on *= 0.55 + 0.45 * Math.abs(Math.sin(t / 37 + i * 1.7));
        el.style.setProperty("--on", on.toFixed(3));
      });
      const s = ease((p - 0.54) / 0.1);
      sub.style.setProperty("--on", s.toFixed(3));
      cut.style.strokeDashoffset = (1 - ease((p - 0.6) / 0.3)).toFixed(3);
      stage.style.setProperty("--lit", ease((p - 0.05) / 0.6).toFixed(3));
    },
  };
  window.HERO.update(0);
})();
