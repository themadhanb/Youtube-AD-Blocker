# YouTube Ad Blocker Extension

A browser extension that blocks ads on YouTube, including video ads, banner ads, overlay ads, and sponsored content.

## Features

- 🚫 Blocks pre-roll, mid-roll, and post-roll video ads
- 🎯 Removes banner and overlay ads
- ⚡ Automatically skips ad segments
- 🔄 Works with YouTube's dynamic content loading
- 🛡️ Blocks ad-related network requests

## Installation

### Chrome/Edge (Chromium-based browsers)

1. Download or clone this repository
2. Open Chrome/Edge and navigate to `chrome://extensions/` (or `edge://extensions/`)
3. Enable "Developer mode" (toggle in the top right)
4. Click "Load unpacked"
5. Select the folder containing the extension files (`C:\Users\thema\youtube-ad-blocker`)
6. The extension should now be installed and active

### Firefox

1. Download or clone this repository
2. Open Firefox and navigate to `about:debugging`
3. Click "This Firefox"
4. Click "Load Temporary Add-on"
5. Select the `manifest.json` file from the extension folder

## How It Works

The extension uses multiple methods to block ads:

1. **Network-level blocking**: Intercepts and blocks ad-related HTTP requests before they load
2. **DOM manipulation**: Removes ad elements from the page as they appear
3. **Mutation observer**: Watches for dynamically loaded ad content
4. **Auto-skip**: Automatically clicks skip buttons and removes ad overlays

## Files Structure

```
youtube-ad-blocker/
├── manifest.json       # Extension configuration
├── background.js       # Service worker for network request blocking
├── content.js          # Content script for DOM manipulation
├── popup.html          # Extension popup interface
├── icons/              # Extension icons (you'll need to add these)
└── README.md           # This file
```

## Icons

You'll need to create icon files in the `icons/` directory:
- `icon16.png` (16x16 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

You can use any image editing tool or online icon generator to create these icons. For now, the extension will work without icons, but you may see a default icon in the browser.

## Permissions

The extension requires the following permissions:
- `webRequest` and `webRequestBlocking`: To block ad-related network requests
- `storage`: For potential future settings storage
- Host permissions for YouTube and ad domains: To intercept and block requests

## Troubleshooting

If ads are still appearing:

1. Make sure the extension is enabled in your browser
2. Refresh the YouTube page
3. Check the browser console for any errors
4. Ensure you're using a supported browser (Chrome, Edge, Firefox)

## Privacy

This extension:
- Only runs on YouTube domains
- Does not collect or transmit any personal data
- All ad blocking happens locally in your browser

## License

This project is open source and available for personal use.

## Disclaimer

This extension is for educational purposes. Use of ad blockers may violate YouTube's Terms of Service. Use at your own discretion.

