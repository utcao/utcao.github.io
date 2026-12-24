/* Pomodoro-style countdown. Fills every <section data-tool="timer"> on the page. */
(function () {
  const MAX_MINUTES = 180;
  const TEXT = {
    en: {
      title: "Focus timer", presets: [[25, "Focus"], [5, "Break"], [15, "Long break"]],
      minutes: "Minutes (1–180)", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset",
      done: "Time is up", enter: "Full screen", exit: "Exit full screen"
    },
    zh: {
      title: "番茄钟", presets: [[25, "专注"], [5, "短休息"], [15, "长休息"]],
      minutes: "分钟（1–180）", start: "开始", pause: "暂停", resume: "继续", reset: "重置",
      done: "时间到", enter: "全屏", exit: "退出全屏"
    },
    de: {
      title: "Fokus-Timer", presets: [[25, "Fokus"], [5, "Pause"], [15, "Lange Pause"]],
      minutes: "Minuten (1–180)", start: "Start", pause: "Anhalten", resume: "Weiter", reset: "Zurücksetzen",
      done: "Die Zeit ist um", enter: "Vollbild", exit: "Vollbild beenden"
    }
  };

  // The sound is planned when the countdown starts, because browsers slow down
  // scripts in background tabs but still play planned sounds on time.
  function createAlarm() {
    let audio = null, tones = [], due = 0;
    function cancel() {
      tones.forEach((tone) => tone.stop());
      tones = [];
    }
    function plan(seconds) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      audio = audio || new Audio();
      audio.resume();
      cancel();
      due = audio.currentTime + seconds;
      tones = [0, 0.4, 0.8].map(function (offset) {
        const tone = audio.createOscillator();
        const volume = audio.createGain();
        tone.frequency.value = 880;
        volume.gain.value = 0.2;
        tone.connect(volume).connect(audio.destination);
        tone.start(due + offset);
        tone.stop(due + offset + 0.2);
        return tone;
      });
    }
    // After the computer slept, the planned sound is late: play it now.
    function ensure() {
      if (audio && audio.currentTime < due - 0.5) plan(0);
    }
    return { plan: plan, cancel: cancel, ensure: ensure };
  }

  function start(card) {
    const t = TEXT[document.documentElement.lang.slice(0, 2)] || TEXT.en;
    card.innerHTML = `
      <h2>${t.title}</h2>
      <div class="tool-stage">
        <div class="tool-time" role="timer"></div>
        <div class="tool-date" role="status"></div>
        <div class="tool-buttons">
          <button type="button" class="md-button md-button--primary" name="toggle"></button>
          <button type="button" class="md-button" name="reset">${t.reset}</button>
          <button type="button" class="md-button" name="full"></button>
        </div>
      </div>
      <div class="tool-buttons">${t.presets.map(([minutes, name]) =>
        `<button type="button" class="md-button" data-minutes="${minutes}">${name} ${minutes}</button>`).join("")}</div>
      <label>${t.minutes}<input name="minutes" type="number" min="1" max="${MAX_MINUTES}" step="1" value="25" inputmode="numeric"></label>`;

    const stage = card.querySelector(".tool-stage");
    const time = card.querySelector(".tool-time");
    const status = card.querySelector(".tool-date");
    const toggle = card.querySelector("[name=toggle]");
    const input = card.querySelector("[name=minutes]");
    const alarm = createAlarm();
    const pageTitle = document.title;
    let total = 25 * 60000;  // chosen length in milliseconds
    let left = total;        // time left while not running
    let end = 0;             // clock time at which a running countdown ends
    let ticker = null;       // set while running

    function show() {
      const seconds = Math.ceil(left / 1000);
      time.textContent = [Math.floor(seconds / 60), seconds % 60]
        .map((number) => String(number).padStart(2, "0")).join(":");
      const done = left === 0;
      status.textContent = done ? t.done : "";
      stage.classList.toggle("is-done", done);
      toggle.textContent = ticker ? t.pause : left < total && !done ? t.resume : t.start;
      document.title = ticker ? `${time.textContent} · ${t.title}` : done ? `${t.done} · ${t.title}` : pageTitle;
    }

    function halt() {
      clearInterval(ticker);
      ticker = null;
    }

    function tick() {
      left = Math.max(0, end - Date.now());
      if (left === 0) {
        halt();
        alarm.ensure();
      }
      show();
    }

    function reset() {
      halt();
      alarm.cancel();
      left = total;
      show();
    }

    function choose(minutes) {
      const valid = Math.min(MAX_MINUTES, Math.max(1, Math.round(minutes) || 25));
      input.value = valid;
      total = valid * 60000;
      reset();
    }

    toggle.addEventListener("click", function () {
      if (ticker) {
        left = Math.max(1, end - Date.now());
        halt();
        alarm.cancel();
      } else {
        if (left === 0) left = total;
        end = Date.now() + left;
        ticker = setInterval(tick, 200);
        alarm.plan(left / 1000);
        window.countEvent("use-timer");
      }
      show();
    });
    card.querySelector("[name=reset]").addEventListener("click", reset);
    input.addEventListener("change", () => choose(Number(input.value)));
    card.querySelectorAll("[data-minutes]").forEach((button) =>
      button.addEventListener("click", () => choose(Number(button.dataset.minutes))));
    window.setUpFullscreen(stage, card.querySelector("[name=full]"), t);
    show();
  }

  document.querySelectorAll('[data-tool="timer"]').forEach(start);
})();
