// Popup script for MoodLens
document.addEventListener('DOMContentLoaded', async () => {
  const apiTokenInput = document.getElementById('apiToken');
  const toggleTokenBtn = document.getElementById('toggleToken');
  const saveTokenBtn = document.getElementById('saveToken');
  const saveStatus = document.getElementById('saveStatus');
  
  const enableToggle = document.getElementById('enableToggle');
  const confidenceToggle = document.getElementById('confidenceToggle');
  const autoHideToggle = document.getElementById('autoHideToggle');
  const soundToggle = document.getElementById('soundToggle');
  
  const emotionHistory = document.getElementById('emotionHistory');

  // Load saved settings
  const settings = await chrome.storage.local.get([
    'hfToken',
    'enabled',
    'showConfidence',
    'autoHide',
    'soundEnabled',
    'emotionHistory'
  ]);

  if (settings.hfToken) {
    apiTokenInput.value = settings.hfToken;
    showStatus('✓ API key saved', 'success');
  }

  enableToggle.checked = settings.enabled !== false;
  confidenceToggle.checked = settings.showConfidence !== false;
  autoHideToggle.checked = settings.autoHide === true;
  soundToggle.checked = settings.soundEnabled !== false;

  // Display emotion history
  if (settings.emotionHistory && settings.emotionHistory.length > 0) {
    displayEmotionHistory(settings.emotionHistory);
  } else {
    emotionHistory.innerHTML = '<p style="color: #9CA3AF; font-size: 12px;">No emotions detected yet</p>';
  }

  // Toggle password visibility
  toggleTokenBtn.addEventListener('click', () => {
    const type = apiTokenInput.type === 'password' ? 'text' : 'password';
    apiTokenInput.type = type;
    toggleTokenBtn.textContent = type === 'password' ? '👁️' : '🙈';
  });

  // Save API token
  saveTokenBtn.addEventListener('click', async () => {
    const token = apiTokenInput.value.trim();
    
    if (!token) {
      showStatus('Please enter a token', 'error');
      return;
    }

    if (!token.startsWith('hf_')) {
      showStatus('Invalid token format', 'error');
      return;
    }

    await chrome.storage.local.set({ hfToken: token });
    showStatus('✓ API key saved successfully!', 'success');
  });

  // Save settings on toggle change
  enableToggle.addEventListener('change', async () => {
    await chrome.storage.local.set({ enabled: enableToggle.checked });
  });

  confidenceToggle.addEventListener('change', async () => {
    await chrome.storage.local.set({ showConfidence: confidenceToggle.checked });
  });

  autoHideToggle.addEventListener('change', async () => {
    await chrome.storage.local.set({ autoHide: autoHideToggle.checked });
  });

  soundToggle.addEventListener('change', async () => {
    await chrome.storage.local.set({ soundEnabled: soundToggle.checked });
  });

  function showStatus(message, type) {
    saveStatus.textContent = message;
    saveStatus.className = `save-status ${type}`;
    
    if (type === 'success') {
      setTimeout(() => {
        saveStatus.textContent = '';
        saveStatus.className = 'save-status';
      }, 3000);
    }
  }

  function displayEmotionHistory(history) {
    emotionHistory.innerHTML = '';
    
    history.forEach(item => {
      const chip = document.createElement('div');
      chip.className = 'emotion-chip';
      
      const emoji = document.createElement('div');
      emoji.className = 'emotion-chip-emoji';
      emoji.textContent = item.emoji;
      
      const time = document.createElement('div');
      time.className = 'emotion-chip-time';
      time.textContent = formatTime(item.timestamp);
      
      chip.appendChild(emoji);
      chip.appendChild(time);
      emotionHistory.appendChild(chip);
    });
  }

  function formatTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    if (diff < 60000) return 'just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return `${Math.floor(diff / 86400000)}d ago`;
  }
});
