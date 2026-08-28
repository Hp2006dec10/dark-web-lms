// Content Script - Simple Dark Mode Injector for IIIT Kottayam LMS

(() => {
  const currentHost = window.location.hostname;

  // Enforce domain restriction: ONLY run on iiitkottayam domains
  const isIIITKottayam = currentHost.includes('iiitkottayam');

  if (!isIIITKottayam) {
    // Do nothing on other websites - leave them 100% untouched
    document.documentElement.classList.remove('dark-mode-active');
    document.documentElement.removeAttribute('data-theme');
    return;
  }

  // Initialize dark mode check
  applyDarkModeState();

  function applyDarkModeState() {
    chrome.storage.local.get(['darkModeEnabled', 'disabledHosts', 'selectedTheme'], (res) => {
      const isEnabledGlobally = res.darkModeEnabled !== false;
      const disabledHosts = res.disabledHosts || [];
      const isHostDisabled = disabledHosts.includes(currentHost);
      const selectedTheme = res.selectedTheme || 'blue';

      const shouldEnable = isEnabledGlobally && !isHostDisabled;

      document.documentElement.setAttribute('data-theme', selectedTheme);

      if (shouldEnable) {
        document.documentElement.classList.add('dark-mode-active');
      } else {
        document.documentElement.classList.remove('dark-mode-active');
      }
    });
  }

  // Listen for real-time messages from popup or background worker
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === 'TOGGLE_DARK_MODE') {
      applyDarkModeState();
      sendResponse({ status: 'done' });
    }
  });

  // Watch for storage changes
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.darkModeEnabled || changes.disabledHosts || changes.selectedTheme) {
      applyDarkModeState();
    }
  });
})();
