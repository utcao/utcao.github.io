/* Tools page: puts the title and introduction on one line, with a button that
   shows or hides the left panel. The panel is hidden at first. */
(function () {
  const TEXT = {
    en: ["Show menu", "Hide menu"],
    zh: ["显示菜单", "隐藏菜单"],
    de: ["Menü einblenden", "Menü ausblenden"]
  };
  const panel = document.querySelector(".md-sidebar--primary");
  const heading = document.querySelector(".md-content h1");
  if (!panel || !heading || !document.querySelector(".tool-grid")) return;

  const [show, hide] = TEXT[document.documentElement.lang.slice(0, 2)] || TEXT.en;
  const menu = panel.querySelector(".md-nav--primary");
  const wide = window.matchMedia("(min-width: 76.25em)");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "tool-menu-button";

  function update() {
    const label = panel.hidden ? show : hide;
    button.textContent = panel.hidden ? "☰" : "✕";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-expanded", String(!panel.hidden));
    // The theme's "lifted" style lists only the current section. Without it, the
    // panel lists the whole site. Smaller screens keep the theme's own menu.
    menu.classList.toggle("md-nav--lifted", panel.hidden || !wide.matches);
  }
  button.addEventListener("click", function () {
    panel.hidden = !panel.hidden;
    update();
  });
  wide.addEventListener("change", update);

  const head = document.createElement("div");
  head.className = "tool-head";
  const introduction = heading.nextElementSibling;
  heading.before(head);
  head.append(button, heading, introduction);
  update();
})();
