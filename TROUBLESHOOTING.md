# Troubleshooting Guide for Superstar

## Installation Issues

### Card doesn't appear

**Symptoms:** Configuration added but card is blank

**Solutions:**
1. Check YAML syntax (2 space indentation)
2. Hard refresh: `Ctrl+Shift+R`
3. Check browser console: `F12`
4. Verify resource installation

### YAML validation error

**Cause:** Invalid YAML syntax

**Check:**
- Each indent is **2 spaces**
- Colons followed by space: `name: Emma`
- No trailing spaces
- List items start with `- `

## Functionality Issues

### Points don't save

**Symptoms:** Points reset when refreshing page

**Solutions:**
1. Not in private/incognito mode?
2. Browser storage not full?
3. JavaScript enabled?
4. Check DevTools: `F12` → Application → Local Storage

### Buttons don't work

**Symptoms:** Click buttons but nothing happens

**Solutions:**
1. Hard refresh: `Ctrl+Shift+R`
2. Check console for errors: `F12`
3. Try different browser
4. Disable browser extensions

## Display Issues

### Text or buttons too big/small

**Solutions:**
1. Reset zoom: `Ctrl+0`
2. Try landscape mode on mobile
3. Check browser zoom settings
4. Try different browser

### Layout broken on mobile

**Solutions:**
1. Try portrait and landscape
2. Zoom out: `Ctrl+-`
3. Check device zoom settings
4. Try different device

## Configuration Issues

### Custom kids don't appear

**Solutions:**
1. Check YAML syntax
2. Save and hard refresh
3. Check console for errors
4. Try simplest config first

## Data Issues

### All points disappeared

**Cause:** Browser data was cleared

**Recovery:**
1. Check if undo available
2. No automatic recovery available
3. Start fresh

### Different points on different devices

**Cause:** Data stored locally per device

**Expected behavior** - Each device has separate data

## Debug Checklist

- [ ] Tried hard refresh (`Ctrl+Shift+R`)
- [ ] Cleared browser cache (`Ctrl+Shift+Delete`)
- [ ] Checked browser console (`F12`)
- [ ] Tried different browser
- [ ] Checked YAML syntax
- [ ] Restarted Home Assistant
- [ ] Tried on different device

---

**Still stuck? Check [FAQ.md](FAQ.md) or open a GitHub issue**