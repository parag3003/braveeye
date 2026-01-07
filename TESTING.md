# Testing Guide for Brave-Eye Extension

## Quick Start - Load the Extension

1. **Open Chrome Extensions Page**
   - Navigate to `chrome://extensions/`
   - Or go to Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Select the `/Users/asl-user/braveeye` folder
   - The extension should now appear in your extensions list

4. **Pin the Extension (Optional)**
   - Click the puzzle piece icon in Chrome's toolbar
   - Find "Brave-Eye" and click the pin icon to keep it visible

## Testing Steps

### Test 1: Basic Functionality (Without Backend)

Since the backend API (`https://api.yourapp.com/render`) may not be available, you can test the interaction checking first:

1. **Open the test page**
   - Open `test-page.html` in Chrome (File → Open File)
   - Or serve it via a local server

2. **Open the Extension**
   - Click the Brave-Eye icon in the toolbar
   - The popup should open

3. **Check Interaction Status**
   - The footer should show various interactions (Google Login, Support Chat, etc.)
   - You should see statuses like "Active", "Blocked", or "Not Found"

### Test 2: With Mock Backend API

To test the full flow including screenshot display, you have a few options:

#### Option A: Use Browser DevTools to Mock the API

1. Open the extension popup
2. Open DevTools (right-click popup → Inspect)
3. Go to Network tab
4. The extension will try to POST to `https://api.yourapp.com/render`
5. You can use Chrome's "Request blocking" or modify `popup.js` temporarily to use a mock response

#### Option B: Modify popup.js Temporarily for Testing

Add this mock function at the top of `popup.js`:

```javascript
// TEMPORARY: Mock API for testing
async function fetchScreenshot(url) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Return a mock image URL (using a placeholder service)
  return 'https://via.placeholder.com/800x600/667eea/ffffff?text=Mock+Screenshot';
}
```

#### Option C: Use a Local Test Server

Create a simple mock server:

```bash
# Using Python (if installed)
cd /Users/asl-user/braveeye
python3 -m http.server 8000
```

Then modify `popup.js` to point to `http://localhost:8000/render` temporarily.

### Test 3: Test on Real Websites

1. Navigate to a website (e.g., a site with Intercom chat, reCAPTCHA, etc.)
2. Open the extension popup
3. Check if it correctly identifies:
   - Active elements (visible and working)
   - Blocked elements (present but not visible/working)
   - Missing elements (not found on page)

### Test 4: Lead Capture Feature

1. Open the extension popup on any page
2. Enter an email address in the input field
3. Click "Get Full Audit"
4. Check the browser console for any errors
5. The button should attempt to POST to `https://api.yourapp.com/audit`

## Common Issues & Troubleshooting

### Issue: Extension icon doesn't appear
- **Solution**: The manifest doesn't require icons for basic functionality. You can add icon files later.

### Issue: "Cannot access chrome.tabs"
- **Solution**: Make sure you're testing on an actual webpage (not `chrome://` pages). Try `https://example.com`

### Issue: Content script not running
- **Solution**: 
  - Check the browser console for errors
  - Verify the content script is injected by checking `chrome://extensions/` → Brave-Eye → "Inspect views: service worker"
  - Make sure you're on a page that matches `<all_urls>` (not `chrome://` or `chrome-extension://` pages)

### Issue: API request fails
- **Solution**: This is expected if the backend isn't set up. Use the mock approach above for testing.

### Issue: Interaction status shows "Checking interactions..."
- **Solution**: 
  - The content script might not have loaded yet
  - Refresh the page and try again
  - Check the console for JavaScript errors

## Testing Checklist

- [ ] Extension loads without errors
- [ ] Popup opens when clicking the icon
- [ ] Current tab URL is detected
- [ ] Interaction status checklist displays
- [ ] Loading spinner appears when fetching screenshot
- [ ] Email input accepts valid email addresses
- [ ] "Get Full Audit" button works
- [ ] Content script detects elements on test page
- [ ] Status correctly shows Active/Blocked/Not Found

## Debugging Tips

1. **View Extension Console**
   - Go to `chrome://extensions/`
   - Find Brave-Eye
   - Click "Inspect views: service worker" for background script logs
   - Right-click popup → Inspect for popup logs

2. **View Content Script Console**
   - Open DevTools on the webpage
   - Check Console tab for content script logs

3. **Check Network Requests**
   - Open popup DevTools → Network tab
   - See API requests being made

## Next Steps

Once basic testing is complete:
1. Set up the actual backend API endpoint
2. Add proper icon files
3. Test on various real websites
4. Verify interaction detection accuracy
5. Test in Brave Browser specifically (the target browser)

