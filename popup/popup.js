// Popup Script - Simple Dark Mode Switcher with Theme Selector for IIIT Kottayam LMS

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleBtn');
  const statusText = document.getElementById('statusText');
  const currentHostDisplay = document.getElementById('currentHostDisplay');
  const themeBtns = document.querySelectorAll('.theme-btn');

  let currentHost = '';
  let activeTabId = null;
  let activeTheme = 'blue';

  // Query active tab host
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) return;
    const tab = tabs[0];
    activeTabId = tab.id;

    try {
      const url = new URL(tab.url);
      if (url.protocol.startsWith('http')) {
        currentHost = url.hostname;
        if (!currentHost.includes('iiitkottayam')) {
          currentHostDisplay.textContent = `${currentHost} (IIIT Kottayam Only)`;
        } else {
          currentHostDisplay.textContent = currentHost;
        }
      } else {
        currentHostDisplay.textContent = 'System Page';
      }
    } catch (e) {
      currentHostDisplay.textContent = 'Active Page';
    }

    loadState();
  });

  function loadState() {
    chrome.storage.local.get(['darkModeEnabled', 'disabledHosts', 'selectedTheme'], (res) => {
      const isEnabledGlobally = res.darkModeEnabled !== false;
      const disabledHosts = res.disabledHosts || [];
      const isHostDisabled = disabledHosts.includes(currentHost);

      const isActive = isEnabledGlobally && !isHostDisabled;
      activeTheme = res.selectedTheme || 'blue';

      updateThemeUI(activeTheme);
      updateToggleUI(isActive);
    });
  }

  function updateToggleUI(isActive) {
    if (isActive) {
      toggleBtn.classList.add('active');
      statusText.textContent = 'DARK MODE ON';
    } else {
      toggleBtn.classList.remove('active');
      statusText.textContent = 'DARK MODE OFF';
    }
  }

  function updateThemeUI(theme) {
    document.body.setAttribute('data-theme', theme);
    themeBtns.forEach(btn => {
      if (btn.dataset.theme === theme) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Toggle Power Button
  toggleBtn.addEventListener('click', () => {
    chrome.storage.local.get(['darkModeEnabled', 'disabledHosts'], (res) => {
      const isEnabledGlobally = res.darkModeEnabled !== false;
      let disabledHosts = res.disabledHosts || [];
      const isHostDisabled = disabledHosts.includes(currentHost);

      const isCurrentlyActive = isEnabledGlobally && !isHostDisabled;
      const newActiveState = !isCurrentlyActive;

      if (currentHost) {
        if (newActiveState) {
          disabledHosts = disabledHosts.filter(h => h !== currentHost);
        } else {
          if (!disabledHosts.includes(currentHost)) disabledHosts.push(currentHost);
        }
        chrome.storage.local.set({ disabledHosts }, () => {
          updateToggleUI(newActiveState);
          notifyTab();
        });
      } else {
        chrome.storage.local.set({ darkModeEnabled: newActiveState }, () => {
          updateToggleUI(newActiveState);
          notifyTab();
        });
      }
    });
  });

  // Handle Theme Buttons (Blue / Green)
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const newTheme = btn.dataset.theme;
      activeTheme = newTheme;
      updateThemeUI(newTheme);

      chrome.storage.local.set({ selectedTheme: newTheme }, () => {
        notifyTab();
      });
    });
  });

  function notifyTab() {
    if (activeTabId) {
      chrome.tabs.sendMessage(activeTabId, { action: 'TOGGLE_DARK_MODE' }, () => {
        if (chrome.runtime.lastError) {
          // Tab didn't respond (e.g. Chrome internal page)
        }
      });
    }
  }
});
