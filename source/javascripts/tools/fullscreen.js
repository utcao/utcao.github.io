/* Shared by the clock and the timer: shows one part of a card on the full screen. */
window.setUpFullscreen = function (stage, button, labels) {
  let wakeLock = null;

  // Keeps the screen on where the browser allows it.
  async function keepAwake() {
    try {
      const lock = await navigator.wakeLock.request("screen");
      if (stage.classList.contains("is-full")) wakeLock = lock;
      else lock.release();
    } catch (error) { /* not supported or refused: the screen may turn off */ }
  }

  function update(full) {
    stage.classList.toggle("is-full", full);
    button.textContent = full ? labels.exit : labels.enter;
    if (full) keepAwake();
    else if (wakeLock) { wakeLock.release(); wakeLock = null; }
  }

  function leave() {
    if (document.fullscreenElement) document.exitFullscreen();
    update(false);
  }

  button.textContent = labels.enter;
  button.addEventListener("click", function () {
    if (stage.classList.contains("is-full")) return leave();
    update(true);
    // iPhones can't do this for web pages; there the stage only fills the browser window.
    if (stage.requestFullscreen) stage.requestFullscreen().catch(function () {});
  });
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement) update(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && stage.classList.contains("is-full")) leave();
  });
  // The browser drops the lock when the tab is hidden.
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && stage.classList.contains("is-full")) keepAwake();
  });
};
