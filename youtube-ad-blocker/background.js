// YouTube Ad Blocker - Background Service Worker
// Using declarativeNetRequest API for Manifest V3

// Define static rules for blocking ad domains
const staticRules = [
  {
    id: 1,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.doubleclick.net/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'image', 'media']
    }
  },
  {
    id: 2,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.googlesyndication.com/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'image', 'media']
    }
  },
  {
    id: 3,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.googleadservices.com/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'image', 'media']
    }
  },
  {
    id: 4,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.googlevideo.com/pagead/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'image', 'media']
    }
  },
  {
    id: 5,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.youtube.com/api/stats/ads*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script']
    }
  },
  {
    id: 6,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.youtube.com/pagead/*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script', 'image', 'media']
    }
  },
  {
    id: 7,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.youtube.com/ptracking*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script']
    }
  },
  {
    id: 8,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: '*://*.youtube.com/get_midroll*',
      resourceTypes: ['main_frame', 'sub_frame', 'xmlhttprequest', 'script']
    }
  }
];

// Register rules on installation
chrome.runtime.onInstalled.addListener(async () => {
  console.log('YouTube Ad Blocker installed');
  
  // Clear existing rules
  try {
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const ruleIds = existingRules.map(rule => rule.id);
    if (ruleIds.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: ruleIds
      });
    }
  } catch (error) {
    console.log('No existing rules to clear');
  }
  
  // Add new rules
  try {
    await chrome.declarativeNetRequest.updateDynamicRules({
      addRules: staticRules
    });
    console.log('Ad blocking rules registered');
  } catch (error) {
    console.error('Error registering rules:', error);
  }
});

// Listen for messages from content script (for dynamic blocking if needed)
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'blockAd') {
    // Additional blocking logic can be added here if needed
    sendResponse({ success: true });
  }
  return true;
});
