/* Nepal Yoga — Navigation */
/* Sticky header, mobile menu, dropdowns, active-state scroll spy */

NY.nav = function () {
  const h = document.getElementById("hdr");
  const n = document.getElementById("nav");
  const b = document.getElementById("burger");

  if (!h || !n || !b) return;

  const on = () =>
    h.classList.toggle("solid", scrollY > 40 || h.classList.contains("menu"));
  on();
  addEventListener("scroll", on, { passive: true });

  const close = () => {
    n.classList.remove("open");
    h.classList.remove("menu");
    b.setAttribute("aria-expanded", "false");
    on();
  };

  b.onclick = () => {
    const o = n.classList.toggle("open");
    h.classList.toggle("menu", o);
    b.setAttribute("aria-expanded", String(o));
    on();
  };

  const mob = matchMedia("(max-width:960px)");
  const isHomepage = Boolean(h.closest(".home-page"));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  n.querySelectorAll(".dd-btn").forEach((d) => {
    d.onclick = (e) => {
      if (mob.matches && isHomepage) {
        location.hash = d.nextElementSibling.querySelector("a").hash;
        return;
      }
      if (mob.matches) {
        e.preventDefault();
        const p = d.parentElement;
        const o = p.classList.toggle("open");
        d.setAttribute("aria-expanded", String(o));
        const dd = p.querySelector(".dd");
        if (dd) {
          dd.style.display = o ? "block" : "none";
        }
        return;
      }
      const p = d.parentElement;
      const o = p.classList.toggle("open");
      d.setAttribute("aria-expanded", String(o));
      // close sibling dropdowns
      n.querySelectorAll(".has-dd.open").forEach((sib) => {
        if (sib !== p) {
          sib.classList.remove("open");
          const sibBtn = sib.querySelector(".dd-btn");
          if (sibBtn) sibBtn.setAttribute("aria-expanded", "false");
        }
      });
    };
  });

  const items = [
    ...n.querySelectorAll(":scope > ul > li")
  ]
    .filter((li) => li.querySelector("a"))
    .map((li) => ({
      el: li.querySelector(".dd-btn, a"),
      id: li.querySelector("a").getAttribute("href").slice(1)
    }));

  const spy = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const active = items.find((x) => x.id === e.target.id);
        items.forEach((x) => x.el.classList.toggle("active", x === active));
        if (active && isHomepage && mob.matches) {
          n.scrollTo({
            left: active.el.getBoundingClientRect().left - n.getBoundingClientRect().left + n.scrollLeft - 24,
            behavior: reducedMotion.matches ? "auto" : "smooth"
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  items.forEach((x) => {
    const t = document.getElementById(x.id);
    t && spy.observe(t);
  });

  document.addEventListener("click", (e) => {
    if (!n.contains(e.target)) {
      n.querySelectorAll(".has-dd.open").forEach((dd) => {
        dd.classList.remove("open");
        const btn = dd.querySelector(".dd-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
};
