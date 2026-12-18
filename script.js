const KEY = "theme";
const root = document.documentElement;
const media = window.matchMedia("(prefers-color-scheme: dark)");

function getSaved() {
    try { return localStorage.getItem(KEY); } catch { return null; }
}

function save(theme) {
    try { localStorage.setItem(KEY, theme); } catch { /* storage blocked: skip saving */ }
}

function applyTheme(theme) {
    root.dataset.theme = theme;
    const button = document.getElementById("theme");
    if (button) {
        button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
        button.setAttribute("aria-pressed", String(theme === "dark"));
    }
}

// Use the saved choice, or the device setting if none was saved.
const saved = getSaved();
applyTheme(saved === "dark" || saved === "light" ? saved : (media.matches ? "dark" : "light"));

document.addEventListener("DOMContentLoaded", () => {
    applyTheme(root.dataset.theme);

    document.getElementById("theme").addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(next);
        save(next);
    });
});

// Follow the device setting while no choice has been saved.
media.addEventListener("change", (event) => {
    if (!getSaved()) applyTheme(event.matches ? "dark" : "light");
});
