// Content script for MoodLens
class MoodLensWidget {
  constructor(targetElement) {
    this.target = targetElement;
    this.widget = null;
    this.debounceTimer = null;
    this.lastText = '';
    this.emotionHistory = [];
    this.repeatCount = 0;
    this.lastEmotion = null;
    this.hideTimer = null;
    
    this.init();
  }

  init() {
    this.createWidget();
    this.attachListeners();
    this.positionWidget();
  }

  createWidget() {
    this.widget = document.createElement('div');
    this.widget.className = 'ml-widget ml-hidden';
    this.widget.innerHTML = `
      <div class="ml-widget-content">
        <div class="ml-emoji"></div>
        <div class="ml-label"></div>
      </div>
      <div class="ml-tail"></div>
    `;
    document.body.appendChild(this.widget);
  }

  attachListeners() {
    // Input listener with debounce
    this.target.addEventListener('input', () => {
      clearTimeout(this.debounceTimer);
      clearTimeout(this.hideTimer);
      
      const text = this.getTextContent();
      
      if (text.length >= 8 && text !== this.lastText) {
        this.showLoading();
        this.debounceTimer = setTimeout(() => {
          this.analyzeText(text);
        }, 600);
      } else if (text.length < 8) {
        this.hide();
      }
    });

    // Focus/blur handlers
    this.target.addEventListener('focus', () => {
      clearTimeout(this.hideTimer);
      if (this.lastText.length >= 8) {
        this.widget.classList.remove('ml-hidden');
      }
    });

    this.target.addEventListener('blur', () => {
      this.hideTimer = setTimeout(() => {
        this.hide();
      }, 1500);
    });

    // Reposition on scroll and resize
    window.addEventListener('scroll', () => this.positionWidget(), true);
    window.addEventListener('resize', () => this.positionWidget());
  }

  getTextContent() {
    if (this.target.tagName === 'TEXTAREA' || this.target.tagName === 'INPUT') {
      return this.target.value;
    }
    return this.target.textContent || this.target.innerText || '';
  }

  showLoading() {
    this.widget.classList.remove('ml-hidden');
    const emoji = this.widget.querySelector('.ml-emoji');
    const label = this.widget.querySelector('.ml-label');
    
    emoji.innerHTML = '<div class="ml-loading-dots"><span></span><span></span><span></span></div>';
    label.textContent = '';
    
    this.positionWidget();
  }

  async analyzeText(text) {
    this.lastText = text;

    try {
      // Check if extension context is still valid
      if (!chrome.runtime?.id) {
        console.log('MoodLens: Extension context invalidated. Please refresh the page.');
        this.showError('Refresh page');
        return;
      }

      const settings = await chrome.storage.local.get(['enabled', 'showConfidence', 'soundEnabled']);
      
      if (settings.enabled === false) {
        this.hide();
        return;
      }

      const response = await chrome.runtime.sendMessage({
        type: 'ANALYZE',
        text: text
      });

      if (!response) {
        this.showError('Refresh page');
        return;
      }

      if (response.error) {
        this.showError(response.message || 'Offline');
        return;
      }

      this.showEmotion(response, settings.showConfidence !== false);
      
      // Play sound if enabled
      if (settings.soundEnabled !== false && response.emotion !== this.lastEmotion) {
        this.playSound();
      }

      // Track emotion history
      this.trackEmotion(response);
      
      // Check for repeats (Easter egg)
      if (response.emotion === this.lastEmotion) {
        this.repeatCount++;
        if (this.repeatCount === 3) {
          this.widget.classList.add('ml-wobble');
          setTimeout(() => this.widget.classList.remove('ml-wobble'), 500);
        }
      } else {
        this.repeatCount = 1;
      }
      
      this.lastEmotion = response.emotion;

    } catch (error) {
      // Handle extension context invalidated error
      if (error.message && error.message.includes('Extension context invalidated')) {
        console.log('MoodLens: Extension reloaded. Please refresh the page.');
        this.showError('Refresh page');
      } else {
        console.error('MoodLens error:', error);
        this.showError('Error');
      }
    }
  }

  showEmotion(data, showConfidence) {
    const emoji = this.widget.querySelector('.ml-emoji');
    const label = this.widget.querySelector('.ml-label');
    
    emoji.textContent = data.emoji;
    emoji.classList.add('ml-emoji-pop');
    setTimeout(() => emoji.classList.remove('ml-emoji-pop'), 400);
    
    const confidence = Math.round(data.score * 100);
    label.textContent = showConfidence 
      ? `${data.label} · ${confidence}%`
      : data.label;
    
    this.widget.style.setProperty('--emotion-color', data.color);
    this.widget.classList.remove('ml-hidden', 'ml-error');
    this.widget.classList.add('ml-active');
    
    this.positionWidget();
  }

  showError(message) {
    const emoji = this.widget.querySelector('.ml-emoji');
    const label = this.widget.querySelector('.ml-label');
    
    emoji.textContent = '🤔';
    label.textContent = message;
    
    this.widget.classList.add('ml-error');
    this.widget.classList.remove('ml-hidden');
    
    this.positionWidget();
  }

  hide() {
    this.widget.classList.add('ml-hidden');
  }

  positionWidget() {
    const rect = this.target.getBoundingClientRect();
    const widgetRect = this.widget.getBoundingClientRect();
    
    const spaceRight = window.innerWidth - rect.right;
    const spaceLeft = rect.left;
    
    // Flip to left if not enough space on right
    const flipToLeft = spaceRight < widgetRect.width + 20 && spaceLeft > widgetRect.width + 20;
    
    if (flipToLeft) {
      this.widget.style.left = `${rect.left - widgetRect.width - 10}px`;
      this.widget.classList.add('ml-flipped');
    } else {
      this.widget.style.left = `${rect.right + 10}px`;
      this.widget.classList.remove('ml-flipped');
    }
    
    this.widget.style.top = `${rect.top + rect.height / 2 - widgetRect.height / 2}px`;
  }

  async trackEmotion(data) {
    this.emotionHistory.unshift({
      emoji: data.emoji,
      emotion: data.emotion,
      timestamp: Date.now()
    });

    if (this.emotionHistory.length > 5) {
      this.emotionHistory = this.emotionHistory.slice(0, 5);
    }

    // Save to storage for popup
    await chrome.storage.local.set({ emotionHistory: this.emotionHistory });
  }

  playSound() {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(220, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(440, audioContext.currentTime + 0.08);
      
      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.08);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.08);
    } catch (e) {
      // Silently fail if audio context not available
    }
  }

  destroy() {
    if (this.widget) {
      this.widget.remove();
    }
    clearTimeout(this.debounceTimer);
    clearTimeout(this.hideTimer);
  }
}


// Widget manager
class MoodLensManager {
  constructor() {
    this.widgets = new WeakMap();
    this.init();
  }

  init() {
    // Initial scan
    this.scanAndAttach();

    // Watch for dynamically added elements
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.addedNodes.length) {
          this.scanAndAttach();
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  scanAndAttach() {
    const textareas = document.querySelectorAll('textarea');
    const editables = document.querySelectorAll('[contenteditable="true"]');
    
    const allElements = [...textareas, ...editables];
    
    allElements.forEach(element => {
      if (!this.widgets.has(element)) {
        // Skip if element is too small or hidden
        const rect = element.getBoundingClientRect();
        if (rect.width < 50 || rect.height < 30) return;
        
        const widget = new MoodLensWidget(element);
        this.widgets.set(element, widget);
      }
    });
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // Check if extension context is valid before initializing
    if (chrome.runtime?.id) {
      new MoodLensManager();
    }
  });
} else {
  // Check if extension context is valid before initializing
  if (chrome.runtime?.id) {
    new MoodLensManager();
  }
}
