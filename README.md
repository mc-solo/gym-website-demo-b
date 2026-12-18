# The Brave Kitchen QR Menu Demo

Dedicated QR menu project only, branded The Brave Kitchen by Brave
Wellness and Excellency Center. This is not a gym website. Customers scan
the QR code and land straight on the menu. No top demo ribbon, sample
note lives in the footer only.

Live demo target: https://mc-solo.github.io/gym-website-demo-b/

Root route and QR menu route both open the same menu:

```text
https://mc-solo.github.io/gym-website-demo-b/
https://mc-solo.github.io/gym-website-demo-b/#/menu
```

QR menu URL encoded in `qr-menu.svg`:

```text
https://mc-solo.github.io/gym-website-demo-b/#/menu
```

## Important

All meals, prices, calories, protein, ingredients and allergens are sample
content. Replace them with the real menu, real contact details and licensed
or client photos before launch. Demo order and contact buttons do not use a
real phone number. In the final version the order button opens Telegram or
WhatsApp with the item name and price already written.

## Design

Clean Fresh Wellness with Liquid Glass: cream, deep green, fresh green,
one warm apricot touch. Following Apple HIG Materials, glass (translucent
blur plus saturate, bright edge highlight, soft shadow) sits only on
floating controls: header, sticky search and category bar, mobile bottom
bar, modal sheet and toast. Meal cards carry no backdrop blur, use fixed
image aspect ratio, lazy async images and content-visibility, so mobile
scrolling stays neat and smooth with no layout shift. Unnecessary features
removed: no sorting, goal filters, available-only toggle, copy-link button
or contact strip. Short transitions only, transform and opacity, 160 to
280ms, with prefers-reduced-motion and reduced-transparency fallbacks.
Lucide icons throughout, no emoji icons.

## Pages and functionality

- Brave Kitchen Menu at `#/` and `#/menu`: 12 sample meals with images, ETB
  prices, calories, protein, at most one small tag, sold out state, search
  and sticky category chips. Nothing else.
- Meal detail bottom sheet: ingredients, allergens, full macros and a demo
  order message the customer can copy.
- QR Poster at `#/qr-poster`: printable poster with the real QR code,
  download and print buttons.
- Admin Demo at `#/admin`: login screen, dashboard counts, menu item
  Available and Featured toggles that update the public menu, add and edit
  meal form, category management, settings with menu announcement banner,
  QR download page and reset.

Admin changes persist only in each visitor browser local storage. This is
demo state only. Production needs server side admin login and storage.

## How it works

```mermaid
flowchart LR
    Customer[Customer] -->|Scans printed QR| Menu[Brave Kitchen Menu]
    Menu --> Detail[Meal Detail Sheet]
    Detail --> Message[Order Message]
    Admin[Admin Demo] --> Items[Menu Items and Toggles]
    Items --> Menu
    Admin --> QR[QR Code and Poster]
    QR --> Customer
```

## Files

- `index.html` page shell, header, footer, mobile quick bar.
- `styles.css` Clean Fresh design, Lucide icon sizing, mobile menu layout.
- `app.js` sample menu data, hash routing, menu logic and admin demo state.
- `qr-menu.svg` scannable QR code for the menu URL above.
- `.nojekyll` tells GitHub Pages to serve files as they are.

Photos are remote sample images. They must be replaced or licensed before
client launch.

## Run locally

```sh
cd gym-website-demo-b
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Final build notes

The production version should move menu data and admin login to a server,
add image upload with compression, use the real domain for the printed QR,
and connect order buttons to the real Telegram or WhatsApp number. Online
payment and delivery tracking are phase 2 unless agreed separately.
