# SPÜLBOY® India — spulboy.in

The SPÜLBOY® India brand and product site, built with **Angular 21 (standalone, signals, SSR) +
Tailwind CSS 4**, with **three.js** for the interactive product views. It follows proposal
V2W-SB-001: four menus — **Brand, Shop, Info, Contact Us** — products shown in 3D and in real
pictures, and a quote request on every product that is sent to the India office by e-mail.

Brand and product content follows what Schäfer Produkte GmbH publishes (spuelboy.de, the NU® image
brochure and the product catalogue), rewritten for this site. The palette is the printed
catalogue's: white paper, SPÜLBOY signal orange, charcoal type; headings are set in Oswald, after
the condensed capitals of the brand site. All tokens live in [`src/styles.css`](src/styles.css).

## Site map

| Menu | Page | Path |
| --- | --- | --- |
| — | Home: claim, product lines, a device in 3D, bestsellers, why SPÜLBOY®, routine | `/` |
| Brand | Company history · Philosophy · India vision & mission · People | `/brand/history`, `/brand/philosophy`, `/brand/india`, `/brand/people` |
| Shop | Overview · NU® Line · Classic Line · Consumables & spares | `/shop`, `/shop/nu-line`, `/shop/classic-line`, `/shop/consumables` |
| Shop | One page per product: 3D view / real pictures, specification, catalogue, videos, quote | `/shop/<line>/<slug>` |
| Info | FAQ · Product & video · Certifications | `/info/faq`, `/info/videos`, `/info/certifications` |
| Contact Us | Enquiry form, phone, WhatsApp, e-mail, India office with map, manufacturer | `/contact` |

Every page is prerendered at build time, including one page per catalogue item.

## Request a quote

Every product card and product page has a **Request a quote** button; the header has one too
(it opens the same form with a product picker). The form is one site-wide dialog
([`shared/quote-dialog/`](src/app/shared/quote-dialog/)): the product is filled in, the visitor adds
quantity, name, company, city, phone, e-mail and a message, and confirms the privacy consent.

`POST /api/quote` in [`src/server.ts`](src/server.ts) re-validates the request with the rules in
[`src/shared/quote-rules.ts`](src/shared/quote-rules.ts) (shared with the browser), e-mails the full
request to the India office (Reply-To: the visitor) and sends the visitor a thank-you e-mail
(Reply-To: the office) — see [`src/server/quote-mail.ts`](src/server/quote-mail.ts). Spam
protection: a hidden honeypot field (filled ⇒ silently dropped), required fields, consent, and the
same 5-per-15-minutes per-IP limit as the contact form.

### WhatsApp

Every WhatsApp button opens a chat with the dedicated number **with the query already typed in** —
the visitor only presses Send. Links are `https://wa.me/<number>?text=<message>`, built in
[`core/data/whatsapp.ts`](src/app/core/data/whatsapp.ts); change the number there (digits only,
with country code). The message depends on where the visitor tapped:

| Where | Message |
| --- | --- |
| Floating button on a product page, product page "WhatsApp" button | "I'm interested in the <product>…" + the page link |
| Floating button elsewhere, footer, contact page, closing bands | General enquiry |
| Quote form → **Send via WhatsApp** | The whole request: product, quantity, name, company, city, phone, e-mail, message |

"Send via WhatsApp" needs no server, so it works even where the e-mail endpoint is not deployed.

> **Deployment note.** `angular.json` builds with `outputMode: "static"`, which emits only static
> files — no Node server — and `ng serve` does not run the Express routes either. The e-mail
> endpoints (`/api/contact`, `/api/quote`) therefore need the SSR server: switch to
> `outputMode: "server"` with an `ssr.entry` of `src/server.ts` on a Node host, or point
> `environment.contactEndpoint` / `quoteEndpoint` at another backend.

## Run it

```bash
npm install
npm start                 # dev server on http://localhost:4200 (pages only; see the deployment note for e-mail)
npm run build             # production build (browser + SSR)
npm test                  # unit tests (vitest)
npm run serve:ssr:spuelboy-nu   # serve the SSR build from dist/
```

`angular.json → build.options.security.allowedHosts` lists the hostnames the SSR server accepts.
`localhost` and `127.0.0.1` are allowed; **add the production hostname before deploying**, otherwise
Angular falls back to client-side rendering.

## Where to edit things

All content is data; no component has to change for a content edit.

| File | What it holds |
| --- | --- |
| [`core/data/catalog.data.ts`](src/app/core/data/catalog.data.ts) | Product lines and every Shop item: copy, highlights, photos, pack sizes, videos |
| [`core/data/nu-products.data.ts`](src/app/core/data/nu-products.data.ts) | The three 3D devices: specification, delivery contents, hotspots; offices; catalogue PDF |
| [`core/data/brand.data.ts`](src/app/core/data/brand.data.ts) | History milestones, philosophy, India vision & mission, people |
| [`core/data/info.data.ts`](src/app/core/data/info.data.ts) | FAQ, videos (YouTube ids), certifications |
| [`core/data/navigation.data.ts`](src/app/core/data/navigation.data.ts) | The four menus |

- **Real pictures** — put photos in `public/gallery/` and list them in an item's `gallery`. The
  consumables and spare parts use the manufacturer's shop photos from spuelboy.de
  (`public/gallery/parts/`), and the Neptun T2000 uses its spuelboy.de product photos (item 1670). An item without photos falls back to a drawn "Photo coming soon" tile.
  Photos on a white or transparent background blend into the tiles best.
- **People** — `PEOPLE_GROUPS` lists the team in Germany and India. Add portraits (square, ≥ 600 px) to `public/people/` and set `photo`; Mia Schäfer’s job title and portrait are still to come.
- **Range** — NU® PORTABLE and NU® BUILT-IN (NU® Line), Neptun T2000 (Classic Line), plus their
  consumables and spares. A consumable's `fits` puts it on the matching line page too.
- **DATA TODO** — marked in the data files: milestone years, article numbers and weights, and the
  team profiles.
- **Videos** load nothing from YouTube until a visitor presses play (youtube-nocookie).

## The 3D viewer

Two layers, deliberately separated:

- [`core/three/product-viewer.ts`](src/app/core/three/product-viewer.ts) — framework-free WebGL stage:
  renderer, IBL lighting from `RoomEnvironment`, `OrbitControls`, hotspot projection with an
  occlusion test, and the orientation announcements.
- [`shared/product-viewer/`](src/app/shared/product-viewer/) — the Angular component: DOM,
  accessibility, lifecycle. It imports three.js through a **dynamic import inside
  `afterNextRender`**, so the library never runs during SSR and lands in its own lazy chunk
  (~600 kB, loaded after the page is interactive).

Performance: rendering is paused by an `IntersectionObserver` when a stage scrolls out of view and by
`visibilitychange` when the tab is hidden, device pixel ratio is capped at 2, and hotspots are
re-projected every third frame.

Accessibility: the canvas is focusable and fully keyboard-operable (arrows orbit, ↑/↓ change camera
height, `+`/`-` zoom, `Home` resets, `Shift` for bigger steps), the current viewing angle is announced
in a live region, every marker is a real button with a text description, auto-rotation and animation
respect `prefers-reduced-motion`, and if WebGL is missing the stage explains that the same details are
in the specification panel below.

### Swapping in real CAD models

The devices are currently **procedural geometry** — the NU® pair in `core/three/nu-model.factory.ts`,
built to the product photography and the dimension drawing (397 × 270 × 337 mm, Ø167 mm brush pot,
grey housing with orange sealing details), and the Neptun T2000 in
`core/three/neptun-model.factory.ts`, built to the catalogue photos and parts diagram (Ø 18 cm pot,
23.5 cm internal glass height, 33 × 19 × 33 cm) — but not CAD-accurate models. To use real exports:

1. Put the file in `public/models/`, e.g. `public/models/nu-portable.glb` or `neptun-t2000.glb`.
2. Set `viewer.modelUrl: '/models/nu-portable.glb'` in the data file.
3. Keep the material names used by the procedural model (`NU_Housing`, `NU_Deck`, `NU_Accent`,
   `NU_Brush`, … for the NU® devices; `NEP_Pot`, `NEP_Trim`, `NEP_Brush`, … for the Neptun) so
   the two stay interchangeable.

The GLB is loaded lazily and normalised (centred, dropped on the floor, scaled to ~0.75 m). If it
fails to load, the procedural model stays on screen — the page never goes blank.

## Contact form

`core/services/contact.service.ts` posts to `environment.contactEndpoint`, which points at this app's
own SSR server. `POST /api/contact` in [`src/server.ts`](src/server.ts) re-validates the enquiry and
e-mails it to the sales mailbox over SMTP; the visitor sees a short "our team will contact you soon"
note. Point `contactEndpoint` at an absolute URL to post to a different backend instead, or set it to
an empty string to resolve locally without sending anything.

### SMTP settings

Copy `.env.example` to `.env` in the project root and fill it in. That file holds a password, so it is
git-ignored and must never be committed.

| Variable | What it is |
| --- | --- |
| `SMTP_HOST` | the provider's outgoing mail server |
| `SMTP_PORT` | `587` for STARTTLS, `465` for implicit TLS — TLS is chosen from this |
| `SMTP_USERNAME` | the mailbox that logs in; **enquiries are sent to this address** |
| `SMTP_PASSWORD` | that mailbox's password or app password |
| `SMTP_FROM_ADDRESS` | the address mail is sent from; the account must be allowed to send as it |

`dotenv/config` loads the file from the working directory, so start the server from the project root,
and restart it after any change.

While any setting is blank the endpoint answers `503` and the form tells the visitor the request could
not be sent, rather than pretending it was delivered. If `SMTP_USERNAME` is a token rather than a
mailbox (SendGrid's `apikey`, for instance), enquiries go to `SMTP_FROM_ADDRESS` instead.

The e-mail carries every field the visitor filled in — name, company, e-mail, phone, the device they
chose, the one they were viewing, their message, a reference and a timestamp — with `Reply-To` set to
the visitor, so replying in the mail client answers the customer. The endpoint accepts five enquiries
per IP address per fifteen minutes.

The rules the form and the endpoint both enforce live in
[`src/shared/contact-rules.ts`](src/shared/contact-rules.ts), so the browser and the server accept
exactly the same values and a forged post is refused.

## Project layout

```
src/app/
  core/
    data/                         # ← all content: catalogue, brand, info, navigation, 3D devices
    models/                       # typed contracts for the above
    services/                     # contact + quote submissions
    three/                        # WebGL stage + procedural geometry (NU® and Neptun factories)
  pages/
    home/                         # /
    brand/                        # history, philosophy, india, people (one shared stylesheet)
    shop/                         # overview, line, product
    info/                         # faq, videos, certifications (one shared stylesheet)
    contact/                      # contact page + enquiry form
  shared/
    header/ footer/               # four menus with drop-downs; site footer with both offices
    quote-dialog/                 # the site-wide "Request a quote" form
    product-card/ product-gallery/ product-viewer/ catalog-icon/
    page-hero/ cta-band/ video-player/ nu-select/ forms/

src/shared/contact-rules.ts       # contact rules the browser AND the server enforce
src/shared/quote-rules.ts         # quote rules the browser AND the server enforce
src/server/contact-mail.ts        # SMTP config, enquiry e-mail, sending
src/server/quote-mail.ts          # quote e-mail to the office + thank-you to the visitor
src/server.ts                     # Express: static files, SSR, POST /api/contact, POST /api/quote
```
