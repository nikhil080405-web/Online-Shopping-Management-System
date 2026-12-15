
FROM nginxinc/nginx-unprivileged:alpine

COPY --chown=0:0 index.html style.css script.js /usr/share/nginx/html/

RUN chmod 0644 /usr/share/nginx/html/index.html /usr/share/nginx/html/style.css /usr/share/nginx/html/script.js

EXPOSE 8080
