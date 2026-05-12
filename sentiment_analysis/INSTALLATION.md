# MoodLens Installation Guide

## Quick Start (5 minutes)

### 1. Get Your HuggingFace API Token

**Option A: If you already have a HuggingFace account**
- Go to https://huggingface.co/settings/tokens
- Click "New token"
- Name it "MoodLens" 
- Select "Read" permission
- Click "Generate"
- Copy the token (it starts with `hf_`)

**Option B: Create a new account**
- Go to https://huggingface.co/join
- Sign up (it's free!)
- Verify your email
- Go to Settings → Access Tokens
- Create a new token as described above

### 2. Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in your address bar
   - OR click the puzzle icon → "Manage Extensions"

2. **Enable Developer Mode**
   - Look for the toggle in the top-right corner
   - Turn it ON (it should turn blue)

3. **Load the Extension**
   - Click the "Load unpacked" button (top-left)
   - Navigate to and select the `sentiment_analysis` folder
   - Click "Select Folder"

4. **Verify Installation**
   - You should see "MoodLens" appear in your extensions list
   - The MoodLens icon (purple smiley) should appear in your toolbar
   - If you don't see it, click the puzzle icon and pin MoodLens

### 3. Configure Your API Token

1. **Open MoodLens Popup**
   - Click the MoodLens icon in your Chrome toolbar

2. **Enter Your Token**
   - Paste your HuggingFace token in the input field
   - Click the eye icon (👁️) if you want to see what you're pasting
   - Click "Save Key"

3. **Confirm Success**
   - You should see: "✓ API key saved successfully!"
   - The green checkmark means you're ready to go!

### 4. Test It Out

1. **Go to any website with a text box**
   - Try Twitter: https://twitter.com/compose/tweet
   - Try Gmail: https://mail.google.com/
   - Or just use any website with a comment box

2. **Start typing**
   - Click in the text box
   - Type at least 8 characters
   - Wait about 600ms (less than a second)

3. **See the magic!**
   - A cute emoji bubble should appear next to your text box
   - It shows the emotion of what you're typing
   - Try typing happy things, sad things, angry things!

## Troubleshooting

### "The extension is not loading"
- Make sure you selected the `sentiment_analysis` folder, not a parent folder
- Check that all files are present (manifest.json, content.js, etc.)
- Try reloading the extension: click the refresh icon on the extension card

### "Widget is not appearing"
- Open the MoodLens popup and check that "Enable MoodLens" is ON
- Make sure you saved your API token
- Type at least 8 characters in the text box
- Refresh the webpage and try again

### "API key not set" error
- Click the MoodLens icon
- Make sure your token is pasted correctly
- Token should start with `hf_`
- Click "Save Key" button

### "Offline" or error message in widget
- Check your internet connection
- Verify your HuggingFace token is valid
- The free HuggingFace API has rate limits - wait a minute and try again

### Widget appears in weird position
- This is normal! The widget automatically adjusts based on available space
- If the text box is near the right edge, the widget flips to the left side

## Testing Suggestions

Try these phrases to see different emotions:

- **Joy**: "I'm so happy and excited about this amazing day!"
- **Sadness**: "I feel really down and disappointed about everything."
- **Anger**: "This is absolutely infuriating and unacceptable!"
- **Fear**: "I'm terrified and worried something bad will happen."
- **Surprise**: "Wow, I can't believe this just happened!"
- **Disgust**: "This is absolutely revolting and gross."
- **Neutral**: "The meeting is scheduled for 3pm tomorrow."

## Advanced Configuration

### Customize Settings

Open the MoodLens popup to access:

- **Show confidence %**: See how confident the AI is (e.g., "Joy · 98%")
- **Auto-hide after 3s**: Widget disappears automatically
- **Sound effects**: Hear a soft chime when emotions change

### View Emotion History

The popup shows your last 5 detected emotions with timestamps!

## Uninstalling

1. Go to `chrome://extensions/`
2. Find MoodLens
3. Click "Remove"
4. Confirm removal

Your API token will be deleted from Chrome storage.

## Need Help?

- Check the main README.md for more details
- Make sure you're using the latest version of Chrome
- Try disabling other extensions that might interfere

## Privacy Note

- Your text is sent to HuggingFace's API for analysis
- Nothing is stored on any server by MoodLens
- Your API token stays in your browser's local storage
- Only the last 5 emotions are saved locally for the history feature

---

**Enjoy using MoodLens! ✨**
