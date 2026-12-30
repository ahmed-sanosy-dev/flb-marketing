# flb-marketing

The public marketing site for Flowers (flowerisblooming.com).

- **What it is:** a static site — HTML pages, CSS, JS modules, JSON i18n and catalog data, SVG art.
- **How it is served:** Cloudflare Pages (static), no build step required; open `index.html` or deploy the folder as-is.
- **Media:** videos, raster images and web fonts are **not** in this repo. They are served from Cloudflare (`/media/`, `/assets/*.webp|jpg|mp4`, `/fonts/*.woff2`) and live on Cloudflare Pages/KV.
- **Notes:** the Firebase web config in `assets/*.js` is the public browser key (not a secret); no server credentials are included.
