/* Clock. Fills every <section data-tool="clock"> on the page. */
(function () {
  const TEXT = {
    en: { title: "Clock", enter: "Full screen", exit: "Exit full screen" },
    zh: { title: "时钟", enter: "全屏", exit: "退出全屏" },
    de: { title: "Uhr", enter: "Vollbild", exit: "Vollbild beenden" }
  };

  function start(card) {
    const lang = document.documentElement.lang.slice(0, 2);
    const t = TEXT[lang] || TEXT.en;
    card.innerHTML = `
      <h2>${t.title}</h2>
      <div class="tool-stage">
        <div class="tool-time"></div>
        <div class="tool-date"></div>
        <div class="tool-buttons"><button type="button" class="md-button" name="full"></button></div>
      </div>`;
    const time = card.querySelector(".tool-time");
    const date = card.querySelector(".tool-date");
    const two = (number) => String(number).padStart(2, "0");

    function tick() {
      const now = new Date();
      time.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()].map(two).join(":");
      date.textContent = now.toLocaleDateString(lang === "en" ? "en-GB" : lang,
        { weekday: "long", year: "numeric", month: "long", day: "numeric" });
      setTimeout(tick, 1000 - now.getMilliseconds());
    }
    tick();
    window.setUpFullscreen(card.querySelector(".tool-stage"), card.querySelector("[name=full]"), t);
  }

  document.querySelectorAll('[data-tool="clock"]').forEach(start);
})();
