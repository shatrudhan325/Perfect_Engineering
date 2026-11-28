# Perfect Engineering

A Next.js App Router website for an industrial steel fabrication and structural erection company. It includes 41 public content pages, a project directory with URL-based filters, equipment and photo catalogs, and contact and quotation forms. Content lives in the repository. The enquiry route uses Resend to deliver email.

## Run locally

Use Node.js 22 or 24.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Copy `.env.example` to `.env.local` when testing site metadata or configuring real delivery. Without email credentials, forms show a delivery error and direct visitors to the contact options.

## Manage content and images

| Content | Source |
| --- | --- |
| Company, values, safety and proposed workflow | `src/data/company.ts` |
| Services and FAQs | `src/data/services.ts` |
| Industries and evidence status | `src/data/industries.ts` |
| The 14 named project sites and metadata | `src/data/projects.ts` |
| Equipment, clients and galleries | `src/data/media.ts` |
| Privacy and website terms | `src/data/legal.ts` |
| Photo source pages, captions, alt text and verification | `src/data/image-manifest.json` |

The profile PDF is in `public/documents/`. The extraction script crops the embedded page images at their original pixel resolution. It writes lossless PNG crops under `assets/originals/` and optimized WebP files to `public/images/`. The brochure has no separate embedded photos and named project crops are roughly 380 pixels wide. Request original photography for large project imagery and social sharing.

To reproduce the crops, install PyMuPDF and Pillow in a Python environment and run the extraction script from the project root.

```sh
python3 -m pip install 'pymupdf>=1.24,<2' 'pillow>=10,<13'
python3 scripts/extract_images.py public/documents/perfect-engineering-company-profile.pdf
```

## Quality checks

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
npm run test:performance
```

Playwright starts the production build on port 3210 by default and covers Chromium, Firefox, WebKit, and mobile Chrome and Safari emulation. The suite exercises internal routes, images, responsive layouts, navigation, accessibility, filters and simulated email delivery. Set `PLAYWRIGHT_BASE_URL` to target another running instance. Browser form tests intercept requests and do not send email.

If bundled Firefox cannot find a profile on macOS 27, give it a separate temporary app-data directory. [Playwright issue](https://github.com/microsoft/playwright/issues/42768)

```sh
mkdir -p /tmp/perfect-engineering-firefox
CFFIXED_USER_HOME=/tmp/perfect-engineering-firefox npm run test:e2e
```

Lighthouse measures the homepage, project listing and quote form. For a meaningful SEO audit, build with a test canonical origin and `SITE_INDEXABLE=1` in the local shell. Set `PERFORMANCE_BASE_URL` to test an already running build, or `PERFORMANCE_RUNS` to change the number of runs per page. Lighthouse reports lab metrics. Use production real-user data to verify field LCP, CLS and INP after deployment.

The initial release passed 10 unit and API integration tests and 41 applicable Playwright checks, including automated accessibility scans. The table reports medians from three local mobile Lighthouse runs per page.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 92 | 100 | 100 | 100 | 3.38 s | 0.017 |
| Projects | 94 | 100 | 100 | 100 | 3.07 s | 0.000 |
| Request a Quote | 100 | 100 | 96 | 100 | 0.90 s | 0.000 |

The homepage and projects listing exceeded the 2.5-second lab LCP target. Production field metrics and live inbox delivery are pending.

## Vercel deployment

Review the [content and launch checklist](docs/content-verification.md) before making the site public. The website includes the original PDF and the client logo crops used in the preview.

1. Create a company-owned private GitHub repository. In the project directory, initialize the repository, commit the source, and push to the repository URL provided by GitHub.

   ```sh
   git init -b main
   git add .
   git commit -m "Build Perfect Engineering corporate website"
   git remote add origin YOUR_GITHUB_REPOSITORY_URL
   git push -u origin main
   ```

2. Import the GitHub repository into the company’s Vercel account as a Next.js project. Use Node.js 24 and create an access-restricted preview for review. The framework settings in `vercel.json` use `npm ci` and `npm run build`. [Vercel Next.js documentation](https://vercel.com/docs/frameworks/full-stack/nextjs)
3. Add the approved domain in **Settings → Domains** and apply the DNS records Vercel presents. Set the primary domain and redirect the alternate host to it. Vercel provisions HTTPS after domain validation. [Vercel domains and HTTPS](https://vercel.com/docs/domains/working-with-domains/add-a-domain)
4. In Resend, add a company-controlled sending domain or subdomain, apply its DNS records, and wait for verification. Create a sending-only key and save it in the Vercel environment settings. Configure the sender on the verified domain. The recipient can be the profile-listed Gmail address. Test both forms and verify receipt and reply-to with the company before launch. [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction) [Resend email API](https://resend.com/docs/api-reference/emails/send-email)
5. Apply a Vercel WAF rate-limit rule for POST requests to `/api/enquiry`, keyed by client IP. The application also limits valid submissions to six attempts per client per hour per running instance. The edge rule covers traffic across serverless instances. On self-hosted installations, use an equivalent proxy-level limiter and only configure an IP header the proxy overwrites. [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)
6. Set the canonical HTTPS origin in production. After public release approval, set `SITE_INDEXABLE=1` and redeploy. Verify the canonical tags, `/sitemap.xml` and `/robots.txt`. Add the site to Search Console. Verify the Domain property through DNS, or add a URL-prefix property and set `GOOGLE_SITE_VERIFICATION` to the HTML meta token. Submit the sitemap. [Search Console ownership verification](https://support.google.com/webmasters/answer/9008080)
7. To enable analytics, enable Web Analytics in Vercel and set `SITE_ANALYTICS=1` for production. Redeploy and check the dashboard after loading a few pages. [Vercel Web Analytics setup](https://vercel.com/docs/analytics/quickstart)

### Environment variables

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Public canonical origin such as `https://www.company-domain.example`. Vercel's production URL can supply a fallback. |
| `SITE_INDEXABLE` | Set to `1` for the approved public release. Preview deployments keep indexing disabled. |
| `RESEND_API_KEY` | Server-side sending-only Resend API key. |
| `ENQUIRY_FROM_EMAIL` | From address on the verified Resend sending domain. |
| `ENQUIRY_TO_EMAIL` | Optional recipient override. Defaults to the address in the company profile. Configure a test inbox explicitly for previews that send email. |
| `GOOGLE_SITE_VERIFICATION` | Optional URL-prefix verification token from Search Console. |
| `SITE_ANALYTICS` | Set to `1` to load Vercel Web Analytics in Vercel production. |
| `VERIFIED_MAP_EMBED_URL` | Optional HTTPS Google Maps embed URL after the company verifies its pin. |
| `ENQUIRY_TRUSTED_IP_HEADER` | Optional trusted proxy header for self-hosted rate limiting. |

The enquiry route validates and sends plain-text mail and confirms provider acceptance before showing success. It limits request size, validates origin and input, checks a honeypot, and sets a provider idempotency key for retries of the same form payload. The site keeps enquiry data in the email workflow. The configuration provides baseline security headers and a CSP compatible with prerendered Next.js routes.
# Perfect_Engineering
