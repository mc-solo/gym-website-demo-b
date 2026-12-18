# Brave Wellness and Excellency Center Demo

Static demo for a gym website with a dynamic QR meal-prep menu and admin panel.
Built to show a client two design directions before the real build.

Live demo target: https://mc-solo.github.io/gym-website-demo-b/

QR menu URL encoded in `qr-menu.svg`:

```text
https://mc-solo.github.io/gym-website-demo-b/#/menu
```

## Important

All brand names, prices, trainers, schedule entries and meals are sample content.
Replace them with real gym content, real contact details and licensed or client
photos before launch. Demo contact buttons do not use a real phone number.

## Design sets

Use the A/B switcher in the header. The choice is saved in local storage.

- Set A, Volt Dark Performance: near-black background, volt lime accent, bold
  condensed headings, sharp cards. Best for strength and bodybuilding energy.
- Set B, Clean Fresh Wellness: warm off-white background, deep green and
  apricot accents, rounded cards, friendly headings. Best for beginners and
  fresh meal-prep trust.

For the final site, pick one set only so the brand stays consistent and cheap
to maintain.

## Pages and functionality

- Home: hero offer, goal cards, today schedule, featured meals, membership
  preview, trainers, visit call to action.
- Programs: goal filter with intensity, duration and days.
- Schedule: day tabs with today first, program and trainer filters.
- Trainers: specialty filter and personal training enquiry links.
- Membership: three sample plans, comparison table and FAQ.
- Meal Prep: how QR ordering works and featured dishes.
- QR Menu: search, sticky category chips, goal filters, available only toggle,
  sort by price, protein, calories or featured, meal detail sheet with
  ingredients, allergens and macros.
- About and Gallery: sample story and filterable photo gallery.
- Contact and Visit: sample location, hours and demo contact buttons.
- Join or Trial: short form with demo success state.
- FAQ and Privacy: sample answers and privacy text.
- Admin Demo: dashboard counts, menu item toggles for Available and Featured
  that update the public menu in demo state, add and edit meal form, category
  management, settings with menu banner, QR download page and login screen.
- QR Poster: printable poster with the real QR code, download and print buttons.

## How it works

```mermaid
flowchart LR
    Visitor[Visitor] --> Home[Home and Programs]
    Home --> Join[Join or Trial]
    Customer[QR Customer] -->|Scans printed QR| Menu[QR Menu]
    Menu --> Detail[Meal Detail]
    Detail --> Message[Prefilled Message in Final Version]
    Admin[Admin Demo] --> Items[Menu Items and Toggles]
    Items --> Menu
    Admin --> QR[QR Code and Poster]
    QR --> Customer
```

## Files

- `index.html` page shell, header, footer, mobile quick bar.
- `styles.css` both design sets and responsive layout.
- `app.js` sample data, hash routing, menu logic and admin demo state.
- `qr-menu.svg` scannable QR code for the menu URL above.
- `.nojekyll` tells GitHub Pages to serve files as they are.

Photos are remote sample images. They must be replaced or licensed before
client launch.

## Run locally

```sh
cd gym-website-demo
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Final build notes

The production version should move menu data and admin login to a server,
add image upload with compression, use the real gym domain for the printed QR,
and connect order and join buttons to the gym Telegram or WhatsApp number.
Online payment, delivery tracking, class booking and member accounts are
phase 2 unless agreed separately.
