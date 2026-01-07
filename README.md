# Brave-Eye Chrome Extension

**Brave-Eye** is a Chrome extension designed for Product Managers to see how their websites render and function in the Brave Browser. It displays Brave-rendered screenshots of your site and checks if common chat widgets (Intercom, Facebook Chat, HubSpot) are being blocked.

## 🎯 What It Does

- **Shows Brave-rendered screenshots** of your website via API integration
- **Detects blocked chat widgets** - Checks if Intercom, Facebook Customer Chat, or HubSpot Messages are hidden/blocked
- **Simple interface** - Clean popup that shows everything at a glance

## 📥 Installation Guide (For Non-Technical Users)

Don't worry if you're not a developer! Follow these simple steps to install Brave-Eye on your Chrome browser.

### Step 1: Download the Extension

1. Go to the GitHub repository page
2. Click the green **"Code"** button
3. Select **"Download ZIP"**
4. Save the ZIP file to your computer (e.g., your Desktop or Downloads folder)
5. **Extract the ZIP file** - Right-click the ZIP file and select "Extract All" (Windows) or double-click it (Mac)
6. Remember where you extracted the folder (you'll need it in Step 4)

### Step 2: Open Chrome Extensions Page

1. Open your **Chrome browser**
2. In the address bar at the top, type: `brave://extensions`
3. Press **Enter**

> **Note:** If you're using regular Chrome (not Brave), use `chrome://extensions` instead.

### Step 3: Enable Developer Mode

1. On the Extensions page, look for a toggle switch in the **top-right corner** that says **"Developer mode"**
2. **Turn it ON** (the switch should turn blue/active)

### Step 4: Load the Extension

1. After enabling Developer mode, you'll see three new buttons appear at the top: **"Load unpacked"**, **"Pack extension"**, and **"Update"**
2. Click the **"Load unpacked"** button
3. A file browser window will open
4. Navigate to the folder you extracted in Step 1 (the `braveeye` folder)
5. **Select the folder** and click **"Select Folder"** (or "Open" on Mac)

### Step 5: Verify Installation

1. You should now see **"Brave-Eye"** appear in your extensions list
2. Look for the Brave-Eye icon in your Chrome toolbar (puzzle piece icon area)
3. If you don't see it, click the puzzle piece icon and pin Brave-Eye to your toolbar

**🎉 Congratulations! The extension is now installed and ready to use!**

## 🚀 How to Use

1. **Navigate to any website** you want to check (e.g., your company's website)
2. **Click the Brave-Eye icon** in your Chrome toolbar
3. The popup will show:
   - A screenshot of how the page renders in Brave (from the API)
   - A checklist showing whether chat widgets are Active, Blocked, or Not Found
4. **Enter your email** and click **"Get Full Audit"** to request a detailed report

## 🔍 What Gets Checked

The extension specifically checks for these common chat/widget elements:

- **Intercom Chat** (`.intercom-launcher`)
- **Facebook Customer Chat** (`.fb-customer-chat`)
- **HubSpot Messages** (`#hubspot-messages-iframe-container`)

Each element shows one of three statuses:
- ✅ **Active** - Element is present and visible (working normally)
- 🚫 **Blocked** - Element is present but hidden (blocked by Brave)
- ➖ **Not Found** - Element is not present on the page

## 📋 Requirements

- **Chrome Browser** (or Brave Browser) - Latest version recommended
- **Internet connection** - To fetch screenshots from the API
- **Access to the website** you want to test

## 🛠️ Troubleshooting

### Extension won't load
- Make sure you extracted the ZIP file completely
- Ensure you selected the **folder** (not a file inside it) when clicking "Load unpacked"
- Check that Developer mode is enabled

### Can't see the extension icon
- Click the puzzle piece icon (🧩) in Chrome's toolbar
- Find "Brave-Eye" in the list
- Click the pin icon to keep it visible

### Screenshot not showing
- The extension requires an API endpoint to be configured
- Check your internet connection
- The extension will show a placeholder if the API is unavailable

### "Cannot access chrome.tabs" error
- Make sure you're on a regular website (not `chrome://` pages)
- Try navigating to `https://example.com` and test there

## 📝 Technical Details

- **Manifest Version:** 3 (latest Chrome extension standard)
- **Permissions:** Tabs, ActiveTab, Scripting (required to analyze pages)
- **Content Script:** Automatically runs on all web pages to detect blocked elements

## 🔒 Privacy & Security

- The extension only analyzes the current webpage you're viewing
- It sends the page URL to your configured API endpoint to fetch screenshots
- No personal data is collected or stored
- All processing happens locally in your browser

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Review the GitHub repository for known issues
3. Open an issue on GitHub with details about your problem

## 📄 License

[Add your license information here]

---

**Made for Product Managers who want to ensure their websites work perfectly in Brave Browser** 🦁👁️

