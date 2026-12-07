import {siteBorderColor} from '../game/site-settings.js';
const themes = new Set(["original", "dark", "light"]);

function renderTheme(theme) {
  const root=document.documentElement;
  if (theme === "original") root.removeAttribute("data-theme");
  else root.dataset.theme = theme;
  const colors=getComputedStyle(root);
  const palette=['--color-border-grid','--color-bg','--color-border-section'].map(name=>colors.getPropertyValue(name).trim().slice(1));
  root.style.setProperty('--table-grid-color',siteBorderColor(theme,Number(root.dataset.siteBorder??50),palette.every(color=>color.length===6)?palette:undefined));
  document.querySelectorAll("[data-theme-value]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.themeValue === theme));
  });
}

export function setTheme(theme) {
  if (!themes.has(theme)) return;
  renderTheme(theme);
  try {
    localStorage.setItem("kbc-theme", theme);
    const saved=JSON.parse(localStorage.getItem("kbc-preferences")||"null");
    if(saved?.version===1&&saved.site?.theme!==theme)localStorage.setItem("kbc-preferences",JSON.stringify({...saved,site:{...saved.site,theme}}));
  } catch {
    // 保存に失敗しても現在の画面には反映する。
  }
}

export function initializeThemeControls() {
  renderTheme(document.documentElement.dataset.theme || "original");
  document.querySelectorAll("[data-theme-value]").forEach((button) => {
    button.addEventListener("click", () => setTheme(button.dataset.themeValue));
  });
  window.addEventListener("storage", (event) => {
    if (event.key === "kbc-theme" || event.key === null) renderTheme(themes.has(event.newValue) ? event.newValue : "original");
  });
}
