# Configuration Guide for Superstar

## Basic Configuration

Simplest configuration uses default kids:

```yaml
type: custom:superstar-card
```

This displays Emma, Liam, and Sophia.

## Custom Kids Configuration

Define your own kids:

```yaml
type: custom:superstar-card
kids:
  - name: Alice
    points: 0
    emoji: ⭐
  - name: Bob
    points: 0
    emoji: ✨
```

## Configuration Options

### Kids Configuration

For each kid, you can set:

- **name** (required): Child's name
  - Example: `name: Emma`

- **points** (optional): Starting points (default: 0)
  - Example: `points: 25`

- **emoji** (optional): Display emoji
  - Default: Random emoji assigned
  - Examples: ⭐ ✨ 🌟 💫 🎯

### Theme Configuration

Set the visual theme:

```yaml
type: custom:superstar-card
theme: bright
```

Planned themes:
- `bright` - Colorful (default)
- `dark` - Dark mode (coming soon)
- `pastel` - Soft colors (coming soon)

### Points Per Level

Customize how many points needed per level:

```yaml
type: custom:superstar-card
points_per_level: 25
```

Default: 25 points

## Complete Example

```yaml
type: custom:superstar-card
kids:
  - name: Emma
    points: 15
    emoji: ⭐
  - name: Liam
    points: 22
    emoji: ✨
  - name: Sophia
    points: 18
    emoji: 🌟
theme: bright
points_per_level: 25
```

## Emoji Reference

### Star Emojis
- ⭐ Star
- ✨ Sparkles
- 🌟 Glowing Star
- 💫 Dizzy Star

### Reward Emojis
- 🏆 Trophy
- 👑 Crown
- 💎 Gem
- 🎖️ Medal

### Action Emojis
- 🚀 Rocket
- 🔥 Fire
- ⚡ Lightning
- 💪 Strength

## YAML Syntax Tips

### Indentation is Important

Use **2 spaces** per indent level:

```yaml
✅ CORRECT
type: custom:superstar-card
kids:
  - name: Emma
    emoji: ⭐

❌ WRONG (4 spaces)
type: custom:superstar-card
kids:
    - name: Emma
      emoji: ⭐
```

### String Values

Use quotes if there are special characters:

```yaml
✅ CORRECT
name: "Sarah & Emma"

✅ ALSO CORRECT (no special chars)
name: Sarah
```

### Numbers

Don't use quotes for numbers:

```yaml
✅ CORRECT
points: 25

❌ WRONG
points: "25"
```

## Multiple Cards

You can add multiple Superstar cards:

```yaml
# Card 1: Morning Tasks
type: custom:superstar-card
kids:
  - name: Emma
    emoji: ⭐

# Card 2: Afternoon Tasks
type: custom:superstar-card
kids:
  - name: Emma
    emoji: ✨
```

Each card tracks points separately.

---

**Need help? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)**