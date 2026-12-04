# 🌙 Dark Web LMS — Website Color Customizer

A high-performance, lightweight **Manifest V3 Browser Extension** designed to transform bright, eye-straining websites into beautiful dark mode themes. Specially tuned for IIITK domain websites (e.g. **IIIT Kottayam LMS**) and general web pages with per-site memory, custom presets, accent themes, and exportable settings.

---

## 🌟 Key Features

- **⚡ One-Click Power Toggle**: Instantly enable or disable dark mode for your current website via the popup card or right-click context menu.
- **🎨 5 Accent Color Themes**: Choose between **Blue**, **Green**, **Purple**, **Red**, and **Amber** to match your style.
- **🎓 Optimized for IIIT Kottayam LMS**: Custom CSS rules transform default light backgrounds into deep slate palettes while keeping text and icons vibrant and readable.
- **🛡️ Smart Media & Icon Preservation**: Images, videos, SVG icons, and code blocks maintain natural coloring without inverted distortion.
- **🌐 Per-Site Domain Memory**: Saves your ON/OFF toggle and theme preferences per domain automatically.

---

## 🚀 How to Download & Install

1. **Clone Repository**

```bash
# Clone the repository
git clone https://github.com/your-username/dark-web-lms.git

# Navigate into the project folder
cd dark-web-lms
```

Then open `chrome://extensions`, enable **Developer mode**, click **Load Unpacked**, and select the cloned directory.

---

2. **Enable Developer Mode in your Browser**:
   - **Chrome / Brave**: Open `chrome://extensions` or `brave://extensions`
   - **Edge**: Open `edge://extensions`

3. **Load the Extension**:
   - Turn ON **Developer Mode** using the toggle switch in the top-right corner.
   - Click **Load Unpacked** in the top-left menu.
   - Select the extracted `dark-web-lms` folder containing `manifest.json`.

4. **Pin & Use**:
   - Click the puzzle icon 🧩 in your browser toolbar and **pin** 📌 **Dark Web LMS** for fast access!


## 📖 How to Use

| Interface | Description |
| :--- | :--- |
| **Popup Menu** | Click the extension icon in the toolbar to toggle Dark Mode ON/OFF for the current site or change your accent color (Blue, Green, Purple, Red, Amber). |
| **Context Menu** | Right-click anywhere on a webpage to quickly toggle Dark Mode. |
| **Options Page** | Right-click the extension icon and choose **Options** to select global presets (OLED, Sepia, Cyber Neon), manage disabled sites, and export/import backup configurations. |

---

## 📂 Project Structure

```
dark-web-lms/
├── manifest.json         # Manifest V3 Extension Configuration
├── background/           # Background Service Worker & Context Menu handling
│   └── service-worker.js
├── content/              # Injected CSS Variables, Common Styles & Content Scripts
│   ├── content.css
│   ├── content.js
│   └── theme-variables.css
├── popup/                # Extension Toolbar Popup UI
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── options/              # Settings & Backup Manager UI
│   ├── options.html
│   ├── options.css
│   └── options.js
├── icons/                # Extension Logos (16px, 48px, 128px)
└── README.md             # Documentation & Guide
```

---
# (Or)
## Download and install

1. Download `dark-web-lms.zip` from the
   [latest release](https://github.com/Hp2006dec10/dark-web-lms/releases/tag/v2.0.1).
2. Extract the ZIP into a permanent folder.
3. Open `chrome://extensions` in Chrome.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked**.
6. Select the extracted folder containing `manifest.json`.
7. Open Chrome’s Extensions menu and pin the extension if needed.

Keep the extracted folder on your computer because Chrome loads the
extension from that location.

## Update

1. Download and extract the latest release.
2. Replace the files in your existing extension folder.
3. Open `chrome://extensions`.
4. Click the extension’s **Reload** button.

---

## 🌐 Compatibility

- **Google Chrome** (v88+)
- **Brave Browser**
- **Microsoft Edge**
- **Opera / Vivaldi**

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
