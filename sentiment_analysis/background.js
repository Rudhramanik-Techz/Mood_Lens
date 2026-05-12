// Background service worker for MoodLens
const EMOTION_CONFIG = {
  joy: { emoji: '😄', color: '#FFF9C4' },
  anger: { emoji: '😠', color: '#FFEBEE' },
  fear: { emoji: '😨', color: '#EDE7F6' },
  disgust: { emoji: '🤢', color: '#E8F5E9' },
  sadness: { emoji: '😢', color: '#E3F2FD' },
  surprise: { emoji: '😲', color: '#FFF3E0' },
  neutral: { emoji: '😐', color: '#F5F5F5' }
};

// Simple in-memory cache
const cache = new Map();
const CACHE_DURATION = 30000; // 30 seconds

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'ANALYZE') {
    analyzeEmotion(request.text)
      .then(result => {
        // Check if the context is still valid before responding
        try {
          sendResponse(result);
        } catch (error) {
          console.log('MoodLens: Could not send response, context may be invalidated');
        }
      })
      .catch(error => {
        try {
          sendResponse({ 
            emotion: 'neutral', 
            emoji: '🤔', 
            score: 0,
            color: '#F5F5F5',
            error: true,
            message: 'Error'
          });
        } catch (e) {
          console.log('MoodLens: Could not send error response');
        }
      });
    return true; // Keep channel open for async response
  }
});

async function analyzeEmotion(text) {
  // Check cache first
  const cacheKey = text.trim().toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.result;
  }

  // Easter egg: if text contains only emojis
  if (/^[\p{Emoji}\s]+$/u.test(text.trim())) {
    return {
      emotion: 'mirroring',
      emoji: '🪞',
      score: 1.0,
      color: '#E1F5FE',
      label: 'Mirroring'
    };
  }

  // Get API token from storage
  const storage = await chrome.storage.local.get(['hfToken', 'enabled']);
  
  if (!storage.enabled) {
    return {
      emotion: 'neutral',
      emoji: '😐',
      score: 0,
      color: '#F5F5F5',
      error: true
    };
  }

  // DEVELOPMENT ONLY: Hardcoded token (replace with your token)
  // Remove this before sharing the extension!
  const HARDCODED_TOKEN = ''; // Replace with your actual token
  
  const apiToken = storage.hfToken || HARDCODED_TOKEN;

  if (!apiToken || apiToken === 'hf_YOUR_TOKEN_HERE') {
    return {
      emotion: 'neutral',
      emoji: '🔑',
      score: 0,
      color: '#F5F5F5',
      error: true,
      message: 'API key not set'
    };
  }

  try {
    const response = await fetch('https://router.huggingface.co/hf-inference/models/j-hartmann/emotion-english-distilroberta-base', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: text })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    // Handle array response format
    const emotions = Array.isArray(data) ? data[0] : data;
    
    // Find emotion with highest score
    let topEmotion = emotions.reduce((max, curr) => 
      curr.score > max.score ? curr : max
    );

    const emotionLabel = topEmotion.label.toLowerCase();
    const config = EMOTION_CONFIG[emotionLabel] || EMOTION_CONFIG.neutral;

    const result = {
      emotion: emotionLabel,
      emoji: config.emoji,
      score: topEmotion.score,
      color: config.color,
      label: emotionLabel.charAt(0).toUpperCase() + emotionLabel.slice(1)
    };

    // Cache the result
    cache.set(cacheKey, { result, timestamp: Date.now() });

    // Clean old cache entries
    if (cache.size > 50) {
      const firstKey = cache.keys().next().value;
      cache.delete(firstKey);
    }

    return result;

  } catch (error) {
    console.error('MoodLens API error:', error);
    return {
      emotion: 'neutral',
      emoji: '🤔',
      score: 0,
      color: '#F5F5F5',
      error: true,
      message: 'Offline'
    };
  }
}
