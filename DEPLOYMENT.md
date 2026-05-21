# Deployment Guide for Superstar

## Local Development

### Testing

Open `test-environment.html` in browser to test locally

## Home Assistant Installation

### Method 1: Volume Mount (Docker)

```bash
docker run -d \
  --name homeassistant \
  -v /path/to/superstar:/config/www/superstar \
  -v /path/to/config:/config \
  homeassistant/home-assistant:latest
```

### Method 2: File Copy

```bash
docker cp superstar/superstar-card.js \
  homeassistant:/config/www/superstar/
```

### Method 3: Docker Compose

```yaml
version: '3'
services:
  homeassistant:
    image: homeassistant/home-assistant:latest
    volumes:
      - ./config:/config
      - ./superstar:/config/www/superstar
    ports:
      - "8123:8123"
```

## Hosting Options

### GitHub Pages

Hosted at:
```
https://github.com/osamaali-sys/superstar
```

### CDN (jsDelivr)

```
https://cdn.jsdelivr.net/gh/osamaali-sys/superstar@main/superstar-card.js
```

## Optimization

### Minification

Using terser:

```bash
terser superstar-card.js -o superstar-card.min.js
```

### Version Management

Use git tags:

```bash
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

---

**See README.md for complete documentation**