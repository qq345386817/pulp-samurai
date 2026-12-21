(function () {
  const STORAGE_KEY = "ps_theme_mode";
  const MODES = ["auto", "light", "dark"];
  const LABELS = {
    auto: "Auto",
    light: "Light",
    dark: "Dark"
  };
  const ICONS = {
    auto: "◐",
    light: "☀",
    dark: "☾"
  };

  function getSavedMode() {
    try {
      const m = localStorage.getItem(STORAGE_KEY);
      return MODES.includes(m) ? m : "auto";
    } catch {
      return "auto";
    }
  }

  function applyMode(mode) {
    const root = document.documentElement;
    if (mode === "auto") {
      root.removeAttribute("data-theme");
    } else {
      root.setAttribute("data-theme", mode);
    }
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", `Theme: ${LABELS[mode]}`);
      btn.innerHTML = `<span aria-hidden="true">${ICONS[mode]}</span><span>${LABELS[mode]}</span>`;
    }
  }

  window.PSTheme = {
    apply: applyMode,
    get: getSavedMode,
    cycle() {
      const cur = getSavedMode();
      const next = MODES[(MODES.indexOf(cur) + 1) % MODES.length];
      try { localStorage.setItem(STORAGE_KEY, next); } catch {}
      applyMode(next);
    }
  };

  applyMode(getSavedMode());
  document.addEventListener("DOMContentLoaded", () => {
    applyMode(getSavedMode());
    const btn = document.getElementById("themeToggle");
    if (btn) btn.addEventListener("click", () => window.PSTheme.cycle());
  });
})();
