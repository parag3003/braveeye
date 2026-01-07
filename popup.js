// DOM Elements
const emailInput = document.getElementById('emailInput');
const getAuditBtn = document.getElementById('getAuditBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const imageContainer = document.getElementById('imageContainer');
const interactionChecklist = document.getElementById('interactionChecklist');

// Initialize on popup open
document.addEventListener('DOMContentLoaded', async () => {
  await analyzeCurrentPage();
});

// Analyze current page when popup opens
async function analyzeCurrentPage() {
  try {
    // Get current tab URL
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab || !tab.url) {
      showError('Unable to get current tab URL');
      return;
    }

    // Show loading state
    showLoading();

    // Check interactions on the page
    await checkInteractions(tab.id);

    // Send URL to backend API
    const screenshotUrl = await fetchScreenshot(tab.url);

    // Display screenshot
    if (screenshotUrl) {
      displayScreenshot(screenshotUrl);
    } else {
      showError('Failed to get screenshot from backend');
    }
  } catch (error) {
    console.error('Error analyzing page:', error);
    showError('An error occurred while analyzing the page');
  }
}

// Fetch screenshot from backend API
async function fetchScreenshot(url) {
  try {
    const response = await fetch('https://api.yourapp.com/render', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: url,
        timestamp: new Date().toISOString()
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.imageUrl || data.screenshotUrl || data.url;
  } catch (error) {
    console.error('Error fetching screenshot:', error);
    
    // MOCK MODE: For testing without backend, return a placeholder image
    // Remove this block when your backend is ready
    console.warn('Using mock screenshot for testing');
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
    return `https://via.placeholder.com/800x600/667eea/ffffff?text=Mock+Screenshot%0A${encodeURIComponent(url)}`;
    
    // Uncomment below to disable mock mode:
    // return null;
  }
}

// Display screenshot in the popup
function displayScreenshot(imageUrl) {
  hideLoading();
  
  const placeholder = imageContainer.querySelector('.image-placeholder');
  if (placeholder) {
    placeholder.remove();
  }

  // Create and insert image
  const img = document.createElement('img');
  img.src = imageUrl;
  img.alt = 'Page screenshot';
  img.onerror = () => {
    showError('Failed to load screenshot image');
  };
  
  imageContainer.appendChild(img);
}

// Show loading spinner
function showLoading() {
  loadingSpinner.style.display = 'flex';
  const placeholder = imageContainer.querySelector('.image-placeholder');
  if (placeholder) {
    placeholder.style.display = 'none';
  }
}

// Hide loading spinner
function hideLoading() {
  loadingSpinner.style.display = 'none';
}

// Show error message
function showError(message) {
  hideLoading();
  const placeholder = imageContainer.querySelector('.image-placeholder');
  if (placeholder) {
    placeholder.innerHTML = `
      <div style="text-align: center; color: #c33; padding: 20px;">
        <p style="font-size: 14px; margin-bottom: 10px;">⚠️</p>
        <p style="font-size: 14px;">${message}</p>
      </div>
    `;
    placeholder.style.display = 'flex';
  }
}

// Check interactions on the current page
async function checkInteractions(tabId) {
  try {
    // Send message to content script to check interactions
    const response = await chrome.tabs.sendMessage(tabId, { action: 'checkInteractions' });
    
    if (response) {
      displayInteractionStatus(response);
    } else {
      // Fallback: try injecting the check function directly
      try {
        const results = await chrome.scripting.executeScript({
          target: { tabId: tabId },
          func: () => {
            if (window.braveEyeCheckInteractions) {
              return window.braveEyeCheckInteractions();
            }
            return {};
          }
        });

        if (results && results[0] && results[0].result) {
          displayInteractionStatus(results[0].result);
        } else {
          displayInteractionStatus({});
        }
      } catch (injectError) {
        console.error('Error injecting interaction check:', injectError);
        displayInteractionStatus({});
      }
    }
  } catch (error) {
    console.error('Error checking interactions:', error);
    // Try fallback injection method
    try {
      const results = await chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: () => {
          if (window.braveEyeCheckInteractions) {
            return window.braveEyeCheckInteractions();
          }
          return {};
        }
      });

      if (results && results[0] && results[0].result) {
        displayInteractionStatus(results[0].result);
      } else {
        displayInteractionStatus({});
      }
    } catch (injectError) {
      displayInteractionStatus({});
    }
  }
}

// Display interaction status in the checklist
function displayInteractionStatus(interactions) {
  interactionChecklist.innerHTML = '';

  if (Object.keys(interactions).length === 0) {
    interactionChecklist.innerHTML = `
      <div class="checklist-item">
        <span class="checklist-label">No interactions detected</span>
        <span class="checklist-status unknown">-</span>
      </div>
    `;
    return;
  }

  Object.entries(interactions).forEach(([name, data]) => {
    const item = document.createElement('div');
    item.className = `checklist-item ${data.blocked ? 'blocked' : data.visible ? 'active' : ''}`;
    
    const statusClass = data.blocked ? 'blocked' : data.visible ? 'active' : 'unknown';
    const statusText = data.status;
    
    item.innerHTML = `
      <span class="checklist-label">${name}</span>
      <span class="checklist-status ${statusClass}">${statusText}</span>
    `;
    
    interactionChecklist.appendChild(item);
  });
}

// Handle "Get Full Audit" button click
getAuditBtn.addEventListener('click', async () => {
  const email = emailInput.value.trim();
  
  if (!email || !isValidEmail(email)) {
    alert('Please enter a valid email address');
    return;
  }

  try {
    // Get current tab URL
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab || !tab.url) {
      alert('Unable to get current tab URL');
      return;
    }

    // Send email and URL to backend for full audit
    const response = await fetch('https://api.yourapp.com/audit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        url: tab.url,
        timestamp: new Date().toISOString()
      })
    });

    if (response.ok) {
      alert('Full audit requested! Check your email for the complete report.');
    } else {
      alert('Failed to request full audit. Please try again.');
    }
  } catch (error) {
    console.error('Error requesting full audit:', error);
    alert('An error occurred. Please try again.');
  }
});

// Simple email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

