# Mediwa Rise Health Private Limited — Website & Server Deployment Guide

Static single-page website for **Mediwa Rise Health Private Limited** served via lightweight `nginx:1.27-alpine` in Docker.

---

## Files Included

| File / Folder | Purpose |
| :--- | :--- |
| `index.html`, `style.css`, `script.js` | Single-page site (no build step required) |
| `img/` | Official logo, favicons, paper texture, product photography, and 6 authorised partner logos |
| `robots.txt`, `sitemap.xml` | Search crawler directives & root URL sitemap |
| `Dockerfile` | Builds the `nginx:1.27-alpine` image with baked static assets and `/healthz` check |
| `nginx.conf` | Nginx config with security headers on all locations, caching rules, and `/healthz` |
| `.dockerignore` | Excludes local PDFs, workspace screenshots, and `.git` from the Docker build context |

---

## 1. Build and Run with Docker

Run these commands on your server from inside the project directory (where `Dockerfile` is located):

```bash
# Build the image
docker build -t mediwa-website:latest .

# Start the container in the background (maps host port 80 -> container port 80)
docker run -d \
  --name mediwa-web \
  --restart unless-stopped \
  -p 80:80 \
  mediwa-website:latest
```

If port `80` is already used by a host reverse proxy (Nginx/Caddy/Traefik), map to `127.0.0.1:8080` instead:

```bash
docker run -d \
  --name mediwa-web \
  --restart unless-stopped \
  -p 127.0.0.1:8080:80 \
  mediwa-website:latest
```

---

## 2. Verify Health, Caching & Security Headers

After starting the container, confirm the container status and headers:

```bash
# Check container & Docker HEALTHCHECK status
docker ps --filter "name=mediwa-web"

# Probe the health endpoint (expected: 200 ok)
curl -i http://127.0.0.1:80/healthz

# Verify CSS/JS cache header (expected: Cache-Control: no-cache)
curl -I http://127.0.0.1:80/style.css

# Verify image cache header (expected: Cache-Control: public, max-age=604800)
curl -I http://127.0.0.1:80/img/mediwa-logo.png
```

---

## 3. Update & Redeploy

Whenever files (`index.html`, `style.css`, `script.js`, `img/`, `nginx.conf`, or `sitemap.xml`) are updated on the server:

```bash
docker build -t mediwa-website:latest .
docker stop mediwa-web
docker rm mediwa-web
docker run -d \
  --name mediwa-web \
  --restart unless-stopped \
  -p 80:80 \
  mediwa-website:latest
```

---

## 4. Common Operations

```bash
# View access/error logs
docker logs -f mediwa-web

# Check Nginx config syntax inside container
docker exec mediwa-web nginx -t

# Stop / start / remove
docker stop mediwa-web
docker start mediwa-web
docker rm -f mediwa-web
```

---

## 5. HTTPS / Domain Setup Notes

1. **Before deploying to a live domain:** Update the `<loc>` URL inside `sitemap.xml` from `https://mediwarisehealth.com/` to your actual canonical production domain.
2. **TLS / HTTPS:** The included `Dockerfile` exposes HTTP on port `80`. For production HTTPS, place Caddy or host Nginx/Certbot in front of `-p 127.0.0.1:8080:80`:

```nginx
# Example host Nginx reverse proxy block
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```
