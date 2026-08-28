// Background Service Worker (Manifest V3) - Simple Dark Web LMS

chrome.runtime.onInstalled.addListener(() => {
  console.log('[Dark Web LMS] Extension Installed');

  chrome.contextMenus.create({
    id: 'toggle-dark-mode',
    title: 'Toggle Dark Mode on Page',
    contexts: ['page']
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'toggle-dark-mode' && tab && tab.id && tab.url) {
    try {
      const host = new URL(tab.url).hostname;
      chrome.storage.local.get(['disabledHosts'], (res) => {
        let disabledHosts = res.disabledHosts || [];
        if (disabledHosts.includes(host)) {
          disabledHosts = disabledHosts.filter(h => h !== host);
        } else {
          disabledHosts.push(host);
        }
        chrome.storage.local.set({ disabledHosts }, () => {
          chrome.tabs.sendMessage(tab.id, { action: 'TOGGLE_DARK_MODE' });
        });
      });
    } catch (e) {}
  }
});
