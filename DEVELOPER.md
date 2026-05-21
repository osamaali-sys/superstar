# Developer Guide for Superstar

## Architecture

### Main Component

**SuperstarCard** - Custom HTML element that extends HTMLElement

Key methods:
- `setConfig(config)` - Store configuration
- `set hass(hass)` - Receive HA instance
- `loadData()` - Load from localStorage
- `saveData()` - Save to localStorage
- `render()` - Update UI

### Data Structure

```javascript
{
  kids: [
    {
      name: "Emma",
      points: 15,
      emoji: "⭐"
    }
  ],
  theme: "bright",
  lastUpdated: "2024-01-15T10:30:00Z"
}
```

## Storage

### Current: Browser localStorage

- Simple, no server needed
- Works offline
- Fast access
- Privacy-friendly
- Key: `'superstar-data'`

### Limitations

- ~10MB storage limit
- Lost if browser data cleared
- Not synced across devices

## Code Structure

### Main Logic

```javascript
// Initialize
setConfig(config) → loadData() → render()

// On change
addPoints() → saveData() → render()
```

### Styling

All CSS is inline in `getStyles()` method:
- Gradient backgrounds
- Responsive grid layout
- Mobile breakpoint at 600px
- Smooth animations

## Customization

### Change Colors

Edit `getStyles()` in superstar-card.js:

```javascript
// Change purple to blue
background: linear-gradient(135deg, #4a90e2, #357abd)
```

### Add New Button

```javascript
// Add method
function awardBonus() {
  // Your logic
}

// Add to HTML in render()
<button onclick="this.getRootNode().host.awardBonus()">
  🎁 Bonus
</button>
```

### Modify Point Display

Edit in `render()` method:

```html
<!-- From -->
<div class="points-number">${kid.points}</div>

<!-- To -->
<div class="points-number">💰${kid.points}</div>
```

## Testing

### Local Testing

Open `test-environment.html` in browser

### In Home Assistant

1. Copy file to `/config/www/superstar/`
2. Add resource in HA settings
3. Add card to dashboard
4. Test all features

### Browser Testing

Test on:
- Chrome
- Firefox
- Safari
- Edge
- Mobile devices

## Performance

### Current

- No external dependencies
- Inline CSS
- Efficient renders
- localStorage fast

### Future Optimizations

- Shadow DOM
- Template caching
- Virtual scrolling
- Debounced saves

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines

---

**Ready to code? Fork the repo and submit a PR!**