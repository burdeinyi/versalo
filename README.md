# Versalo

A dependency-free landing page for a fictional Shopify translation product. ConveyThis work sample H-JMG8SV.

## Run locally

```sh
python3 -m http.server 4173 --directory dist
```

Open http://localhost:4173. Deploy `dist/` to any static host. Update canonical, Open Graph URLs and sitemap when changing the production domain.

## Implementation

Semantic HTML, responsive CSS, a locally drawn SVG product illustration, and a small vanilla JavaScript form. No external fonts, analytics scripts, runtime dependencies, or backend. The form validates name and email, shows inline errors, and displays success without navigation. It pushes exactly `{event: "generate_lead", plan: "starter"}` once after a successful submission. Names and emails are not sent or persisted. Reloading resets the demo.

The requested scope is a frontend signup demonstration; it does not provision Shopify accounts or charge customers.

## Checks

See `docs/verification.md` for actual verification results and remaining checks. Do not treat unrun checks as passed.
