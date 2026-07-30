// MenuAR Analytics Tracker
// Include this script in restaurant menu pages to track user engagement

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    restaurantId: window.RESTAURANT_ID || '',
    apiBase: window.location.origin,
  };

  // Generate session ID
  function generateSessionId() {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  // Get or create session ID
  function getSessionId() {
    let sessionId = localStorage.getItem('menuar_session_id');
    if (!sessionId) {
      sessionId = generateSessionId();
      localStorage.setItem('menuar_session_id', sessionId);
    }
    return sessionId;
  }

  // Get device type
  function getDeviceType() {
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }

  // Get referrer
  function getReferrer() {
    return document.referrer || 'direct';
  }

  // Track menu view
  async function trackMenuView() {
    try {
      const response = await fetch(`${CONFIG.apiBase}/api/trpc/analytics.trackMenuView`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          json: {
            restaurantId: CONFIG.restaurantId,
            sessionId: getSessionId(),
            deviceType: getDeviceType(),
            referrer: getReferrer(),
          },
        }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to track menu view:', error);
    }
  }

  // Track dish view
  async function trackDishView(dishId, dishName, categoryId, categoryName, addedToCart = false) {
    try {
      const response = await fetch(`${CONFIG.apiBase}/api/trpc/analytics.trackDishView`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          json: {
            restaurantId: CONFIG.restaurantId,
            dishId: dishId,
            dishName: dishName,
            categoryId: categoryId,
            categoryName: categoryName,
            sessionId: getSessionId(),
            addedToCart: addedToCart,
          },
        }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to track dish view:', error);
    }
  }

  // Track category view
  async function trackCategoryView(categoryId, categoryName) {
    try {
      const response = await fetch(`${CONFIG.apiBase}/api/trpc/analytics.trackCategoryView`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          json: {
            restaurantId: CONFIG.restaurantId,
            categoryId: categoryId,
            categoryName: categoryName,
          },
        }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to track category view:', error);
    }
  }

  // Update menu view duration
  async function updateMenuViewDuration(duration) {
    try {
      const response = await fetch(`${CONFIG.apiBase}/api/trpc/analytics.updateMenuViewDuration`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          json: {
            sessionId: getSessionId(),
            viewDuration: duration,
          },
        }),
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to update menu view duration:', error);
    }
  }

  // Track time on page
  let menuStartTime = Date.now();
  let dishStartTime = null;
  let currentDishViewId = null;

  function trackMenuDuration() {
    const duration = Math.floor((Date.now() - menuStartTime) / 1000);
    if (duration > 5) { // Only track if spent more than 5 seconds
      updateMenuViewDuration(duration);
    }
  }

  // Initialize tracking
  function init() {
    if (!CONFIG.restaurantId) {
      console.warn('MenuAR Analytics: RESTAURANT_ID not set');
      return;
    }

    // Track initial menu view
    trackMenuView();

    // Track menu duration when user leaves
    window.addEventListener('beforeunload', trackMenuDuration);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        trackMenuDuration();
      }
    });

    // Track dish clicks
    document.addEventListener('click', (e) => {
      const dishElement = e.target.closest('[data-dish-id]');
      if (dishElement) {
        const dishId = parseInt(dishElement.dataset.dishId);
        const dishName = dishElement.dataset.dishName || '';
        const categoryId = dishElement.dataset.categoryId ? parseInt(dishElement.dataset.categoryId) : null;
        const categoryName = dishElement.dataset.categoryName || '';
        const addedToCart = dishElement.dataset.addedToCart === 'true';
        
        trackDishView(dishId, dishName, categoryId, categoryName, addedToCart);
      }

      const categoryElement = e.target.closest('[data-category-id]');
      if (categoryElement) {
        const categoryId = parseInt(categoryElement.dataset.categoryId);
        const categoryName = categoryElement.dataset.categoryName || '';
        
        trackCategoryView(categoryId, categoryName);
      }
    }, true);

    // Expose tracking functions globally for custom integration
    window.MenuARAnalytics = {
      trackDishView,
      trackCategoryView,
      getSessionId,
    };
  }

  // Start tracking when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
