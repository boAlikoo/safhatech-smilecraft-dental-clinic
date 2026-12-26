# SMILECRAFT

SMILECRAFT is a bilingual (English/Arabic) dental clinic website built on Safhatech's Service & Appointment product. SMILECRAFT is presented as a private clinic run by one dentist. The clinic, its dentist, address and prices are fictional. All photography is illustrative stock imagery (see [Photo credits](#photo-credits)).

## Run locally

Use Node.js 22 LTS or newer, then run these commands from this directory.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm test` | Run the Node test suite |
| `npm run lint` | Check the React and JavaScript source |
| `npm run validate` | Check JSON content, references, and asset paths |
| `npm run build` | Validate and build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |

The stack is React with JavaScript, Vite, Tailwind CSS, and Lucide React. No server, database, or environment variables are required.

## Sections

Header with language switch and booking button, hero, service ticker, About, Services (with category filters), Your dentist, Why SMILECRAFT, Patient journey, Gallery (with a full-screen viewer), Appointment request, FAQ, Contact & location, and footer. On phones, a booking bar appears once the hero button scrolls away and hides while the form is on screen.

## Structure

- `src/App.jsx` composes the single page and manages the language preference and appointment data.
- `src/components/Layout.jsx` holds the header, contact section (with the location card) and footer.
- `src/components/content.js` holds two small helpers: numbered locale entries and the short area label.
- `src/components/Sections.jsx` holds services, the dentist profile and the optional offers section.
- `src/components/Story.jsx` holds the ticker, About, Why, Patient journey and FAQ sections.
- `src/components/Appointment.jsx` and `Dialogs.jsx` hold the request form, request preview and gallery viewer.
- `src/components/motion.js` adds scroll reveals (skipped when the visitor prefers reduced motion).
- `src/utils/` holds the schedule, appointment, currency and configuration rules, unchanged from the master product.
- `src/data/` and `src/locales/` hold editable JSON content. See the [Customization Guide](CUSTOMIZATION_GUIDE.md).
- `public/images/` holds local WebP photos. `public/fonts/` holds the self-hosted fonts and their licences.
- `tests/` and `scripts/` hold tests and local validation.

## Shared data architecture

This demo keeps the master product's data files, field names, validator and `src/utils/` logic. Inherited names are kept: the dentist lives in `barbers.json`, and the theme accent key is still called `bronze`. The extra page copy (About, Why, Journey, FAQ) lives in the existing locale files as numbered keys, so the configuration validator checks it in both languages. No schema fields were added.

### One dentist

The clinic has exactly one dentist, configured as the only active entry in `src/data/barbers.json`. It uses the master's existing single-staff behavior, with no new booking logic:

- The entry has no `serviceIds`, which the master defines as "offers every treatment", so this dentist is the only eligible one for every service.
- The shared `validateRequest` in `src/utils/appointment.js` (unchanged) assigns a sole eligible dentist automatically, and `appointmentMessage` writes their name into the request.
- The form shows no dentist field when one dentist is eligible. The dentist appears in the request summary and message. If more dentists were ever added, the master's optional dropdown would return on its own.
- `Sections.jsx` shows one profile as a featured "Your dentist" section, and several profiles as the original grid.

### Location and map

There is no embedded map, no coordinates and no map API, just as in the master product. Location data uses the master's fields in `business.json` only:

- `address` is shown in the contact list and on the location card. The hero tag shows its last two parts (e.g. "Mar Mikhael, Beirut"), so the location is edited in one place.
- `contact.maps` is the clinic's verified Google Maps link. It is validated by the master's `scripts/check-config.js` rules. When it is set, `settings.features.maps` is on and `demo` is `false`, the card shows a "Get directions" button that opens it.
- The street drawing on the card is decorative artwork, hidden from screen readers. A note under the card says it is an illustration until the directions link is configured.

One behavior differs at the component level: the phone number is required in this design, because a clinic must be able to call back. The shared validation utility is unchanged.

## Appointment rules

The form lists preferred times using the Beirut timezone, weekly hours, closures and treatment length. Past times, closed days and dates beyond the request window are excluded, and the request is checked again before preview. A request always needs manual confirmation by the clinic, and every screen and message says so.

- **Demo mode (`business.demo: true`, current):** nothing is sent. The visitor sees the request in a preview and can copy it. Contact links stay hidden.
- **Live mode:** after the clinic's verified WhatsApp number is configured and `demo` is set to `false`, the preview adds a button that opens a WhatsApp draft. The visitor sends it, and the clinic confirms separately.

Only the language preference is saved in browser storage. Names, phone numbers and messages stay in the form until the visitor copies them or opens a WhatsApp draft. The app does not know existing bookings or the dentist's calendar.

## Before going live

The phone, WhatsApp, Instagram and map fields in `src/data/business.json` are intentionally blank, and the contact section shows placeholders. Replace them with the clinic's verified details (including the Google Maps link), then replace the fictional dentist profile, address, prices and photos. Review the FAQ and service descriptions with the clinic so that nothing reads as a medical promise.

## Deploy

Import this folder as the root of a standalone Vercel project. Use the Vite preset, Node.js 22.x or newer, `npm ci`, `npm run build`, and output directory `dist`. Navigation uses anchors on a single page, so no route rewrite is needed. Set an absolute HTTPS `og:image` URL in `index.html` once the domain is known.

## Photo credits

All photos are from [Pexels](https://www.pexels.com/license/) (free to use). They were cropped and converted to WebP.

| File | Pexels photo |
| --- | --- |
| `hero-smile.webp` | https://www.pexels.com/photo/31863054/ |
| `clinic-room.webp` | https://www.pexels.com/photo/6812453/ |
| `dr-layla.webp` | https://www.pexels.com/photo/20596946/ |
| `gallery-treatment-room.webp` | https://www.pexels.com/photo/4269276/ |
| `gallery-child-smile.webp` | https://www.pexels.com/photo/7800558/ |
| `gallery-light.webp` | https://www.pexels.com/photo/305567/ |
| `gallery-consultation.webp` | https://www.pexels.com/photo/6627325/ |
| `gallery-aligners.webp` | https://www.pexels.com/photo/35000852/ |
| `gallery-instruments.webp` | https://www.pexels.com/photo/6812484/ |
| `gallery-kids-visit.webp` | https://www.pexels.com/photo/8260440/ |
| `gallery-brushing.webp` | https://www.pexels.com/photo/9475385/ |

The people in these photos are not SMILECRAFT staff or patients. For a real clinic, replace them with the clinic's own photography, with the permission of everyone shown.
