# FAQ - Frequently Asked Questions about Superstar

## General Questions

### What is Superstar?

A custom card for Home Assistant that tracks points for kids with a colorful, fun interface.

### Do I need HACS?

No! HACS is optional. Install directly using repo URL.

### Is it free?

Yes! Completely free and open source (MIT License).

### Can I modify it?

Yes! MIT License allows modification and use.

### Does it work on mobile?

Yes! Works on iPhones, Android, tablets, and computers.

### Is my data safe?

Yes! All data stays on your device. Never sent to any server.

## Installation Questions

### How do I install Superstar?

See [QUICKSTART.md](QUICKSTART.md) for fastest way (30 seconds!)

For detailed: [INSTALLATION.md](INSTALLATION.md)

### Do I need a GitHub account?

No! You can install manually using file copy method.

### Does it work with old Home Assistant versions?

Works with Home Assistant 2024.1.0+. Older versions may not work.

## Configuration Questions

### How do I change kids' names?

Edit YAML in dashboard:

```yaml
type: custom:superstar-card
kids:
  - name: Your Child Name
    emoji: ⭐
```

### Can I use custom emojis?

Yes! Use any emoji you like:
⭐ ✨ 🌟 💫 🎯 🏆 👑 💎 🔥

### How many kids can I track?

Unlimited! (Performance may vary with 100+ kids)

### What's the level system?

Every 25 points (default) = 1 level. It's for motivation!

### Can points go negative?

Yes! Allows penalties for discouraging behavior.

## Data & Storage Questions

### Where is data stored?

In your browser's localStorage (on your device, not cloud)

### Will data sync across devices?

Not currently. Cloud sync is planned for future versions.

### What if I clear browser data?

Points will reset. Try to avoid clearing data!

### Can I backup data?

Currently no backup feature. Future versions will have export/import.

## Troubleshooting Questions

### Points disappeared!

You likely cleared your browser data. Use Reset All to start fresh.

### Card won't appear

Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

Usually:
1. YAML syntax error
2. Cache issue (hard refresh)
3. Resource not registered

### Buttons don't work

Try:
1. Hard refresh: `Ctrl+Shift+R`
2. Check console: `F12`
3. Try different browser

### YAML won't save

Make sure:
1. Indentation is 2 spaces
2. No trailing spaces
3. Colons have space after: `name: Emma`

## Feature Questions

### Why can points go negative?

Allows penalties. Use Reset if needed!

### What are levels?

Every 25 points = 1 level. Just for fun motivation!

### Can I track different point types?

Not yet! Planned for future versions.

### Can kids spend points on rewards?

Not yet! Reward system planned for v1.2.

### Can I get notifications?

Not yet! Notifications planned for future.

### Can I track history?

Not in v1.0. History tracking planned for v1.1.

## Technical Questions

### What language is it written in?

Vanilla JavaScript (no frameworks)

### Does it need npm packages?

No! Zero dependencies for compatibility.

### Can it work offline?

Yes! Works offline after initial load.

### Which browsers work?

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- NOT Internet Explorer

## Community Questions

### How do I report a bug?

1. Check TROUBLESHOOTING.md
2. Open GitHub issue
3. Describe with screenshots

### How do I request a feature?

Open GitHub issue with:
1. Feature description
2. Why you need it
3. Examples

### Can I contribute?

Yes! See CONTRIBUTING.md

---

**Still have questions? Open a GitHub issue!**