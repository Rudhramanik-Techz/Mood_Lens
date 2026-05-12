# 🚀 How to Load MoodLens into Chrome

## Complete Step-by-Step Guide

### Part 1: Get Your HuggingFace API Token (2 minutes)

1. **Visit HuggingFace**
   - Open your browser and go to: https://huggingface.co/

2. **Create Account or Login**
   - If you don't have an account, click "Sign Up" (it's free!)
   - If you have an account, click "Login"

3. **Navigate to Access Tokens**
   - Click your profile picture (top-right)
   - Select "Settings"
   - Click "Access Tokens" in the left sidebar
   - OR go directly to: https://huggingface.co/settings/tokens

4. **Create New Token**
   - Click the "New token" button
   - **Name**: Enter "MoodLens" (or any name you like)
   - **Role**: Select "Read" (this is all we need)
   - Click "Generate a token"

5. **Copy Your Token**
   - Your token will appear (it starts with `hf_`)
   - Click the copy button or select and copy it
   - **IMPORTANT**: Keep this token safe! You'll need it in Part 3

---

### Part 2: Load Extension into Chrome (1 minute)

1. **Open Chrome Extensions Page**
   - Open Google Chrome
   - In the address bar, type: `chrome://extensions/`
   - Press Enter

2. **Enable Developer Mode**
   - Look at the top-right corner of the page
   - Find the "Developer mode" toggle switch
   - Click it to turn it ON (it should turn blue)

3. **Load the Extension**
   - Look at the top-left corner
   - Click the "Load unpacked" button
   - A file browser window will open

4. **Select the Extension Folder**
   - Navigate to where you saved the MoodLens files
   - Select the `sentiment_analysis` folder
   - Click "Select Folder" (or "Open" on Mac)

5. **Verify Installation**
   - You should now see "MoodLens" in your extensions list
   - It should show: "Real-time emotion detection as you type ✨"
   - Look for the purple smiley face icon in your Chrome toolbar
   - If you don't see it, click the puzzle piece icon and pin MoodLens

---

### Part 3: Configure Your API Token (30 seconds)

1. **Open MoodLens Popup**
   - Click the MoodLens icon (purple smiley) in your Chrome toolbar
   - A popup window will appear

2. **Enter Your Token**
   - Find the "HuggingFace API Token" input field
   - Paste your token from Part 1 (the one starting with `hf_`)
   - Optional: Click the eye icon (👁️) to verify you pasted it correctly

3. **Save Your Token**
   - Click the "Save Key" button (purple gradient button)
   - Wait for the confirmation message

4. **Confirm Success**
   - You should see: "✓ API key saved successfully!" in green
   - The checkmark means everything is configured correctly!

---

### Part 4: Test MoodLens (1 minute)

#### Option A: Use the Test Page

1. **Open Test Page**
   - Navigate to the `sentiment_analysis` folder
   - Double-click `test.html` to open it in Chrome
   - OR drag `test.html` into a Chrome window

2. **Try It Out**
   - Click in any text box on the page
   - Type: "I'm so happy and excited about this!"
   - Wait about half a second
   - A cute emoji bubble should appear! 😄

#### Option B: Test on Real Websites

1. **Visit Any Website**
   - Try Twitter: https://twitter.com/compose/tweet
   - Try Gmail: https://mail.google.com/
   - Try Reddit: https://reddit.com/ (any comment box)

2. **Start Typing**
   - Click in any text box
   - Type at least 8 characters
   - Watch the magic happen!

---

## Visual Guide

```
┌─────────────────────────────────────────────────────────┐
│  Chrome Extensions Page (chrome://extensions/)          │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  [Developer mode]  ←── Turn this ON          [Toggle]   │
│                                                          │
│  [Load unpacked]  ←── Click this                        │
│                                                          │
│  ┌──────────────────────────────────────────┐          │
│  │  MoodLens                          v1.0.0 │          │
│  │  Real-time emotion detection as you type  │          │
│  │  ✨                                        │          │
│  │                                            │          │
│  │  [Details] [Remove] [Errors]              │          │
│  └──────────────────────────────────────────┘          │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## What You Should See

### After Loading Extension:
- ✅ MoodLens appears in chrome://extensions/
- ✅ Purple smiley icon in Chrome toolbar
- ✅ No error messages

### After Configuring Token:
- ✅ Green success message in popup
- ✅ "Enable MoodLens" toggle is ON

### After Typing:
- ✅ Cute emoji bubble appears next to text box
- ✅ Shows emotion (e.g., "Joy · 98%")
- ✅ Animates smoothly
- ✅ Follows text box when scrolling

---

## Troubleshooting

### "Load unpacked" button is grayed out
→ Make sure "Developer mode" toggle is ON (top-right)

### Extension doesn't appear after loading
→ Make sure you selected the `sentiment_analysis` folder, not a parent folder
→ Check that `manifest.json` is in the root of the selected folder

### Can't find MoodLens icon in toolbar
→ Click the puzzle piece icon in Chrome toolbar
→ Find MoodLens in the list
→ Click the pin icon next to it

### "API key not set" error
→ Open MoodLens popup (click the icon)
→ Make sure you pasted the token correctly
→ Token must start with `hf_`
→ Click "Save Key" button

### Widget doesn't appear when typing
→ Make sure "Enable MoodLens" is ON in the popup
→ Type at least 8 characters
→ Wait about 600ms (less than a second)
→ Refresh the webpage and try again

### "Offline" or error in widget
→ Check your internet connection
→ Verify your HuggingFace token is valid
→ Try again in a minute (API rate limits)

---

## Quick Reference

| Step | Action | Expected Result |
|------|--------|----------------|
| 1 | Get HF token | Token starting with `hf_` |
| 2 | Load extension | MoodLens in extensions list |
| 3 | Save token | Green checkmark message |
| 4 | Type in text box | Emoji bubble appears |

---

## File Structure Check

Make sure your `sentiment_analysis` folder contains:

```
sentiment_analysis/
├── manifest.json          ✓ Required
├── background.js          ✓ Required
├── content.js             ✓ Required
├── popup.html             ✓ Required
├── popup.js               ✓ Required
├── popup.css              ✓ Required
├── styles/
│   └── widget.css         ✓ Required
└── icons/
    ├── icon16.png         ✓ Required
    ├── icon48.png         ✓ Required
    └── icon128.png        ✓ Required
```

---

## Next Steps

Once everything is working:

1. **Customize Settings**
   - Open MoodLens popup
   - Toggle features on/off
   - Try sound effects!

2. **Test Different Emotions**
   - Type happy messages → 😄
   - Type sad messages → 😢
   - Type angry messages → 😠

3. **Use on Your Favorite Sites**
   - Twitter, Gmail, Reddit, Notion
   - Any website with text boxes!

4. **Check Emotion History**
   - Open MoodLens popup
   - See your last 5 detected emotions

---

## Support

- 📖 Full documentation: `README.md`
- ✅ Installation checklist: `CHECKLIST.md`
- 🧪 Test page: `test.html`
- ⚡ Quick reference: `QUICK_START.txt`

---

**You're all set! Enjoy using MoodLens! ✨😄**
