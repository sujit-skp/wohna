// Populate dynamic active story info
chrome.storage.local.get(['wohna_active_story'], (res) => {
  if (res.wohna_active_story) {
    const title = res.wohna_active_story.title || "(no story loaded)";
    const chars = res.wohna_active_story.characters?.length || 0;
    const scenes = res.wohna_active_story.scenes?.length || 0;

    const titleEl = document.getElementById('active-story-title');
    const charEl = document.getElementById('active-char-count');
    const sceneEl = document.getElementById('active-scene-count');

    if (titleEl) titleEl.textContent = title;
    if (charEl) charEl.textContent = `${chars} Characters`;
    if (sceneEl) sceneEl.textContent = `${scenes} Scenes`;
  }
});

document.getElementById('open-flow').addEventListener('click', () => {
  chrome.tabs.query({ url: "*://flow.google.com/*" }, (tabs) => {
    if (tabs.length > 0) {
      chrome.tabs.update(tabs[0].id, { active: true });
    } else {
      chrome.tabs.create({ url: "https://flow.google.com/" });
    }
  });
});
