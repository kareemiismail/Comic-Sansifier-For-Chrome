const COMIC = 'Comic Sans MS, "Comic Sans", cursive';

chrome.storage.sync.get("enabled", ({ enabled }) => {
  if (enabled === undefined) enabled = true; // default on
  if (enabled) applyComicSans();
});

function applyComicSans() {
  const style = document.createElement("style");
  style.textContent = `
    *, *::before, *::after {
      font-family: ${COMIC} !important;
      font-style: normal !important;
      font-weight: 400 !important;
    }
  `;
  document.documentElement.appendChild(style);
}
