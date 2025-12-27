// YouTube Ad Blocker Content Script
(function() {
  'use strict';

  // Function to remove ad elements
  function removeAds() {
    // Remove ad overlays
    const adOverlays = document.querySelectorAll('.ytp-ad-overlay-container, .ytp-ad-text, .ytp-ad-overlay-close-button');
    adOverlays.forEach(ad => ad.remove());

    // Remove ad banners
    const adBanners = document.querySelectorAll('.ytp-ad-module, .ytp-ad-text-overlay, .ad-showing');
    adBanners.forEach(ad => ad.remove());

    // Remove sponsored content
    const sponsored = document.querySelectorAll('[class*="sponsor"], [class*="ad-"], [id*="ad-"]');
    sponsored.forEach(ad => {
      if (ad.textContent.toLowerCase().includes('ad') || 
          ad.textContent.toLowerCase().includes('sponsor')) {
        ad.remove();
      }
    });

    // Remove video ads (skip button and ad container)
    const skipButton = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern');
    if (skipButton) {
      skipButton.click();
    }

    // Remove ad containers
    const adContainers = document.querySelectorAll('.ad-container, .ad-div, .google-sponsored, .ytp-ad-module');
    adContainers.forEach(container => container.remove());

    // Remove mid-roll ad indicators
    const adIndicators = document.querySelectorAll('.ytp-ad-overlay-container, .ytp-ad-text, .ytp-ad-overlay');
    adIndicators.forEach(indicator => indicator.remove());

    // Block ad iframes
    const adIframes = document.querySelectorAll('iframe[src*="doubleclick"], iframe[src*="googlesyndication"], iframe[src*="googleadservices"]');
    adIframes.forEach(iframe => iframe.remove());
  }

  // Function to skip video ads automatically
  function skipVideoAds() {
    const video = document.querySelector('video');
    if (!video) return;

    // Check if ad is playing
    const adShowing = document.querySelector('.ad-showing, .ad-interrupting');
    if (adShowing) {
      // Try to skip the ad
      const skipButton = document.querySelector('.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button-container');
      if (skipButton) {
        skipButton.click();
      }
      
      // If skip button not available, try to click on video to skip
      // or mute and fast forward
      try {
        if (video.currentTime < video.duration) {
          video.currentTime = video.duration;
        }
      } catch (e) {
        // Ignore errors
      }
    }
  }

  // Function to remove ad banners from video player
  function removePlayerAds() {
    const player = document.querySelector('#movie_player, .html5-video-player');
    if (player) {
      // Remove ad overlays
      const overlays = player.querySelectorAll('.ytp-ad-overlay-container, .ytp-ad-text-overlay');
      overlays.forEach(overlay => overlay.remove());
      
      // Remove ad modules
      const modules = player.querySelectorAll('.ytp-ad-module');
      modules.forEach(module => module.remove());
    }
  }

  // Function to block ad-related mutations
  function observeAdMutations() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // Element node
            // Check if added node is an ad
            if (node.classList && (
              node.classList.contains('ad-showing') ||
              node.classList.contains('ad-interrupting') ||
              node.classList.contains('ytp-ad-module') ||
              node.classList.contains('ytp-ad-overlay-container')
            )) {
              node.remove();
            }
            
            // Check for ad-related attributes
            if (node.id && node.id.includes('ad-')) {
              node.remove();
            }
          }
        });
      });
      
      // Remove ads after mutations
      removeAds();
      skipVideoAds();
      removePlayerAds();
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize ad blocking
  function init() {
    // Remove ads immediately
    removeAds();
    skipVideoAds();
    removePlayerAds();

    // Set up mutation observer
    if (document.body) {
      observeAdMutations();
    } else {
      // Wait for body to load
      const bodyObserver = new MutationObserver(() => {
        if (document.body) {
          observeAdMutations();
          bodyObserver.disconnect();
        }
      });
      bodyObserver.observe(document.documentElement, {
        childList: true
      });
    }

    // Periodically check for ads (backup method)
    setInterval(() => {
      removeAds();
      skipVideoAds();
      removePlayerAds();
    }, 500);

    // Listen for video changes (SPA navigation)
    let lastUrl = location.href;
    new MutationObserver(() => {
      const url = location.href;
      if (url !== lastUrl) {
        lastUrl = url;
        setTimeout(() => {
          removeAds();
          skipVideoAds();
      removePlayerAds();
        }, 1000);
      }
    }).observe(document, { subtree: true, childList: true });
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

