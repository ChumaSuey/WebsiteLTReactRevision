# Snippets for Sergio

Two kinds of files live in this handover:

| Kind | Where | How |
| --- | --- | --- |
| HTML / CSS / JS fixes | the **Snippets** tab of the report | copy button per step |
| Root files | this folder | upload as-is |

## Root files

- `robots.txt` → must be served at `https://lezamateam.com/robots.txt`
- `sitemap.xml` → must be served at `https://lezamateam.com/sitemap.xml`

### Platform caveat

If the domain is pointed straight at a GoHighLevel funnel, GHL may own the root of the domain and
you may not be able to drop arbitrary files there. Check first:

```bash
curl -I https://lezamateam.com/robots.txt
```

- **200 with your content** → upload is working.
- **200 and empty** → you are serving a placeholder; find where GHL stores it (Funnel → Settings →
  Domain, or a Cloudflare/Netlify proxy if one exists).
- **403 / 404** → the file is not being served at all. In that case put the sitemap behind the same
  host that serves the pages, or move DNS to a proxy you control.

Do not publish a `sitemap.xml` that lists the three Spanish pages that currently 404.

## Paste order

1. Dead Spanish links (`/es/portafolio`, `/es/privacidad`, `/es/terminos`)
2. Trust line: “No calls” → “No pressure” / “Sin presión”
3. Hero: one `<h1>` wrapping the kicker and the hook
4. Proof block (needs real testimonials + owner photo)
5. Price anchor on each tier
6. Inline capture form → GHL inbound webhook, plus `tel:` and `sms:`
7. GA4 + `generate_lead`
8. robots / sitemap / hreflang / schema

The full evidence, code and verification step for each item is in the report (`#/fixes`).
