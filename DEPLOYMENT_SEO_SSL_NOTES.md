# Afar Culture deployment notes

Domain: afarculture.et

## Plesk upload
Upload the project contents directly into `httpdocs/` so these items are at the root:

- `index.html`
- `afar/`
- `am/`
- `en/`
- `assets/`
- `.htaccess`
- `robots.txt`
- `sitemap.xml`

## DNS
Point these DNS records to your Plesk server IP:

- `A` record: `@` → your server IP
- `A` record: `www` → your server IP

Wait for DNS propagation.

## SSL / HTTPS in Plesk
Go to **Websites & Domains → afarculture.et → SSL/TLS Certificates → Let’s Encrypt**.
Enable:

- Secure the domain
- Secure `www.afarculture.et`
- Redirect HTTP to HTTPS

The included `.htaccess` also forces HTTPS.

## Google Search Console
Add `https://afarculture.et/` and submit:

`https://afarculture.et/sitemap.xml`

## Performance
The included `.htaccess` enables caching and gzip compression where supported by Apache/Plesk.
For CDN, connect Cloudflare and set SSL mode to **Full** after Plesk SSL is working.
