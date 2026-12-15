if (document.querySelector("[role=tab]")) {

      const t = [...document.querySelectorAll("[role=tab]")];
      function pick(n) {
        t.forEach((b, i) => {
          b.setAttribute("aria-selected", i == n);
          b.tabIndex = i == n ? 0 : -1;
          document.getElementById("p" + i).hidden = i != n;
        });
      }
      t.forEach((b, i) => {
        b.onclick = () => pick(i);
        b.onkeydown = (e) => {
          const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
          if (d) {
            const n = (i + d + t.length) % t.length;
            pick(n);
            t[n].focus();
          }
        };
      });
      pick(0);
    
}

      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const io = new IntersectionObserver((es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target;
            io.unobserve(el);
            el.animate(
              [
                { opacity: 0, translate: "0 30px" },
                { opacity: 1, translate: "0 0" },
              ],
              {
                duration: 600,
                easing: "ease-out",
                fill: "backwards",
                delay: el.matches(".box")
                  ? [...el.parentNode.children].indexOf(el) * 120
                  : 0,
              },
            );
          }),
        );
        document
          .querySelectorAll("section h2,.lead,.box,.heritage,footer>div")
          .forEach((x) => io.observe(x));
        document.querySelectorAll(".btn,.tabs button").forEach((b) =>
          b.addEventListener("click", (e) => {
            const r = b.getBoundingClientRect(),
              x = e.clientX || r.left + r.width / 2,
              y = e.clientY || r.top + r.height / 2;
            for (let i = 0; i < 8; i++) {
              const h = document.createElement("span"),
                a = (i * Math.PI) / 4;
              h.textContent = "♥✿✦"[i % 3];
              h.setAttribute("aria-hidden", "true");
              h.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:9;pointer-events:none;color:${["#f7a8c4", "#9EAAE6", "#ADD8E6"][i % 3]}`;
              document.body.append(h);
              h.animate(
                [
                  { translate: "-50% -50%", opacity: 1 },
                  {
                    translate: `${Math.cos(a) * 55}px ${Math.sin(a) * 55}px`,
                    rotate: "120deg",
                    opacity: 0,
                  },
                ],
                { duration: 700, easing: "ease-out" },
              ).onfinish = () => h.remove();
            }
          }),
        );
      }
    

      {
        const nav = document.querySelector("nav"),
          bar = document.querySelector(".tabs"),
          tb = bar ? [...bar.children] : [],
          media = document.getElementById("media");
        const size = () =>
          document.documentElement.style.setProperty(
            "--nav",
            nav.offsetHeight + "px",
          );
        size();
        addEventListener("resize", size);
        document.fonts.ready.then(size);
        tb.forEach((b) =>
          b.addEventListener("click", () => {
            if (!matchMedia("(max-width:700px)").matches) return;
            const d =
              document
                .querySelector(".panel:not([hidden])")
                .getBoundingClientRect().top -
              bar.getBoundingClientRect().bottom;
            if (d < 0) scrollBy({ top: d });
          }),
        );
        let x, y;
        media?.addEventListener(
          "touchstart",
          (e) => {
            x = e.touches[0].clientX;
            y = e.touches[0].clientY;
          },
          { passive: true },
        );
        media?.addEventListener(
          "touchend",
          (e) => {
            const dx = e.changedTouches[0].clientX - x,
              dy = e.changedTouches[0].clientY - y;
            if (Math.abs(dx) < 60 || Math.abs(dx) < 2 * Math.abs(dy)) return;
            const next =
              tb[
                tb.findIndex((b) => b.getAttribute("aria-selected") == "true") +
                  (dx < 0 ? 1 : -1)
              ];
            if (next) next.click();
          },
          { passive: true },
        );
      }
    