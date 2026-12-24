/* BMI calculator. Fills every <section data-tool="bmi"> on the page. */
(function () {
  // Lowest BMI of "normal", "overweight" and "obese" for adults.
  // who: World Health Organization; china: Chinese standard WS/T 428-2013.
  const LIMITS = { who: [18.5, 25, 30], china: [18.5, 24, 28] };

  const TEXT = {
    en: {
      title: "BMI calculator", height: "Height (cm)", weight: "Weight (kg)",
      standard: "Standard", who: "WHO", china: "China",
      groups: ["Underweight", "Normal weight", "Overweight", "Obese"],
      range: "Enter a height of 100–250 cm and a weight of 20–400 kg.",
      note: "For adults, as a rough guide only. Not medical advice."
    },
    zh: {
      title: "BMI 计算器", height: "身高（厘米）", weight: "体重（公斤）",
      standard: "标准", who: "世界卫生组织", china: "中国",
      groups: ["体重过低", "体重正常", "超重", "肥胖"],
      range: "请输入 100–250 厘米的身高和 20–400 公斤的体重。",
      note: "仅供成年人参考，不构成医疗建议。"
    },
    de: {
      title: "BMI-Rechner", height: "Größe (cm)", weight: "Gewicht (kg)",
      standard: "Standard", who: "WHO", china: "China",
      groups: ["Untergewicht", "Normalgewicht", "Übergewicht", "Adipositas"],
      range: "Bitte eine Größe von 100–250 cm und ein Gewicht von 20–400 kg eingeben.",
      note: "Nur zur Orientierung für Erwachsene, keine medizinische Beratung."
    }
  };

  // Rounded first, so the group always matches the number shown.
  function calculate(cm, kg, standard) {
    const bmi = Math.round((kg / (cm / 100) ** 2) * 10) / 10;
    return { bmi: bmi, group: LIMITS[standard].filter((limit) => bmi >= limit).length };
  }

  function start(card) {
    const lang = document.documentElement.lang.slice(0, 2);
    const t = TEXT[lang] || TEXT.en;
    card.innerHTML = `
      <h2>${t.title}</h2>
      <label>${t.height}<input name="height" type="number" min="100" max="250" step="any" inputmode="decimal"></label>
      <label>${t.weight}<input name="weight" type="number" min="20" max="400" step="any" inputmode="decimal"></label>
      <label>${t.standard}<select name="standard">
        <option value="who">${t.who}</option>
        <option value="china">${t.china}</option>
      </select></label>
      <p class="tool-result" aria-live="polite"></p>
      <p class="tool-note">${t.note}</p>`;

    const height = card.querySelector("[name=height]");
    const weight = card.querySelector("[name=weight]");
    const standard = card.querySelector("[name=standard]");
    const result = card.querySelector(".tool-result");
    standard.value = lang === "zh" ? "china" : "who";

    function show() {
      const cm = Number(height.value);
      const kg = Number(weight.value);
      if (!height.value || !weight.value) {
        result.textContent = "";
      } else if (cm < 100 || cm > 250 || kg < 20 || kg > 400) {
        result.textContent = t.range;
      } else {
        const r = calculate(cm, kg, standard.value);
        const number = r.bmi.toLocaleString(lang, { minimumFractionDigits: 1 });
        result.textContent = `BMI ${number} · ${t.groups[r.group]}`;
        window.countEvent("use-bmi");  // only that it was used, never the numbers
      }
    }
    // "change" waits until a field is left, so half-typed numbers show no warning.
    [height, weight, standard].forEach((field) => field.addEventListener("change", show));
  }

  document.querySelectorAll('[data-tool="bmi"]').forEach(start);
})();
