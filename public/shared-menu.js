/**
 * Shared Menu JavaScript Core
 * Common functions for AR menu system across all restaurants
 */

const MenuCore = {
  // Utility Functions
  utils: {
    resolveUrl(url) {
      if (!url) return '';
      if (url.startsWith('http://') || url.startsWith('https://')) return url;
      if (url.startsWith('/')) return url;
      return `/${url}`;
    },

    escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    },

    formatPrice(price) {
      return `INR ${Number(price).toFixed(0)}`;
    }
  },

  // Cart Management
  cart: {
    STORAGE_KEY: 'menu_cart',

    getCart() {
      try {
        const stored = localStorage.getItem(this.STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
      } catch (error) {
        console.error('Error reading cart:', error);
        return [];
      }
    },

    saveCart(cart) {
      try {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
      } catch (error) {
        console.error('Error saving cart:', error);
      }
    },

    addToCart(dish, quantity = 1) {
      const cart = this.getCart();
      const existingItem = cart.find(item => item.id === dish.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.push({
          id: dish.id,
          name: dish.name,
          price: dish.price,
          quantity,
          emoji: dish.emoji || ''
        });
      }
      
      this.saveCart(cart);
      return cart;
    },

    removeFromCart(dishId) {
      const cart = this.getCart().filter(item => item.id !== dishId);
      this.saveCart(cart);
      return cart;
    },

    updateQuantity(dishId, quantity) {
      const cart = this.getCart();
      const item = cart.find(item => item.id === dishId);
      
      if (item) {
        if (quantity <= 0) {
          return this.removeFromCart(dishId);
        }
        item.quantity = quantity;
        this.saveCart(cart);
      }
      
      return cart;
    },

    getCartTotal() {
      const cart = this.getCart();
      return cart.reduce((total, item) => total + (Number(item.price) * item.quantity), 0);
    },

    clearCart() {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  },

  // AR Model Viewer
  ar: {
    currentDishId: null,

    openModel(dishId, triggerBtn, dishes, config = {}) {
      const dish = dishes.find(d => Number(d.id) === Number(dishId));
      if (!dish || !dish.model_url) {
        alert('3D model not available for this dish.');
        return;
      }

      this.currentDishId = dishId;
      if (triggerBtn) triggerBtn.classList.add('loading');

      const viewer = document.getElementById(config.viewerId || 'mvViewer');
      const arBtn = document.getElementById(config.arBtnId || 'mvArBtn');
      const errorMsg = document.getElementById(config.errorMsgId || 'mvErrorMsg');

      if (errorMsg) errorMsg.classList.remove('visible');
      if (viewer) viewer.style.display = '';
      if (arBtn) {
        arBtn.classList.remove('ar-unavailable');
        arBtn.textContent = 'Place on table - AR';
      }

      const titleEl = document.getElementById(config.titleId || 'mvTitle');
      const priceEl = document.getElementById(config.priceId || 'mvPrice');
      
      if (titleEl) {
        titleEl.textContent = dish.name + (dish.size_variant ? ` - ${dish.size_variant}` : '');
      }
      if (priceEl) {
        priceEl.textContent = MenuCore.utils.formatPrice(dish.price);
      }

      const glbUrl = MenuCore.utils.resolveUrl(dish.model_url);
      const usdzUrl = dish.usdz_url ? MenuCore.utils.resolveUrl(dish.usdz_url) : null;

      if (viewer) {
        if (usdzUrl) viewer.setAttribute('ios-src', usdzUrl);
        else viewer.removeAttribute('ios-src');

        if (viewer.getAttribute('src') !== glbUrl) {
          viewer.setAttribute('src', glbUrl);
        }

        viewer.addEventListener('progress', () => {
          if (triggerBtn) triggerBtn.classList.remove('loading');
        }, { once: true });

        viewer.addEventListener('load', () => {
          if (!viewer.canActivateAR && arBtn) {
            arBtn.classList.add('ar-unavailable');
            arBtn.textContent = 'AR not available on this device';
          }
        }, { once: true });

        viewer.addEventListener('error', () => {
          if (viewer) viewer.style.display = 'none';
          if (errorMsg) errorMsg.classList.add('visible');
          if (triggerBtn) triggerBtn.classList.remove('loading');
        }, { once: true });
      }

      setTimeout(() => {
        if (triggerBtn) triggerBtn.classList.remove('loading');
      }, 550);

      const overlay = document.getElementById(config.overlayId || 'mvOverlay');
      if (overlay) {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
      }

      if (config.onComboRender) {
        config.onComboRender(dish);
      }
    },

    closeModel(config = {}) {
      const overlay = document.getElementById(config.overlayId || 'mvOverlay');
      const viewer = document.getElementById(config.viewerId || 'mvViewer');
      
      if (overlay) {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
      }
      
      this.currentDishId = null;
      
      setTimeout(() => {
        if (viewer) viewer.setAttribute('src', '');
      }, 360);
    },

    launchAR() {
      const viewer = document.getElementById('mvViewer');
      if (viewer && viewer.canActivateAR) {
        viewer.activateAR();
        return;
      }

      const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const isAndroid = /android/i.test(navigator.userAgent);

      if (isIOS) {
        alert('Open this page in Safari to use AR Quick Look.');
      } else if (isAndroid) {
        alert('Open this page in Chrome on Android to use ARCore.');
      } else {
        alert('AR works on supported mobile devices. Scan the QR code to continue on your phone.');
      }
    },

    setupTouchGestures(config = {}) {
      const sheet = document.getElementById(config.sheetId || 'mvSheet');
      if (!sheet) return;

      let touchStartY = 0;

      sheet.addEventListener('touchstart', e => {
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      sheet.addEventListener('touchend', e => {
        if (e.changedTouches[0].clientY - touchStartY > 90) {
          this.closeModel(config);
        }
      }, { passive: true });
    }
  },

  // Combo/Pairing System
  combos: {
    renderCombos(dish, dishes, comboMap, config = {}) {
      const section = document.getElementById(config.sectionId || 'comboSection');
      const chips = document.getElementById(config.chipsId || 'comboChips');

      if (!section || !chips) return;

      const comboNames = comboMap[(dish.name || '').toLowerCase()] || [];
      const comboItems = comboNames
        .map(name => dishes.find(item => (item.name || '').toLowerCase() === name.toLowerCase()))
        .filter(Boolean);

      if (comboItems.length === 0) {
        section.style.display = 'none';
        return;
      }

      chips.innerHTML = comboItems.map(item => `
        <div class="combo-chip" onclick="${config.onClickName || 'switchToCombo'}(${item.id})">
          <span class="combo-chip-emoji">${item.emoji || '*'}</span>
          <div class="combo-chip-info">
            <div class="combo-chip-name">${MenuCore.utils.escapeHtml(item.name)}</div>
            <div class="combo-chip-price">${MenuCore.utils.formatPrice(item.price)}</div>
          </div>
          <span class="combo-chip-add">+</span>
        </div>
      `).join('');

      section.style.display = 'block';
    },

    switchToCombo(dishId, dishes, config = {}) {
      const dish = dishes.find(item => item.id == dishId);
      if (!dish || !dish.model_url) return;

      MenuCore.ar.currentDishId = dishId;

      const titleEl = document.getElementById(config.titleId || 'mvTitle');
      const priceEl = document.getElementById(config.priceId || 'mvPrice');
      const viewer = document.getElementById(config.viewerId || 'mvViewer');

      if (titleEl) {
        titleEl.textContent = dish.name + (dish.size_variant ? ` - ${dish.size_variant}` : '');
      }
      if (priceEl) {
        priceEl.textContent = MenuCore.utils.formatPrice(dish.price);
      }

      if (viewer) {
        if (dish.usdz_url) viewer.setAttribute('ios-src', MenuCore.utils.resolveUrl(dish.usdz_url));
        else viewer.removeAttribute('ios-src');
        viewer.setAttribute('src', MenuCore.utils.resolveUrl(dish.model_url));
      }

      if (config.onComboRender) {
        config.onComboRender(dish);
      }

      const sheet = document.getElementById(config.sheetId || 'mvSheet');
      if (sheet) {
        sheet.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  },

  // QR Code Generation
  qr: {
    generate(containerId, url, options = {}) {
      const container = document.getElementById(containerId);
      if (!container || window.innerWidth < (options.minWidth || 700)) return;

      container.innerHTML = '';
      if (typeof QRCode !== 'function') return;

      try {
        new QRCode(container, {
          text: url || window.location.href,
          width: options.width || 128,
          height: options.height || 128,
          colorDark: options.colorDark || '#000000',
          colorLight: options.colorLight || '#ffffff',
          correctLevel: QRCode.CorrectLevel.H
        });
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    }
  },

  // API Client with Error Handling
  api: {
    async fetchMenu(restaurantId, options = {}) {
      try {
        const response = await fetch(`/api/menu/${restaurantId}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
      } catch (error) {
        console.error('Error fetching menu:', error);
        if (options.onError) {
          options.onError(error);
        } else {
          alert('Failed to load menu. Please try again.');
        }
        return null;
      }
    },

    async fetchRestaurants(options = {}) {
      try {
        const response = await fetch('/api/restaurants');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
      } catch (error) {
        console.error('Error fetching restaurants:', error);
        if (options.onError) {
          options.onError(error);
        }
        return null;
      }
    }
  },

  // Loading States
  loading: {
    show(elementId, message = 'Loading...') {
      const element = document.getElementById(elementId);
      if (element) {
        element.innerHTML = `<div class="loading-state">${message}</div>`;
        element.classList.add('loading');
      }
    },

    hide(elementId) {
      const element = document.getElementById(elementId);
      if (element) {
        element.classList.remove('loading');
      }
    }
  }
};

// Export for use in HTML files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MenuCore;
}
