# MoodLens Installation Checklist ✅

Use this checklist to ensure everything is set up correctly!

## Pre-Installation

- [ ] Chrome browser installed (version 88 or higher recommended)
- [ ] Internet connection active
- [ ] HuggingFace account created (or ready to create one)

## Installation Steps

### 1. HuggingFace Setup
- [ ] Visited https://huggingface.co/
- [ ] Created account or logged in
- [ ] Navigated to Settings → Access Tokens
- [ ] Created new token with "Read" permission
- [ ] Copied token (starts with `hf_`)

### 2. Chrome Extension Setup
- [ ] Opened `chrome://extensions/` in Chrome
- [ ] Enabled "Developer mode" toggle (top-right)
- [ ] Clicked "Load unpacked" button
- [ ] Selected the `sentiment_analysis` folder
- [ ] Extension appears in extensions list
- [ ] MoodLens icon visible in toolbar (or pinned it)

### 3. Configuration
- [ ] Clicked MoodLens icon in toolbar
- [ ] Pasted HuggingFace API token
- [ ] Clicked "Save Key" button
- [ ] Saw success message: "✓ API key saved successfully!"
- [ ] "Enable MoodLens" toggle is ON

### 4. Testing
- [ ] Opened test.html file in Chrome
- [ ] Clicked in a text box
- [ ] Typed at least 8 characters
- [ ] Widget appeared next to text box
- [ ] Emoji displayed correctly
- [ ] Tried different emotions (happy, sad, angry text)

## Optional Settings

- [ ] Configured "Show confidence %" (if desired)
- [ ] Configured "Auto-hide after 3s" (if desired)
- [ ] Configured "Sound effects" (if desired)

## Real-World Testing

Test on actual websites:

- [ ] Twitter/X - https://twitter.com/compose/tweet
- [ ] Gmail - https://mail.google.com/
- [ ] Reddit - any subreddit comment box
- [ ] Your favorite website with text input

## Troubleshooting Checks

If something isn't working:

- [ ] Extension is enabled in chrome://extensions/
- [ ] "Enable MoodLens" toggle is ON in popup
- [ ] API token is saved correctly
- [ ] Typing at least 8 characters
- [ ] Waited ~600ms after typing
- [ ] Page has been refreshed
- [ ] Internet connection is active
- [ ] No browser console errors (F12 → Console tab)

## Feature Verification

- [ ] Widget appears next to text boxes
- [ ] Widget shows emoji
- [ ] Widget shows emotion label
- [ ] Widget shows confidence % (if enabled)
- [ ] Widget animates smoothly
- [ ] Widget hides when clicking away
- [ ] Widget repositions on scroll
- [ ] Widget flips to left when near screen edge
- [ ] Sound plays on emotion change (if enabled)
- [ ] Emotion history shows in popup
- [ ] Dark mode works (if system is in dark mode)

## Performance Checks

- [ ] Widget appears within 1 second of typing
- [ ] No lag or stuttering while typing
- [ ] Page loads normally with extension active
- [ ] Multiple text boxes work simultaneously

## Success Criteria

You're all set when:

✅ Widget appears automatically when typing
✅ Emotions are detected accurately
✅ Widget looks cute and animated
✅ Works on multiple websites
✅ No errors in console

---

## Need Help?

If any checkbox above is unchecked and you can't fix it:

1. Check INSTALLATION.md for detailed instructions
2. Check README.md for troubleshooting section
3. Verify all files are present in sentiment_analysis folder
4. Try removing and re-loading the extension
5. Check Chrome console (F12) for error messages

## Quick Test Phrases

Copy these to test different emotions:

**Joy**: "I'm so happy and excited about this wonderful day!"
**Sadness**: "I feel really down and disappointed about everything."
**Anger**: "This is absolutely infuriating and completely unacceptable!"
**Fear**: "I'm terrified and worried that something bad will happen."
**Surprise**: "Wow, I can't believe this just happened to me!"
**Neutral**: "The meeting is scheduled for 3pm tomorrow afternoon."

---

**Congratulations! You're ready to use MoodLens! 🎉**
