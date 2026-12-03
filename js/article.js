/* Shared Blog Post Theme & Sticky TOC Highlighter */
(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("ql_theme") || "light";
  root.setAttribute("data-theme", saved);

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("ql_theme", next);
  });

  // EN / 中文 switch (only on posts that ship both languages)
  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-lang") === "zh" ? "en" : "zh";
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next === "zh" ? "zh-CN" : "en");
    try { localStorage.setItem("ql_lang", next); } catch (e) {}
    const url = new URL(location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    }
  });

  const links = document.querySelectorAll(".toc-list a");
  const headings = Array.from(links)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (headings.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            links.forEach((a) =>
              a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
            );
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    headings.forEach((h) => obs.observe(h));
  }
})();
