# 🌟 Superstar - Kids Point Tracking System for Home Assistant

**Superstar** is a custom card for Home Assistant that makes tracking chores, good behavior, and points fun for kids! With a colorful, kid-friendly interface, parents can quickly reward kids for completing tasks.

## Features

✨ **Simple Point Tracking** - Add or remove points with big, easy buttons
🎨 **Colorful Design** - Bright, engaging interface that kids love
👥 **Multiple Kids** - Track points for as many children as you need
📊 **Progress Bars** - Visual feedback showing progress toward levels
🎯 **Quick Actions** - One-tap buttons for +1, +5, or -5 points
💾 **Data Persistence** - Points save automatically and persist between sessions
⚙️ **YAML Configuration** - Configure everything through simple YAML files
📱 **Mobile Friendly** - Works great on phones, tablets, and computers
🔄 **Easy Management** - Add kids, remove kids, reset all points

## Quick Installation

No HACS required!

1. Open Home Assistant Dashboard
2. Click three-dot menu → **Edit dashboard**
3. Click **Create manual card**
4. Paste this:
   ```yaml
   type: custom:superstar-card
   ```
5. Click **Save** → Done!

## Basic Configuration

Customize with your kids' names:

```yaml
type: custom:superstar-card
kids:
  - name: Sarah
    points: 0
    emoji: ⭐
  - name: Tom
    points: 0
    emoji: ✨
  - name: Lucy
    points: 0
    emoji: 🌟
```

## Usage

- **➕ +1** - Add 1 point
- **⬆️ +5** - Add 5 points  
- **➖ -5** - Remove 5 points
- **➕ Add Child** - Add new kid
- **✕** - Remove kid
- **🔄 Reset All** - Reset all points to 0

## Features

✅ Multi-child point tracking  
✅ Add/remove points easily  
✅ Dynamic kid management  
✅ Level system (25 points per level)  
✅ Progress bars  
✅ Emoji customization  
✅ Auto-save to browser storage  
✅ YAML configurable  
✅ Mobile responsive  
✅ Zero dependencies  

## Documentation

📖 **[START_HERE.md](START_HERE.md)** - Project overview  
📖 **[QUICKSTART.md](QUICKSTART.md)** - 30-second setup  
📖 **[INSTALLATION.md](INSTALLATION.md)** - Detailed install  
📖 **[CONFIGURATION.md](CONFIGURATION.md)** - Config reference  
📖 **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Help  
📖 **[FAQ.md](FAQ.md)** - Common questions  

## Tips for Success

1. **Be consistent** - Give points regularly
2. **Make it fun** - Use emojis kids like
3. **Celebrate achievements** - Recognize level-ups
4. **Create rewards** - 20 pts = movie, 50 pts = outing

## Support

Need help? Check the documentation:
- **[README.md](README.md)** - Complete guide
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Problems?
- **[FAQ.md](FAQ.md)** - Questions?

## License

MIT License - Free to use and modify!

---

**Happy point tracking! ⭐✨**