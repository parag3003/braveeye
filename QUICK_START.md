# Quick Start - Testing Brave-Eye Extension

## 🚀 Load the Extension (2 minutes)

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **"Load unpacked"**
4. Select the `/Users/asl-user/braveeye` folder
5. Done! The extension is now loaded ✅

## 🧪 Test It Now

### Option 1: Test with the Test Page (Easiest)

1. Open `test-page.html` in Chrome (File → Open File)
2. Click the Brave-Eye extension icon in the toolbar
3. You should see:
   - ✅ Interaction status checklist showing various elements
   - ✅ Mock screenshot (placeholder image)
   - ✅ Email input and "Get Full Audit" button

### Option 2: Test on Any Website

1. Navigate to any website (e.g., `https://example.com`)
2. Click the Brave-Eye extension icon
3. The extension will:
   - Detect the current page URL
   - Check for blocked elements
   - Show a mock screenshot (until backend is connected)

## 📝 What You'll See

- **Header**: Purple gradient with email input and "Get Full Audit" button
- **Body**: Screenshot area (shows mock image for now)
- **Footer**: Checklist of interactions (Google Login, Support Chat, etc.)

## 🔧 Current Status

- ✅ Extension loads and runs
- ✅ Interaction detection works
- ✅ Mock screenshot displays (using placeholder service)
- ⏳ Backend API integration (ready, just needs your endpoint)

## 🐛 Troubleshooting

**Extension icon not showing?**
- It's normal - we removed icon requirements for easier testing
- The extension still works, just click the puzzle piece icon in Chrome toolbar

**"Cannot access chrome.tabs" error?**
- Make sure you're on a regular webpage (not `chrome://` pages)
- Try `https://example.com` or the `test-page.html`

**Want to see console logs?**
- Right-click the extension popup → Inspect
- Or go to `chrome://extensions/` → Brave-Eye → "Inspect views: service worker"

## 📚 Full Testing Guide

See `TESTING.md` for detailed testing instructions and debugging tips.

