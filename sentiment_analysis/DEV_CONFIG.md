# Developer Configuration Guide

## Token Storage Options

### Option 1: User Input via Popup (Recommended for Distribution)

**This is the default and recommended approach.**

Users enter their own HuggingFace token through the popup interface:
1. Click MoodLens icon
2. Paste token
3. Click "Save Key"

**Pros:**
- ✅ Each user uses their own token
- ✅ No hardcoded secrets
- ✅ Safe to share/distribute
- ✅ Standard Chrome extension practice

**Cons:**
- ❌ Users need to get their own token
- ❌ Extra setup step

---

### Option 2: Hardcoded Token (For Development Only)

**Use this ONLY for personal testing. Never share the extension with a hardcoded token!**

I've modified `background.js` to support a fallback hardcoded token.

#### How to Use:

1. **Open `background.js`**

2. **Find this line (around line 60):**
   ```javascript
   const HARDCODED_TOKEN = 'hf_YOUR_TOKEN_HERE';
   ```

3. **Replace with your actual token:**
   ```javascript
   const HARDCODED_TOKEN = 'hf_abcdefghijklmnopqrstuvwxyz1234567890';
   ```

4. **Save the file**

5. **Reload the extension:**
   - Go to `chrome://extensions/`
   - Click the refresh icon on MoodLens card
   - Or remove and re-load the extension

Now the extension will use your hardcoded token if no token is saved in the popup.

#### ⚠️ IMPORTANT WARNINGS:

- **NEVER commit this to Git** - Add `background.js` to `.gitignore` if using version control
- **NEVER share the extension** with your token hardcoded
- **Remove the token** before distributing to others
- **Use Option 1** for any public/shared version

---

### Option 3: Environment-Based Config (Advanced)

If you want a more sophisticated setup with build tools:

1. **Install a bundler** (e.g., webpack, rollup)
2. **Use dotenv plugin** to inject environment variables
3. **Build the extension** before loading

**Example with webpack:**

```bash
npm install --save-dev webpack webpack-cli dotenv-webpack
```

**webpack.config.js:**
```javascript
const Dotenv = require('dotenv-webpack');

module.exports = {
  entry: './src/background.js',
  output: {
    filename: 'background.js',
    path: __dirname + '/dist'
  },
  plugins: [
    new Dotenv()
  ]
};
```

**.env:**
```
HF_TOKEN=hf_your_token_here
```

**background.js:**
```javascript
const API_TOKEN = process.env.HF_TOKEN;
```

**Note:** This approach requires a build step and is overkill for this simple extension.

---

## Current Implementation Details

### Where Token is Stored

**Chrome Local Storage:**
```javascript
// Saving (in popup.js)
await chrome.storage.local.set({ hfToken: token });

// Retrieving (in background.js)
const storage = await chrome.storage.local.get(['hfToken']);
const token = storage.hfToken;
```

**Storage Location:**
- Windows: `%LOCALAPPDATA%\Google\Chrome\User Data\Default\Local Extension Settings\[extension-id]`
- Mac: `~/Library/Application Support/Google/Chrome/Default/Local Extension Settings/[extension-id]`
- Linux: `~/.config/google-chrome/Default/Local Extension Settings/[extension-id]`

### Token Security

Chrome's `storage.local` is:
- ✅ Isolated per extension
- ✅ Isolated per user profile
- ✅ Not accessible by websites
- ✅ Not accessible by other extensions
- ✅ Persists across browser restarts
- ❌ Not encrypted (stored in plaintext on disk)

**For maximum security:** Users should use tokens with minimal permissions (Read only).

---

## Quick Setup for Development

### Fast Testing (Hardcoded Token)

1. Get your HuggingFace token from https://huggingface.co/settings/tokens
2. Open `sentiment_analysis/background.js`
3. Find line: `const HARDCODED_TOKEN = 'hf_YOUR_TOKEN_HERE';`
4. Replace `hf_YOUR_TOKEN_HERE` with your actual token
5. Save and reload extension in Chrome

### Production Setup (User Input)

1. Remove or comment out the hardcoded token line
2. Users will enter their own tokens via the popup
3. Safe to distribute!

---

## Checking Current Token

To see what token is currently stored:

1. Open Chrome DevTools (F12)
2. Go to "Application" tab
3. Expand "Storage" → "Extension Storage" → "Local"
4. Find your extension
5. Look for `hfToken` key

Or programmatically:

```javascript
// In popup.js or background.js
chrome.storage.local.get(['hfToken'], (result) => {
  console.log('Current token:', result.hfToken);
});
```

---

## Clearing Stored Token

**Via Popup:**
- Clear the input field
- Save empty value

**Via DevTools:**
```javascript
chrome.storage.local.remove('hfToken');
```

**Via Extension Reset:**
- Remove extension from `chrome://extensions/`
- Re-load it (storage is cleared)

---

## Best Practices

### For Development:
- ✅ Use hardcoded token for quick testing
- ✅ Keep token in a separate file (not tracked by Git)
- ✅ Use a dedicated test token with limited permissions

### For Distribution:
- ✅ Remove all hardcoded tokens
- ✅ Require users to input their own tokens
- ✅ Provide clear instructions for getting tokens
- ✅ Add token validation in the popup

### For Security:
- ✅ Never commit tokens to version control
- ✅ Use `.gitignore` for sensitive files
- ✅ Request minimal API permissions
- ✅ Validate token format before saving

---

## Troubleshooting

### Token not working?
- Check it starts with `hf_`
- Verify it has "Read" permission
- Test it directly: https://huggingface.co/docs/api-inference/quicktour

### Token not persisting?
- Check Chrome storage in DevTools
- Verify "Save Key" button was clicked
- Check for console errors

### Want to switch tokens?
- Open popup
- Paste new token
- Click "Save Key"
- Old token is overwritten

---

## Summary

| Method | Use Case | Setup Difficulty | Security |
|--------|----------|------------------|----------|
| Popup Input | Production | Easy | ✅ High |
| Hardcoded | Development | Very Easy | ⚠️ Low |
| Build Tool | Advanced | Hard | ✅ High |

**Recommendation:** Use popup input (default) for any shared version. Use hardcoded token only for personal testing.
