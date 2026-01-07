// Content script for Brave-Eye extension
// Checks if specific chat/widget elements are hidden (blocked by Brave Browser)

(function() {
  'use strict';

  // Function to check if elements are hidden/blocked
  function checkBlockedElements() {
    const interactions = {};
    
    // Specific elements to check for Brave blocking
    const checks = [
      { 
        name: 'Intercom Chat', 
        selector: '.intercom-launcher'
      },
      { 
        name: 'Facebook Customer Chat', 
        selector: '.fb-customer-chat'
      },
      { 
        name: 'HubSpot Messages', 
        selector: '#hubspot-messages-iframe-container'
      }
    ];

    checks.forEach(check => {
      let found = false;
      let visible = false;
      let blocked = false;

      try {
        const elements = document.querySelectorAll(check.selector);
        
        if (elements.length > 0) {
          found = true;
          
          // Check if element is visible
          elements.forEach(el => {
            const style = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            
            const isVisible = style.display !== 'none' && 
                             style.visibility !== 'hidden' && 
                             style.opacity !== '0' &&
                             rect.width > 0 && 
                             rect.height > 0;
            
            if (isVisible) {
              visible = true;
            }
          });

          // If found but not visible, it's likely blocked
          if (found && !visible) {
            blocked = true;
          }
        }
      } catch (e) {
        console.debug('Selector check failed:', check.selector, e);
      }

      interactions[check.name] = {
        found: found,
        visible: visible,
        blocked: blocked,
        status: found ? (blocked ? 'Blocked' : 'Active') : 'Not Found'
      };
    });

    return interactions;
  }

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'checkInteractions') {
      const results = checkBlockedElements();
      sendResponse(results);
      return true; // Keep channel open for async response
    }
  });

  // Also expose function globally for direct injection if needed
  window.braveEyeCheckInteractions = checkBlockedElements;

})();

