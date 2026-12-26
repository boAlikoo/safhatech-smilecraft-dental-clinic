# Customize SMILECRAFT

Routine changes need only JSON and image files. Keep matching entries in English (`en`) and Arabic (`ar`) everywhere. After every change, run `npm run validate`, which reports missing translations, broken references and missing images.

| File | What to edit |
| --- | --- |
| `src/data/business.json` | Clinic name, wordmark, tagline line, description, address, timezone, hero, clinic photo, demo mode and contact details |
| `src/data/services.json` | Treatments: names, descriptions, starting prices, visit length, category and order |
| `src/data/barbers.json` | The clinic's dentist (the file keeps the master product's name): profile, portrait, qualifications and specialties |
| `src/data/gallery.json` | Gallery photos, alt text and captions |
| `src/data/hours.json` | Weekly opening hours and closure dates |
| `src/data/settings.json` | Request window, time steps, default language and feature switches |
| `src/data/theme.json` | Colors |
| `src/locales/en.json` and `ar.json` | All page wording: section titles, About, Why, Journey, FAQ, form labels, errors and the request message |
| `index.html` and `public/favicon.svg` | Browser title, description, sharing image and icon |

## 1. Replace the demo contact details (required before launch)

SMILECRAFT is fictional, so `business.json` has `"demo": true` and blank contact fields. The contact section shows placeholders instead of links. For a real clinic:

```json
"demo": false,
"contact": {
  "phone": "9611234567",
  "whatsapp": "96170123456",
  "instagram": "https://www.instagram.com/clinic-handle",
  "maps": "https://maps.app.goo.gl/your-link"
}
```

- Phone and WhatsApp numbers use digits only, with the country code and no `+` or spaces. Use numbers the clinic has verified.
- Leave a field as `""` to hide that action.
- With `demo: false`, appointment requests require a valid WhatsApp number (the validator checks this). The request preview then offers "Continue in WhatsApp".
- Update `address`. The contact list, the location card and the short hero tag all read it (the hero tag uses its last two comma-separated parts, so write it as "…, Area, City").
- The location card's street drawing is decorative. The real map is the "Get directions" button, which appears on the card once `contact.maps` holds a verified Google Maps link and `demo` is `false`.
- Change `contactHint`, `barberNote` and `phonePlaceholder` in both locale files, since they mention the fictional demo. (In live mode, the hint and phone placeholder are no longer shown.)

## 2. Clinic identity and hero

In `business.json`, change `id` once (for example `"cedar-dental"`). It keeps the visitor's language preference separate from other sites. Then update `name`, `wordmark`, `signature`, `description`, and `address` in both languages.

`hero.title` holds one bilingual object per heading line. The second line is shown in teal. `hero.image` is a portrait photo (about 1200×1500) shown in the arch frame. `storefront` is the clinic photo used in the About section; set it to `null` to hide it.

## 3. Treatments

Each treatment in `services.json` looks like this:

```json
{
  "id": "teeth-whitening",
  "name": { "en": "Teeth Whitening", "ar": "تبييض الأسنان" },
  "description": { "en": "In-clinic whitening ...", "ar": "تبييض داخل العيادة ..." },
  "priceCents": 22000,
  "duration": 75,
  "category": { "en": "Cosmetic", "ar": "التجميل" },
  "enabled": true,
  "order": 3
}
```

- `priceCents` is the starting price in US cents (`22000` = $220). The page labels it "From", and the request says "Starting from". Agree these prices with the clinic.
- `duration` is the visit length in minutes. It decides which request times fit before closing.
- `image` (optional, as in the master product) adds a photo above the treatment name, e.g. `"image": "/images/whitening.webp"` (16:10, about 1000×625). Leave it out for the text-only list used in this demo.
- `category` drives the filter buttons. Treatments with the same English category name are grouped together.
- `enabled: false` hides a treatment without deleting it. Before deleting a treatment, remove its id from any dentist's `serviceIds` (the single dentist has none by default).
- Keep descriptions factual. Do not promise results.

## 4. The dentist

SMILECRAFT is a private clinic with **one dentist**. Keep exactly one enabled entry in `barbers.json`:

```json
{
  "id": "layla",
  "name": { "en": "Dr. Layla Haddad", "ar": "د. ليلى حداد" },
  "role": { "en": "Dentist · DDS", "ar": "طبيبة أسنان · دكتوراه في جراحة الأسنان" },
  "description": { "en": "Qualifications and a short biography...", "ar": "..." },
  "portrait": "/images/dr-layla.webp",
  "specialties": [{ "en": "Implants", "ar": "الزراعة" }],
  "enabled": true,
  "order": 1
}
```

- Leave `serviceIds` out. The master reads a missing list as "offers every treatment", so this dentist is automatically assigned to every request. Patients never choose a dentist, and the form shows no dentist field. The name appears in the request summary and in the copied or WhatsApp message.
- `role` is the short title and degree line. Put qualifications and the biography in `description`. Use only the real dentist's verified qualifications.
- `specialties` are the small labels under the biography.
- `years` (years of experience) is supported but left out on purpose. Only add real, verified facts.
- The portrait is 4:5 (800×1000 works well) and is shown in an arched frame.
- **Arabic wording is feminine** to match Dr. Layla (for example `طبيبتك` and `الطبيبة` in `barbers`, `barberEyebrow`, `barberTitle`, `barberNote`, `barber`, `serviceNote`, `aboutBody`, `step3Text`, `faq4A`, `faq5Q` and `faq5A`). For a male dentist, switch these to the masculine forms (`طبيبك`, `الطبيب`).
- Section and form wording lives in the locale keys `barbers` (menu label), `barberEyebrow`, `barberTitle`, `barberNote`, `withBarber` and `barber` (summary and message label).
- Adding a second enabled dentist is still supported by the master architecture: the section switches back to a profile grid and the form shows an optional dentist dropdown. Update the singular wording and FAQ 5 if you do.
- Set `settings.features.barbers` to `false` to hide the dentist section.

## 5. Opening hours and request window

`hours.weekly` has seven lists starting with **Sunday**. An empty list `[]` means closed. A split day can use two intervals, for example `[{"opens":"09:00","closes":"13:00"},{"opens":"15:00","closes":"19:00"}]`. Add full-day closures such as public holidays to `hours.closures` as `"2027-01-01"`.

In `settings.json`, `appointment.intervalMinutes` sets the spacing of request times and `appointment.maxAdvanceDays` sets how many days ahead visitors can choose.

## 6. Page wording, FAQ and journey

All section copy lives in `src/locales/en.json` and `src/locales/ar.json`, which must have exactly the same keys.

- About: `aboutTitle`, `aboutLead`, `aboutBody`, `aboutPoint1`–`aboutPoint3`.
- Why: `why1Title`/`why1Text` to `why4Title`/`why4Text`.
- Journey: `step1Title`/`step1Text` to `step4Title`/`step4Text`. Four steps show on a drawn curve on desktop. Other counts show in a row without the curve.
- FAQ: `faq1Q`/`faq1A`, `faq2Q`/`faq2A`, and so on. To add a question, add `faq7Q` and `faq7A` to **both** files. To remove the last one, delete its pair from both files. Numbering must stay continuous: a gap stops the list.
- Keep `{business}` and `{name}` placeholders in translated strings.

## 7. Photos

Save photos in `public/images/` with lowercase, hyphenated names and reference them as `/images/name.webp`. WebP at the sizes used here keeps the page fast: hero 1200×1500, clinic photo 1600×1100, portraits 800×1000, gallery 1000–1200 px wide. Write a short, specific `alt` text in both languages for every photo. Avoid procedure close-ups. Use only photos the clinic owns or has permission to use, and update the credits in `README.md`.

The desktop gallery uses a designed mosaic for exactly eight photos. With any other number, it falls back to an even grid.

## 8. Colors and fonts

`theme.json` keys keep the master product's names: `canvas` (page), `surface` (mint panels), `bronze` (the teal accent), `cream` (soft section background), `white`, `muted` (secondary text), `line` (borders) and `ink` (navy text and dark sections). Use six-digit hex values. Keep `muted` and `ink` dark enough for readable text. A darker teal for small text is derived automatically from `bronze` and `ink`.

Fonts are self-hosted in `public/fonts/` and declared at the top of `src/styles.css`.

## 9. Features

In `settings.json`, set any of these to `false` to switch it off: `barbers`, `offers`, `gallery`, `appointments`, `currency`, `language`, `status` (open/closed badge), `phone`, `whatsapp`, `instagram`, `maps`.

- `offers` is off in this demo. `offers.json` holds one example offer that appears if you switch it on.
- `currency` is off, so prices show in USD only. Switching it on adds a USD/LBP selector, which uses `exchangeRate`.

## 10. Check before handover

Run `npm ci`, `npm run validate`, `npm test`, `npm run lint` and `npm run build`, then `npm run preview`. Check both languages on a phone and a desktop, complete a request from a treatment and from the dentist section, and confirm that contact links open the right clinic.
