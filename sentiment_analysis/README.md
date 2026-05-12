# MoodLens ✨

A Chrome extension that detects emotions in real-time as you type, displaying them as cute animated emoji bubbles next to any text box on any website.

## Features

- 🎯 Works on **any website** (Twitter, Gmail, Reddit, Notion, etc.)
- 😄 Real-time emotion detection using HuggingFace AI
- 🎨 Beautiful animated emoji widget that follows text boxes
- 🔊 Optional sound effects on emotion changes
- 📊 Confidence percentage display
- 🌙 Dark mode support
- 📱 Responsive positioning (flips to left if needed)
- 🎭 Detects 7 emotions: joy, anger, fear, disgust, sadness, surprise, neutral

## Installation

### Step 1: Get a HuggingFace API Token

1. Go to [HuggingFace](https://huggingface.co/) and create a free account
2. Navigate to Settings → Access Tokens
3. Create a new token with "Read" permissions
4. Copy the token (starts with `hf_`)

### Step 2: Load the Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **Load unpacked**
4. Select the `sentiment_analysis` folder
5. The MoodLens icon should appear in your extensions toolbar

### Step 3: Configure the Extension

1. Click the MoodLens icon in your toolbar
2. Paste your HuggingFace API token in the input field
3. Click **Save Key**
4. You should see a green checkmark: "✓ API key saved successfully!"

## Usage

1. Navigate to any website with text input (Twitter, Gmail, Reddit, etc.)
2. Click on any text box or textarea
3. Start typing (at least 8 characters)
4. Watch the emoji bubble appear showing your text's emotion!

The widget will:
- Appear next to the text box after 600ms of typing
- Update in real-time as you type
- Show the detected emotion with a cute animated emoji
- Display confidence percentage (if enabled)
- Hide when you click away from the text box

## Settings

Access settings by clicking the MoodLens icon:

- **Enable MoodLens**: Master on/off switch
- **Show confidence %**: Display emotion confidence score
- **Auto-hide after 3s**: Automatically hide widget after 3 seconds
- **Sound effects**: Play soft sounds when emotions change

## Tested Websites

- ✅ Twitter/X (compose tweets)
- ✅ Gmail (compose emails)
- ✅ Reddit (comments)
- ✅ Notion (editor)
- ✅ Any website with `<textarea>` or `contenteditable` elements

## Emotion Mapping

| Emotion  | Emoji | Color      |
|----------|-------|------------|
| Joy      | 😄    | Yellow     |
| Anger    | 😠    | Red        |
| Fear     | 😨    | Purple     |
| Disgust  | 🤢    | Green      |
| Sadness  | 😢    | Blue       |
| Surprise | 😲    | Orange     |
| Neutral  | 😐    | Gray       |

## Easter Eggs

- 🪞 Type only emojis and get a "mirroring" response
- 🎵 Widget wobbles if the same emotion repeats 3 times in a row

## Technical Details

- **Model**: j-hartmann/emotion-english-distilroberta-base
- **API**: HuggingFace Inference API
- **Debounce**: 600ms typing delay
- **Cache**: 30-second in-memory cache for repeated text
- **No dependencies**: Pure vanilla JavaScript and CSS

## Privacy

- All text analysis happens via HuggingFace API
- No data is stored or logged by the extension
- API token is stored locally in Chrome storage
- Recent emotion history (last 5) stored locally only

## Troubleshooting

### Widget not appearing?
- Check that MoodLens is enabled in the popup
- Verify your API token is saved correctly
- Make sure you're typing at least 8 characters
- Try refreshing the page

### "API key not set" error?
- Click the MoodLens icon and enter your HuggingFace token
- Make sure the token starts with `hf_`

### Widget appears in wrong position?
- The widget automatically flips to the left if there's not enough space on the right
- Try zooming out if the page is very narrow

## Development

Built with:
- Manifest V3
- Vanilla JavaScript (no frameworks)
- Pure CSS animations
- Web Audio API for sounds

## License

MIT License - Feel free to modify and use!

## Credits

Made with 💜 using HuggingFace's emotion detection model
