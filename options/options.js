// Options Page Script - Website Color Customizer Preferences

document.addEventListener('DOMContentLoaded', () => {
  const globalPresetSelect = document.getElementById('globalPresetSelect');
  const disabledHostsList = document.getElementById('disabledHostsList');
  const clearDisabledHostsBtn = document.getElementById('clearDisabledHostsBtn');
  const exportDataBtn = document.getElementById('exportDataBtn');
  const importFileInput = document.getElementById('importFileInput');
  const saveStatus = document.getElementById('saveStatus');

  // Load Preferences
  function loadPreferences() {
    chrome.storage.local.get(['globalProfile', 'disabledHosts'], (res) => {
      const globalProfile = res.globalProfile || { preset: 'dark' };
      const disabledHosts = res.disabledHosts || [];

      globalPresetSelect.value = globalProfile.preset || 'dark';

      // Render Disabled Hosts
      disabledHostsList.innerHTML = '';
      if (disabledHosts.length === 0) {
        disabledHostsList.innerHTML = '<li class="setting-desc">No websites are currently disabled.</li>';
      } else {
        disabledHosts.forEach(host => {
          const li = document.createElement('li');
          li.className = 'host-tag';
          li.innerHTML = `
            <span>${host}</span>
            <span class="host-remove-btn" data-host="${host}">×</span>
          `;
          disabledHostsList.appendChild(li);
        });
      }
    });
  }

  loadPreferences();

  // Save Global Preset
  globalPresetSelect.addEventListener('change', () => {
    chrome.storage.local.get(['globalProfile'], (res) => {
      const globalProfile = res.globalProfile || {};
      globalProfile.preset = globalPresetSelect.value;

      chrome.storage.local.set({ globalProfile }, () => {
        showStatus('Global default saved!');
      });
    });
  });

  // Remove individual disabled host
  disabledHostsList.addEventListener('click', (e) => {
    if (e.target.classList.contains('host-remove-btn')) {
      const hostToRemove = e.target.dataset.host;
      chrome.storage.local.get(['disabledHosts'], (res) => {
        let disabledHosts = res.disabledHosts || [];
        disabledHosts = disabledHosts.filter(h => h !== hostToRemove);

        chrome.storage.local.set({ disabledHosts }, () => {
          showStatus(`Re-enabled ${hostToRemove}`);
          loadPreferences();
        });
      });
    }
  });

  // Clear all disabled hosts
  clearDisabledHostsBtn.addEventListener('click', () => {
    chrome.storage.local.set({ disabledHosts: [] }, () => {
      showStatus('Re-enabled custom colors on all websites!');
      loadPreferences();
    });
  });

  // Export JSON
  exportDataBtn.addEventListener('click', () => {
    chrome.storage.local.get(null, (data) => {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute('href', dataStr);
      downloadAnchor.setAttribute('download', `color_customizer_backup_${new Date().toISOString().slice(0,10)}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showStatus('Settings exported!');
    });
  });

  // Import JSON
  importFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        chrome.storage.local.set(importedData, () => {
          showStatus('Settings restored successfully!');
          loadPreferences();
        });
      } catch (err) {
        alert('Invalid JSON file format.');
      }
    };
    reader.readAsText(file);
  });

  function showStatus(text) {
    saveStatus.textContent = text;
    setTimeout(() => {
      saveStatus.textContent = '';
    }, 2500);
  }
});
