FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html style.css script.js robots.txt sitemap.xml /usr/share/nginx/html/
COPY img /usr/share/nginx/html/img

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O - http://127.0.0.1:80/healthz || exit 1
