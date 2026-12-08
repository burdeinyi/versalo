# Verification

Verified on 8 December 2026.

## Published result

- Live: https://versalo-h-jmg8sv.holden1853caulfield.chatgpt.site/
- Public source: https://github.com/burdeinyi/versalo
- Anonymous HTTP request for the Open Graph PNG: 200, image/png.

## PageSpeed Insights, mobile

Report: https://pagespeed.web.dev/analysis/https-versalo-h-jmg8sv-holden1853caulfield-chatgpt-site/ugsxii4i2bk45353oyr7y5?form_factor=mobile

Measured at 13:18 Europe/Bucharest, 8 December 2026. Emulated Moto G Power, slow 4G, Lighthouse 13.7.0.

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

FCP 0.9 s; LCP 0.9 s; Speed Index 0.9 s; TBT 0 ms; CLS 0. Scores describe this run and can vary.

## Browser checks

- Local browser at 390px: viewport 390, document scrollWidth 390.
- Published page in Chrome at 390px: viewport 390, document scrollWidth 390, horizontal overflow false.
- Desktop and mobile appearance visually inspected.
- Empty form produces both field errors; whitespace-only name and malformed email also rejected.
- Valid name and email show success and hide the form without changing the page URL or reloading.

## Programmatic checks

`node --check dist/assets/signup.js` passed.

`node --test docs/signup.test.cjs` passed all three tests:

- Empty fields and whitespace-only names: inline errors and no lead event.
- Seven invalid/missing email examples: no lead event.
- Valid submission: existing dataLayer preserved, exact event payload, repeated submit emits no duplicate, focus moves to success.

The form logic tests run the production script in Node with DOM stubs. Browser checks separately exercise real native inputs and rendering.

Static HTML inspection confirmed the exact H1, required metadata, canonical URL, referenced local assets, and PNG file signature. Main HTML/CSS/JS total 19,252 bytes uncompressed, with no external runtime dependencies.

## Scope and limits

Frontend signup demonstration only: personal details are neither stored nor sent to a server. No payment or Shopify account is created. The work sample has not been submitted to the employer.

## Acceptance criteria

- Exact headline: Sell in 30 languages by Friday
- Three original benefit blocks
- Starter pricing at $19/month
- Empty and whitespace-only names rejected with an inline error
- Invalid and missing emails rejected with an inline error
- Successful signup displays without reloading
- One exact generate_lead event per successful signup
- Title, description, Open Graph title/description/image, canonical URL
- No horizontal scrolling at 390px
- Public live URL and public source repository
- Mobile PageSpeed score at least 90, checked on pagespeed.web.dev
