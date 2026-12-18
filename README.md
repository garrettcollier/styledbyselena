# styledbyselena
Selena Hair and Makeup Website

## Website

Static HTML, CSS and JavaScript with locally stored portfolio photos. No dependencies or build step are required.

- `index.html`: website content
- `styles.css`: responsive styling
- `app.js`: mobile navigation, portfolio filters and optional Cal.com embed
- `site.config.js`: booking configuration
- `assets/`: images and favicon

## Local preview

From this repository, run:

```sh
python3 -m http.server 5173 --bind 127.0.0.1
```

Then open http://127.0.0.1:5173 in your browser. You can also open `index.html` directly.

## Booking

The current website links to Selena’s Instagram and the school’s booking phone number. Cal.com is not connected. Leave `bookingUrl` in `site.config.js` as `null` until Selena’s calendar, event and approved availability are configured; then use her real HTTPS Cal.com event URL.

## Hosting

Serve the repository root as a static website. Intended domain: `styledbyselena.com`. This repository copy does not configure hosting, DNS or a domain connection.
