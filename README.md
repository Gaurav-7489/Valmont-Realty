# Valmont Realty

Website for Valmont Realty: a fully static, multi-page real estate site (home, listings, listing details, blog, agents, about, contact, privacy policy, 404).

## Structure

- `index.html`, `about.html`, `contact.html`, `listings.html`, `blog.html`, `privacy-policy.html`, `404.html`
- `listings/*.html`, `blog/*.html`, `agents/*.html`: detail pages
- `static/`: all scripts, fonts, images and CMS data, self-hosted (no external CDN calls)
- `favicon-light.png`, `favicon-dark.png`, `og-image.png`

## Run locally

Any static server that maps `/about` to `about.html` works, for example:

```bash
npx serve .
```

## Deploy

Deploy the repository root as a static site on Vercel (`vercel.json` enables clean URLs) or Netlify (pretty URLs are on by default). The site has to be served from the domain root.

## Notes

- The canonical URL and social links point to `https://valmontrealty.com`; replace that string if the domain differs.
- Agent emails use `@valmont.com`.
- The contact form has no submission endpoint yet. Connect one (Formspree, Netlify Forms, or your own API) before going live.
