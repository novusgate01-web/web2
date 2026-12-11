# Novus Internet landing page

Static website (HTML + CSS + a small script). No build step.

## Files
- `index.html` home page
- `terms.html`, `privacy.html`, `refund.html` policy pages
- `404.html` not-found page
- `styles.css` styles
- `wa.js` adds the visit source from the URL (for example `/?GoogleAds`) to the WhatsApp message
- `.nojekyll` tells GitHub Pages to serve the files as they are

## Publish on GitHub Pages
1. Create a repository and upload all these files to the root of the `main` branch.
2. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. To use your own domain: Settings > Pages > Custom domain, then add the DNS records GitHub shows you.
4. Tick "Enforce HTTPS" once the certificate is ready.

## Source tracking
Use links such as `https://your-domain/?GoogleAds` or `https://your-domain/?X` in ads.
The WhatsApp message will read "Hi Novus Internet, I'm interested in your services (from GoogleAds)".
