/* Click statistics: reports the names below as events to GoatCounter. Page visits
   are counted separately, by the GoatCounter script in overrides/main.html. */
(function () {
  const PROFILES = {
    "orcid.org": "click-orcid",
    "www.linkedin.com": "click-linkedin",
    "bsky.app": "click-bluesky"
  };
  // Page addresses without the language, so all three languages count together.
  const PAGES = {
    "/statistics/freq/": "click-blog-frequentists",
    "/statistics/bayesian/": "click-blog-bayesian",
    "/builtThisWeb/": "click-blog-thisweb",
    "/tools/": "click-tools"
  };
  const sent = new Set();

  // Sends only the name, once per page view. Does nothing if GoatCounter is blocked.
  window.countEvent = function (name) {
    if (sent.has(name) || !window.goatcounter || !window.goatcounter.count) return;
    sent.add(name);
    window.goatcounter.count({ path: name, title: name, event: true });
  };

  const page = (path) => path.replace(/^\/(zh|de)\//, "/");

  function nameOf(link) {
    if (link.host !== location.host) return PROFILES[link.host];
    // Headings and the language menu lead to the same page: not a visit from elsewhere.
    if (page(link.pathname) !== page(location.pathname)) return PAGES[page(link.pathname)];
  }

  function onClick(event) {
    const link = event.target.closest("a[href]");
    const name = link && event.button !== 2 && nameOf(link);
    if (name) window.countEvent(name);
  }
  document.addEventListener("click", onClick);
  document.addEventListener("auxclick", onClick);  // middle click opens a new tab
})();
