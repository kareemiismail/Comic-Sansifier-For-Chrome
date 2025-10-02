const button = document.getElementById("toggle");

chrome.storage.sync.get("enabled", ({ enabled }) => {
  if (enabled === undefined) enabled = true; // default: on
  button.textContent = enabled ? "Disable" : "Enable";
});

button.addEventListener("click", async () => {
  let { enabled } = await chrome.storage.sync.get("enabled");
  enabled = !enabled;
  await chrome.storage.sync.set({ enabled });
  button.textContent = enabled ? "Disable" : "Enable";

  // reload current tab so changes take effect immediately
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) chrome.tabs.reload(tabs[0].id);
  });
});
