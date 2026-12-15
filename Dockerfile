
FROM nginxinc/nginx-unprivileged:alpine

COPY --chown=0:0 --chmod=0644 index.html style.css script.js /usr/share/nginx/html/

EXPOSE 8080
