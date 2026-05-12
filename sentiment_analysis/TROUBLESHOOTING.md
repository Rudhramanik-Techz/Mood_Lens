# MoodLens Troubleshooting Guide

## ✅ Fixed Issues

### content.js Error - RESOLVED
**Issue:** The content.js file was truncated and had syntax errors.
**Status:** ✅ Fixed - File is now complete with all methods properly closed.

---

## Common Issues & Solutions

### 1. Extension Won't Load

**Symptoms:**
- Error when clicking "Load unpacked"
- Extension doesn't appear in chrome://extensions/

**Solutions:**
- ✅ Make sure you selected the `sentiment_analysis` folder (not a parent folder)
- ✅ Verify `manifest.json` exists in the root of the folder
- ✅ Check that Developer mode is enabled (toggle top-right)
- ✅ Look for error messages in the extension card

**How to verify:**
```bash
# Check file structure
ls sentiment_analysis/
# Should show: manifest.json, content.js, background.js, popup.html, etc.
```

---

### 2. Widget Not Appearing

**Symptoms:**
- Extension loads but no emoji bubble appears when typing

**Solutions:**

**A. Check Extension is Enabled**
- Go to chrome://extensions/
- Make sure MoodLens toggle is ON (blue)

**B. Check Settings**
- Click MoodLens icon
- Verify "Enable MoodLens" toggle is ON
- Make sure API token is saved

**C. Check Text Length**
- Type at least 8 characters
- Wait ~600ms after typing

**D. Refresh the Page**
- Press F5 or Ctrl+R
- Try typing again

**E. Check Console for Errors**
- Press F12 to open DevTools
- Go to Console tab
- Look for red error messages
- Share errors if you need help

---

### 3. API Token Issues

**Symptoms:**
- "API key not set" error
- "🔑" emoji appears in widget
- "Offline" message

**Solutions:**

**A. Verify Token Format**
- Token must start with `hf_`
- No spaces before or after
- Copy directly from HuggingFace

**B. Save Token Properly**
- Open MoodLens popup
- Paste token in input field
- Click "Save Key" button
- Wait for green checkmark

**C. Check Token Validity**
- Go to https://huggingface.co/settings/tokens
- Verify token exists and is active
- Make sure it has "Read" permission

**D. Test Token Manually**
```bash
# Test in terminal (replace YOUR_TOKEN)
curl https://api-inference.huggingface.co/models/j-hartmann/emotion-english-distilroberta-base \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"inputs": "I am so happy today!"}'
```

---

### 4. Widget Position Issues

**Symptoms:**
- Widget appears in wrong location
- Widget is cut off
- Widget overlaps text

**Solutions:**
- ✅ Widget automatically flips to left if no space on right
- ✅ Try zooming out (Ctrl + Mouse wheel)
- ✅ Scroll the page - widget should follow
- ✅ Resize browser window - widget should reposition

---

### 5. No Emotion Detection

**Symptoms:**
- Widget appears but shows "..." forever
- No emoji appears

**Solutions:**

**A. Check Internet Connection**
- Make sure you're online
- Try opening https://huggingface.co/ in browser

**B. Check API Rate Limits**
- Free HuggingFace API has rate limits
- Wait 1-2 minutes and try again
- Consider upgrading HuggingFace plan if needed

**C. Check Background Script**
- Go to chrome://extensions/
- Find MoodLens
- Click "service worker" link
- Check console for errors

---

### 6. Sounds Not Playing

**Symptoms:**
- No sound when emotion changes

**Solutions:**
- ✅ Check "Sound effects" toggle is ON in popup
- ✅ Unmute your computer
- ✅ Check browser isn't muted (right-click Chrome tab)
- ✅ Some browsers block audio - try clicking in page first

---

### 7. Extension Slowing Down Browser

**Symptoms:**
- Typing feels laggy
- Page loads slowly

**Solutions:**
- ✅ This shouldn't happen - extension uses efficient debouncing
- ✅ Try disabling other extensions to isolate issue
- ✅ Check if specific website is the problem
- ✅ Clear browser cache

---

### 8. Widget Appears on Wrong Elements

**Symptoms:**
- Widget appears on tiny input boxes
- Widget appears on search bars

**Solutions:**
- This is expected behavior - extension works on ALL text inputs
- Widget only appears for elements > 50px wide and > 30px tall
- You can click away to hide it

---

### 9. Emotion History Not Showing

**Symptoms:**
- Popup shows "No emotions detected yet"

**Solutions:**
- ✅ Type in a text box first (at least 8 characters)
- ✅ Wait for emotion to be detected
- ✅ Open popup again - history should appear
- ✅ History only stores last 5 emotions

---

### 10. Dark Mode Issues

**Symptoms:**
- Widget hard to see in dark mode
- Colors look wrong

**Solutions:**
- ✅ Extension auto-detects dark mode
- ✅ Try toggling system dark mode
- ✅ Refresh page after changing mode

---

## Debugging Steps

### Step 1: Check Extension Status
```
1. Go to chrome://extensions/
2. Find MoodLens
3. Check for errors (red text)
4. Click "Errors" button if present
```

### Step 2: Check Console Logs
```
1. Open any webpage
2. Press F12
3. Go to Console tab
4. Type in a text box
5. Look for "MoodLens" messages
```

### Step 3: Check Background Script
```
1. Go to chrome://extensions/
2. Find MoodLens
3. Click "service worker" (or "background page")
4. Check console for errors
```

### Step 4: Check Storage
```
1. Press F12 on any page
2. Go to Application tab
3. Expand "Storage" → "Extension Storage"
4. Find your extension
5. Check if hfToken exists
```

### Step 5: Reload Extension
```
1. Go to chrome://extensions/
2. Find MoodLens
3. Click refresh icon (circular arrow)
4. Try again
```

---

## Error Messages Explained

| Error | Meaning | Solution |
|-------|---------|----------|
| "API key not set" | No token saved | Add token in popup |
| "Offline" | Can't reach API | Check internet/token |
| "Error" | General failure | Check console logs |
| "🤔" emoji | Something wrong | Check settings |
| Widget stuck on "..." | API not responding | Wait or check token |

---

## Still Having Issues?

### Collect Debug Info

1. **Extension Version**
   - Go to chrome://extensions/
   - Find MoodLens version number

2. **Browser Info**
   - Chrome version: chrome://version/
   - Operating system

3. **Console Errors**
   - Press F12
   - Copy any red error messages

4. **Steps to Reproduce**
   - What website?
   - What did you type?
   - What happened vs. what you expected?

### Reset Extension

If all else fails, try a clean reinstall:

```
1. Go to chrome://extensions/
2. Remove MoodLens
3. Close all Chrome windows
4. Reopen Chrome
5. Load extension again
6. Re-enter API token
```

---

## Performance Tips

- ✅ Extension uses 600ms debounce - this is intentional
- ✅ API responses are cached for 30 seconds
- ✅ Widget only appears for text boxes > 50x30px
- ✅ MutationObserver is efficient and won't slow down pages

---

## Known Limitations

- ⚠️ Requires internet connection (API-based)
- ⚠️ Free HuggingFace API has rate limits
- ⚠️ Minimum 8 characters needed for detection
- ⚠️ Some websites may block content scripts
- ⚠️ Audio may not work on some pages (browser security)

---

## Quick Fixes Checklist

- [ ] Extension is enabled in chrome://extensions/
- [ ] Developer mode is ON
- [ ] API token is saved (starts with hf_)
- [ ] "Enable MoodLens" toggle is ON in popup
- [ ] Typing at least 8 characters
- [ ] Internet connection is active
- [ ] Page has been refreshed
- [ ] No console errors (F12)

---

**If you've tried everything and it still doesn't work, the issue might be:**
- HuggingFace API is down (check https://status.huggingface.co/)
- Your token was revoked (check HuggingFace settings)
- Browser security settings blocking extension
- Conflicting extension installed

Try the extension on the included `test.html` file first to isolate the issue!
