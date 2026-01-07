// Background service worker for Brave-Eye extension
// Manifest V3 requires a service worker instead of a background page

chrome.runtime.onInstalled.addListener(() => {
  console.log('Brave-Eye extension installed');
});

// Handle messages from content scripts or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabUrl') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        sendResponse({ url: tabs[0].url });
      } else {
        sendResponse({ error: 'No active tab found' });
      }
    });
    return true; // Keep channel open for async response
  }
});

