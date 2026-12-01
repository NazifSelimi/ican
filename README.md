# iCan website

The iCan website, built with **React + TypeScript + Vite**, following the iCan Visual Guidelines (`../Brandbook pdf.pdf`).

## Run it

```bash
npm install      # first time only
npm run dev      # start at http://localhost:5173 — the page reloads as you edit
npm run build    # check types and build the production site into dist/
npm run lint     # look for common mistakes
```

## How the project is organised

```
src/
├── main.tsx              ← starts the app (fonts, global CSS, router)
├── App.tsx               ← ROUTES: which page shows at which URL
├── content/site.ts       ← ALL TEXT on the site (edit this to change wording)
├── styles/
│   ├── tokens.css        ← BRAND: colours, fonts, spacing from the brandbook
│   └── global.css        ← base styles for the whole site
├── layouts/MainLayout.tsx← header + page + footer frame
├── components/           ← reusable building blocks (Button, Logo, Header…)
├── pages/                ← one file per page (Home, Programs, About, Contact)
├── features/attendance/  ← where the attendance system will go (see its README)
└── assets/
    ├── brand/            ← logos + cover shape, extracted from the brandbook as SVG
    ├── icons/            ← brand icon set (brandbook p.25)
    ├── illustrations/    ← brand illustrations (brandbook p.13–14)
    └── photos/           ← photos from the brandbook
```

Each component has a matching `*.module.css` file. "CSS Modules" means the class names
only apply to that component, so styles never leak into other parts of the site.

## Common tasks

| I want to…                         | Edit                                                    |
| ---------------------------------- | ------------------------------------------------------- |
| Change text, hours, contact info   | `src/content/site.ts`                                   |
| Add or remove a program            | the `programs` list in `src/content/site.ts`            |
| Change a brand colour              | `src/styles/tokens.css`                                 |
| Add a page                         | new file in `src/pages/` + a `<Route>` in `src/App.tsx` |
| Add an icon                        | drop an SVG in `src/assets/icons/` + add its name to `IconName` |

## Brand rules we follow (from the brandbook)

- **Colours:** only the five brand colours (lime `#BEE100`, orange `#FF8737`, navy `#00416E`, blue `#00A5FF`, yellow `#FFC300`) plus lighter/darker shades of them.
- **Fonts:** PT Sans Bold for titles, PT Sans Regular for body text. Montserrat ExtraBold is only inside the logo.
- **Logo:** dark logo on light backgrounds, white logo on dark ones. On photos, put it in the corner opposite the focus, with breathing space.
- **Photos:** may use a brand-colour filter (see `BrandPhoto` component).

## Still to do

- Replace the **PLACEHOLDER** address, email, phone, hours and social links in `src/content/site.ts`.
- Check the program list and wording match what iCan really offers.
- Connect the contact form to a real service (see the `TODO` in `src/pages/ContactPage.tsx`).
- Deploying: `npm run build` produces a static `dist/` folder that works on Netlify, Vercel, Cloudflare Pages or GitHub Pages. Configure the host to send every URL to `index.html` so links like `/about` work on refresh.
