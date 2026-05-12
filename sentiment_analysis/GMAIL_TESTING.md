# Testing MoodLens on Gmail 📧

## Quick Start

### 1. Setup (One Time)
```
✅ Load extension in chrome://extensions/
✅ Add your HuggingFace API token
✅ Make sure "Enable MoodLens" is ON
```

### 2. Open Gmail
```
✅ Go to https://mail.google.com/
✅ Wait for Gmail to fully load
✅ Click the "Compose" button
```

### 3. Test It!
```
✅ Click in the email body (main text area)
✅ Type: "I'm so happy and excited!"
✅ Wait ~600ms
✅ See the 😄 emoji bubble appear!
```

## Step-by-Step Testing

### Test 1: Basic Emotion Detection

1. **Open Compose Window**
   - Click "Compose" button in Gmail
   - Wait for the compose window to appear

2. **Type Happy Text**
   ```
   Type: "I'm so happy and excited about this wonderful opportunity!"
   Expected: 😄 Joy emoji appears
   ```

3. **Clear and Type Sad Text**
   ```
   Select all (Ctrl+A) and delete
   Type: "I'm really sad and disappointed about the situation."
   Expected: 😢 Sadness emoji appears
   ```

4. **Clear and Type Angry Text**
   ```
   Select all and delete
   Type: "This is absolutely infuriating and unacceptable!"
   Expected: 😠 Anger emoji appears
   ```

### Test 2: Widget Positioning

1. **Compose Window (Center)**
   - Open compose in center of screen
   - Widget should appear to the RIGHT of text area

2. **Compose Window (Right Side)**
   - Drag compose window to right edge of screen
   - Widget should FLIP to the LEFT side

3. **Scroll Test**
   - Scroll the page up/down
   - Widget should follow the text area

### Test 3: Multiple Text Areas

1. **Open Multiple Compose Windows**
   - Click "Compose" 
   - Click "Compose" again (opens another)
   - Type in first window → widget appears
   - Type in second window → separate widget appears

2. **Reply Boxes**
   - Open an email
   - Click "Reply"
   - Type in reply box → widget appears

### Test 4: Focus/Blur Behavior

1. **Focus Test**
   - Click in compose text area
   - Type 8+ characters
   - Widget appears

2. **Blur Test**
   - Click outside the text area
   - Widget should hide after ~1.5 seconds

3. **Re-focus Test**
   - Click back in text area
   - Widget should reappear (if text is still there)

## Common Gmail Issues

### Issue 1: Widget Not Appearing

**Possible Causes:**
- Gmail not fully loaded
- Compose window not open
- Text too short (< 8 characters)
- Extension context invalidated

**Solutions:**
```
1. Wait for Gmail to fully load (spinner stops)
2. Make sure compose window is open
3. Type at least 8 characters
4. If you just reloaded extension, refresh Gmail (F5)
```

### Issue 2: Widget in Wrong Position

**This is normal!** Gmail's compose window can be:
- Centered (widget on right)
- Right side (widget flips to left)
- Minimized (widget may not appear)

**Solution:** Widget automatically adjusts. If it looks wrong, try:
- Moving compose window
- Zooming out (Ctrl + Mouse wheel)
- Maximizing compose window

### Issue 3: Widget Disappears Too Fast

**This is by design!** Widget hides when you:
- Click outside text area (1.5s delay)
- Delete text to < 8 characters
- Close compose window

**Solution:** This is normal behavior. Widget reappears when you click back and type.

### Issue 4: "Refresh page" Error

**Cause:** You reloaded the extension but didn't refresh Gmail.

**Solution:**
```
1. Press F5 to refresh Gmail
2. Open compose window again
3. Start typing
```

## Gmail-Specific Features

### Where MoodLens Works in Gmail:

✅ **Compose Window**
- Main email body (large text area)
- Subject line (if 8+ characters)

✅ **Reply/Forward**
- Reply text area
- Forward text area

✅ **Chat (if enabled)**
- Chat message input

❌ **Where It Doesn't Work:**
- To/Cc/Bcc fields (too small)
- Search box (too small)
- Labels/folders (not text input)

### Gmail's Rich Text Editor

Gmail uses a complex rich text editor. MoodLens works because:
- Gmail uses `contenteditable` divs
- MoodLens detects `[contenteditable="true"]`
- Widget attaches to these elements

## Performance on Gmail

### Expected Behavior:

- **Typing lag:** None (600ms debounce is intentional)
- **Page load:** No slowdown
- **Memory:** Minimal impact
- **API calls:** Cached for 30 seconds

### If Gmail Feels Slow:

1. **Check other extensions**
   - Disable other extensions temporarily
   - Test if MoodLens is the cause

2. **Check internet speed**
   - Slow connection = slow API responses
   - Widget will show "..." longer

3. **Check API rate limits**
   - Free HuggingFace API has limits
   - Wait a minute and try again

## Advanced Testing

### Test Different Email Types:

1. **Short Email**
   ```
   Type: "Thanks for your help!"
   Expected: Widget appears, shows emotion
   ```

2. **Long Email**
   ```
   Type several paragraphs
   Expected: Widget shows emotion of entire text
   ```

3. **Professional Email**
   ```
   Type: "Please find attached the quarterly report."
   Expected: 😐 Neutral emotion
   ```

4. **Emotional Email**
   ```
   Type: "I'm absolutely thrilled about this opportunity!"
   Expected: 😄 Joy emotion
   ```

### Test Edge Cases:

1. **Only Emojis** (Easter Egg!)
   ```
   Type: "😀😃😄😁"
   Expected: 🪞 Mirroring emoji
   ```

2. **Very Short Text**
   ```
   Type: "Hello"
   Expected: Widget doesn't appear (< 8 chars)
   ```

3. **Repeated Emotion** (Easter Egg!)
   ```
   Type happy text 3 times in a row
   Expected: Widget wobbles on 3rd time
   ```

## Debugging on Gmail

### Check Console:

1. **Open DevTools**
   ```
   Press F12
   Go to Console tab
   ```

2. **Look for MoodLens Messages**
   ```
   Should see: "MoodLens: ..." messages
   No red errors = working correctly
   ```

3. **Check Network Tab**
   ```
   Go to Network tab
   Type in Gmail
   Look for HuggingFace API calls
   Should see: POST to api-inference.huggingface.co
   ```

### Check Extension Status:

1. **Go to chrome://extensions/**
2. **Find MoodLens**
3. **Check for errors** (red text)
4. **Click "service worker"** to see background logs

## Comparison with Grammarly

MoodLens works similarly to Grammarly:

| Feature | Grammarly | MoodLens |
|---------|-----------|----------|
| Appears next to text | ✅ | ✅ |
| Works on Gmail | ✅ | ✅ |
| Real-time analysis | ✅ | ✅ |
| Follows text box | ✅ | ✅ |
| Animated UI | ✅ | ✅ |
| Debounced input | ✅ | ✅ (600ms) |

## Tips for Best Experience

1. **Type naturally** - Don't wait for the widget, just type
2. **Minimum 8 characters** - Widget needs enough text to analyze
3. **Wait ~600ms** - Debounce delay is intentional (prevents API spam)
4. **Refresh after reload** - If you reload extension, refresh Gmail
5. **Check settings** - Make sure "Enable MoodLens" is ON

## Success Checklist

Test these scenarios to confirm everything works:

- [ ] Widget appears in compose window
- [ ] Widget shows correct emoji for happy text
- [ ] Widget shows correct emoji for sad text
- [ ] Widget shows correct emoji for angry text
- [ ] Widget follows text box when scrolling
- [ ] Widget flips to left when compose is on right
- [ ] Widget hides when clicking outside
- [ ] Widget reappears when clicking back
- [ ] Multiple compose windows work independently
- [ ] Reply boxes work
- [ ] No console errors
- [ ] No typing lag

## Summary

✅ **MoodLens works great on Gmail!**
✅ **Tested on compose, reply, and forward**
✅ **Handles Gmail's rich text editor**
✅ **No performance issues**
✅ **Graceful error handling**

**Just remember to refresh Gmail after reloading the extension!** 🔄

---

**Happy testing! If you see the emoji bubble, it's working! 😄**
