# Flight booking assistance landing page

A one-page site for call-focused search ads. It tells visitors who you are (an independent travel agency), what you help with, and gives them one clear action: call.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Lucide icons and Framer Motion.

This project is separate from the CheapTicketsDeal booking engine. It does not change it or connect to it. The "Explore Flight Options" button only links to it.

## What is on the page

1. Header with the business name, "Independent travel agency", the menu and a call button
2. Hero with the headline, the call button, "Explore Flight Options" and a short note on who you are
3. Flight booking assistance (five services)
4. Popular destinations (five U.S. cities, three international)
5. Why contact our travel team (four benefits)
6. How it works (three steps)
7. Good to know before you call (four plain facts)
8. Contact details
9. Footer with policy links and the independence disclosure
10. A call bar fixed to the bottom of the screen on phones

## Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

To check the production build:

```bash
npm run build
npm start
```

## Put it live with GitHub and Vercel

1. Create an empty repository at github.com/new. Don't tick "Add a README".
2. In this folder, run:

```bash
git init
git add .
git commit -m "Flight booking assistance landing page"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

3. On vercel.com, choose Add New, then Project. Import the repository and press Deploy. You don't need to change any settings.
4. Optional: add your tracking IDs under Project, Settings, Environment Variables (see "Tracking" below), then redeploy.

Next.js has announced a security release for December 15, 2026. After that date, run `npm update next`, commit, and push so the live site picks it up.

## Change the business name, phone number and links

Everything is in one file: `src/config/site.ts`.

| Setting | What it controls |
| --- | --- |
| `name` | Business name in the header, hero, call cards, footer and page title |
| `phone` | Every call button and every visible phone number |
| `legalName` | "Operated by ..." lines. Set to `""` to hide |
| `email`, `hours`, `address` | Contact details. Each one is hidden while it is `""` |
| `links.onlineSearch` | Where "Explore Flight Options" goes. Set to `""` to make it scroll to the flight section instead |
| `links.about`, `contact`, `privacy`, `terms` | Footer links |
| `links.bookingPolicies` | Footer "Booking Policies" link. It is blank now, so the link is hidden. Add the address when the page exists |
| `disclosure` | The independence statement in the footer |

The defaults (name, phone, email, operator and links) were taken from the live cheapticketsdeal.com site. Please check each one.

You can also set the name and phone number without editing code, using `NEXT_PUBLIC_BUSINESS_NAME` and `NEXT_PUBLIC_PHONE_NUMBER` (see `.env.example`). The email address and links still come from `site.ts`.

The page will not build with a phone number that has fewer than 10 digits, so it can't go live without a working number.

### Page text

All section text is in `src/config/content.ts`. The header menu is in `src/config/navigation.ts`.

The text follows these rules. Please keep to them when you edit:

- No guaranteed savings, "lowest price" or "exclusive fare" claims
- No statistics, ratings or testimonials unless they are real and current
- No other company's name, logo or customer-service wording

## Photos

The nine photos are free-to-use Unsplash photos, loaded from Unsplash's image server. Each photo sits on a coloured background, so if a photo can't load the page still looks finished.

To change a photo, edit its `src` in `src/config/content.ts`.

For the fastest page, host the photos yourself:

1. Download the photos you want and save them in `public/images/`, for example `public/images/new-york.jpg`.
2. In `src/config/content.ts`, change `src` to `"/images/new-york.jpg"`.
3. When no photo uses Unsplash any more, delete the `remotePatterns` block in `next.config.ts`.

Photo credits:

| Photo | Photographer | Source |
| --- | --- | --- |
| Hero (plane wing at sunset) | Jake Nackos | https://unsplash.com/photos/the-wing-of-an-airplane-as-the-sun-sets-M9cTv13zJ9Q |
| New York | mari small | https://unsplash.com/photos/new-york-city-during-golden-hour-5bbqroEE_xM |
| Los Angeles | Sebastian Banasiewcz | https://unsplash.com/photos/silhouette-of-palm-trees-during-sunset-pERCUe02B4I |
| Las Vegas | Julian Paefgen | https://unsplash.com/photos/city-with-lights-turned-on-during-night-time-uxU_jyu9e7U |
| Orlando | Mick Haupt | https://unsplash.com/photos/city-skyline-across-body-of-water-during-daytime-Tyn3-Cljx-A |
| Miami | Antonio Cuellar | https://unsplash.com/photos/aerial-view-of-city-buildings-near-body-of-water-during-daytime-KDS5lCrj_ew |
| London | Susan Q Yin | https://unsplash.com/photos/london-bridge-ImoVrhUBeFs |
| Tokyo | fan yang | https://unsplash.com/photos/tokyo-tower-stands-among-city-skyscrapers-E86nLQqdsjc |
| Paris | Andreas Weilguny | https://unsplash.com/photos/eiffel-tower-with-boats-on-the-seine-river-Ops4j3mO0P8 |

Each was listed as "Free to use under the Unsplash License" when this project was built.

## Tracking

Nothing is tracked until you add an ID. The IDs go in environment variables. `.env.example` lists them.

### What is counted

| What | How | Counted as a phone call? |
| --- | --- | --- |
| Page visits | Sent automatically by GA4 or GTM | No |
| Call button clicks | `call_button_click` event, with `cta_location` saying which button | No |
| "Explore Flight Options" clicks | `explore_options_click` event | No |
| Menu, footer and email clicks | `nav_click`, `footer_link_click`, `email_click` events | No |
| Real phone calls from the page | Google Ads "Calls from a website" conversion | Yes |
| Calls made straight from the ad | Google Ads "Calls from ads" (set up in Google Ads, not on the page) | Yes |

A button click is never sent as a completed call. A click only shows that someone tapped. Many taps never connect.

### Option A: Google Tag Manager

Set `NEXT_PUBLIC_GTM_ID`. The page then loads GTM only, so nothing is counted twice. Inside GTM, add:

- A GA4 tag
- A "Google Ads Calls from Website Conversion" tag, with the phone number exactly as it appears on the page
- A Custom Event trigger for each event name above that you want in GA4

### Option B: No Tag Manager

Set any of these:

- `NEXT_PUBLIC_GA4_ID` for Google Analytics 4
- `NEXT_PUBLIC_GOOGLE_ADS_ID` for Google Ads
- `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL` for real call tracking

For the call label, create a conversion action in Google Ads of the type "Calls to a phone number on your website". Google gives you a tag like `AW-123456789/AbCdEfGhIj`. The part before the slash is the Ads ID. The part after it is the call label.

When both are set, Google shows a forwarding number to visitors who came from your ads and counts a conversion only when a call connects and lasts as long as you set in Google Ads.

A value that doesn't look like a real ID is ignored, so a typo can't break the page.

## Before the ads go live

These are outside the page, but the page can't pass review without them.

- **Use the same business name everywhere.** The name in the ad, the name on this page and the name your agents say when they answer need to match.
- **Use the same phone number in the ad and on the page.** Google checks that the ad's number appears as text on the site the ad points to.
- **Use responsive search ads with a call asset.** Google stopped the creation of new call-only ads in February 2026, and existing ones stop showing in February 2027.
- **Keep other brands out of the ad.** Don't put another travel company's name in the headline, description, business name or display path. Bidding on a brand name as a keyword is a separate matter from using it in the ad.
- **Agents must never say or imply they are another company.** A caller who asks "Is this [another company]?" should hear "No, this is [your business name], an independent travel agency."
- **Don't advertise help with bookings made elsewhere.** The page tells those callers to contact the company they booked with. Agents should say the same.
- **Add the Booking Policies link** in `src/config/site.ts` when that page exists.

## What was tested

The page was rendered from this code and checked in a real browser (Chromium) at 360, 390, 768, 1024, 1280, 1440 and 1920 pixels wide:

- No sideways scrolling at any width
- One H1, headings in order, no empty links
- Every call button dials the configured number
- The phone menu opens, closes with Escape, and its links work
- The sticky call bar stays hidden at the top and appears after the hero button scrolls away
- Keyboard focus is visible on every link and button
- Tracking tags render correctly for GTM, for GA4 plus Google Ads, and for invalid IDs
- The styles were compiled with the real Tailwind CSS 4.3 package

What was not possible in the build environment:

- `npm install` and `next build` were not run, because the environment had no package access. Framer Motion, Lucide and the Next.js image, font and script components were stood in for by simple test versions. Please run `npm run build` once before you deploy.
- The photos could not be loaded, so they were chosen from Unsplash's own titles and descriptions and have not been seen on the page. Look at each one after your first run and swap any you don't like.

## Where things are

```
src/
  app/
    layout.tsx          Fonts, page title and description, header, footer, tracking
    page.tsx            The sections, in order
    globals.css         Colours, fonts, animations
    robots.ts, sitemap.ts, icon.svg
  config/
    site.ts             Business name, phone, email, links, disclosure
    content.ts          All section text and photos
    navigation.ts       Header menu
  components/
    layout/             Header, MobileMenu, Footer, StickyCallBar
    sections/           Hero, FlightAssistance, Destinations, WhyUs, HowItWorks, GoodToKnow, Contact
    ui/                 CallButton, CallPass, Photo, TrackedLink, Container, MotionProvider
    analytics/          Google Tag Manager / Google tag loader
  lib/
    analytics.ts        Tracking IDs and the trackEvent function
    site-url.ts         Works out the site's public address
    motion-features.ts  Loads the animation code on demand
```
