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
6. Click **CREATE RESOURCE**
7. Enter the repository URL:
   ```
   https://github.com/osamaali-sys/superstar/raw/main/superstar-card.js
   ```
8. Select **JavaScript Module** as the type
9. Click **CREATE**

### Step 3: Use in Your Dashboard

Now you can add the card:

```yaml
type: custom:superstar-card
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
3. Click **CREATE RESOURCE**
4. Enter: `/local/superstar/superstar-card.js`
5. Select **JavaScript Module**
6. Click **CREATE**

### Step 5: Use in Dashboard

```yaml
type: custom:superstar-card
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

## Troubleshooting

### Resource Not Found Error

- Check the resource path is correct
- Make sure file exists at the path
- Hard refresh: `Ctrl+Shift+R`

### Card Type Not Recognized

- Verify the resource is added correctly
- Check browser console for JavaScript errors
- Make sure the JavaScript file loaded successfully
- Try a different browser

### YAML Configuration Not Working

- Check YAML indentation (2 spaces)
- Hard refresh the page
- Check browser console for errors
- Try simplest configuration first

---

**Stuck? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) or [FAQ.md](FAQ.md)**