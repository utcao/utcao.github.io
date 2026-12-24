/* Picks a random logo for each visit and keeps it while the browser tab is open.
   Called by overrides/partials/logo.html. Pictures: images/logos/<name>.svg */
window.showLogo = function (image) {
  const NAMES = ["dna", "sheep", "fly", "dice", "bell-curve", "ripple", "muscle", "microscope"];
  try {
    let name = sessionStorage.getItem("logo");
    if (!NAMES.includes(name)) {
      name = NAMES[Math.floor(Math.random() * NAMES.length)];
      sessionStorage.setItem("logo", name);
    }
    image.src = image.src.replace("dna.svg", name + ".svg");
  } catch (error) { /* storage is blocked: the DNA logo stays */ }
};
