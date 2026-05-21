# 🌟 Superstar - Complete Installation Guide

## Installation Methods for Superstar

This document explains the different ways to install Superstar in your Home Assistant OS.

## Method 1: Direct Repository URL (Recommended)

This is the easiest method without HACS.

### Step 1: Get the Repository URL

The repository URL is:
```
https://github.com/osamaali-sys/superstar
```

### Step 2: Add to Home Assistant

1. Go to your Home Assistant dashboard
2. Click **Settings** (⚙️) in the bottom left
3. Go to **Dashboards**
4. Click the three-dot menu (⋯)
5. Select **Resources**
6. Click **ADD RESOURCE**
7. Enter the repository URL:
   ```
   https://github.com/osamaali-sys/superstar/raw/main/superstar-card.js
   ```
8. Select **JavaScript Module** as the type
9. Click **ADD RESOURCE**

### Step 3: Use in Your Dashboard

Now you can add the card:

```yaml
type: custom:superstar-card
kids:
  - name: Humza
    points: 0
    emoji: ⭐
  - name: Serena
    points: 0
    emoji: ✨
```

## Method 2: Manual File Installation

If the URL method doesn't work, copy files manually.

### Step 1: Access Home Assistant Files

Using **File Editor**:
- Go to Settings → Add-ons → File editor

### Step 2: Create Directory

Create the directory:
```
/config/www/superstar/
```

### Step 3: Copy Files

Copy `superstar-card.js` to `/config/www/superstar/`

### Step 4: Register Custom Card

In Home Assistant Settings:
1. Go to **Dashboards**
2. Click menu → **Resources**
3. Click **ADD RESOURCE**
4. Enter: `/local/superstar/superstar-card.js`
5. Select **JavaScript Module**
6. Click **ADD RESOURCE**

### Step 5: Use in Dashboard

```yaml
type: custom:superstar-card
kids:
  - name: Humza
    points: 0
    emoji: ⭐
  - name: Serena
    points: 0
    emoji: ✨
```

## Method 3: HACS Installation (Optional)

If you have HACS installed:

1. Open HACS
2. Click **Frontend**
3. Click menu → **Custom repositories**
4. Add: `https://github.com/osamaali-sys/superstar`
5. Select **Lovelace**
6. Click **Add**
7. Search for "Superstar"
8. Click **Install**
9. Refresh your browser

## Important: Card Configuration

⚠️ **Common Mistake:** Don't use `type: panel` with the card. Use the card directly:

### ❌ WRONG:
```yaml
title: superstar
type: panel
card:  # This should be 'cards' (plural) not 'card'
  - type: custom:superstar-card
```

### ✅ CORRECT:
```yaml
type: custom:superstar-card
kids:
  - name: Humza
    points: 0
    emoji: ⭐
  - name: Serena
    points: 0
    emoji: ✨
```

### ✅ ALSO CORRECT (as a view):
```yaml
title: Superstar
type: sections
sections:
  - type: grid
    cards:
      - type: custom:superstar-card
        kids:
          - name: Humza
            points: 0
            emoji: ⭐
          - name: Serena
            points: 0
            emoji: ✨
```

## Only File Needed

**No other files are required!** The `superstar-card.js` file is completely self-contained:
- ✅ All JavaScript included
- ✅ All CSS included
- ✅ All functionality included
- ✅ Zero dependencies

Just add the resource and use it!

## Troubleshooting

### Blank Page After Adding Card

**Problem:** Card shows blank/nothing after adding resource

**Solutions:**
1. **Check your YAML structure** - Don't use `type: panel` with `card:` (wrong syntax)
2. **Use correct YAML:**
   ```yaml
   type: custom:superstar-card
   kids:
     - name: Humza
       emoji: ⭐
   ```
3. **Hard refresh:** `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
4. **Clear browser cache:** `Ctrl+Shift+Delete`
5. **Check browser console:** `F12` → Console (look for red errors)
6. **Wait a moment:** Resources sometimes take 10-30 seconds to load

### Resource Not Found Error

- Check the resource path is correct
- Make sure the URL is: `https://github.com/osamaali-sys/superstar/raw/main/superstar-card.js`
- Hard refresh: `Ctrl+Shift+R`

### Card Type Not Recognized

- Verify the resource is added correctly (should say "Superstar" in resources list)
- Check browser console for JavaScript errors: `F12`
- Make sure the JavaScript file loaded successfully
- Try a different browser

### YAML Configuration Not Working

- Check YAML indentation (exactly 2 spaces per level)
- Check for typos in `type: custom:superstar-card`
- Hard refresh the page
- Check browser console for errors

---

**Still stuck? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) or [FAQ.md](FAQ.md)**
