/* Minimal Light Homepage Interactions: Theme Toggle, Blog Filter, Scroll Spy */
(function () {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("ql_theme") || "light";
  root.setAttribute("data-theme", savedTheme);

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ql_theme", next);
  });

  // Blog category filter
  const filters = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll(".post-row");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      filters.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-filter");
      rows.forEach((r) => {
        const cats = (r.getAttribute("data-cat") || "").split(",");
        r.classList.toggle("hidden", target !== "all" && !cats.includes(target));
      });
    });
  });

  // Active sidebar nav on scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAs = document.querySelectorAll(".side-nav a");
  if (sections.length && navAs.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            navAs.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
            );
          }
        });
      },
      { rootMargin: "-15% 0px -65% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
  }
})();
