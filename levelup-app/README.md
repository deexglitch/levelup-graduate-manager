# Level Up App

React 19 (JavaScript) + Vite, with Tailwind CSS v4 and React Router 7.

## Running

```powershell
npm install
npm run dev
```

The app runs on <http://localhost:5173>. Requests to `/api/*` are proxied to the ASP.NET API on
<http://localhost:5045> (change it with `VITE_API_PROXY_TARGET`, see `.env.example`).

## Project structure

```
public/assets/                  Brand assets, served from /assets/... (see below)
src/
├── components/
│   ├── layout/MainLayout.jsx   Navbar + page content (every page except Home)
│   ├── logo/Logo.jsx           Level Up logo (mini logo on small screens)
│   └── navbar/Navbar.jsx       Top navigation
├── hooks/                      Your custom hooks
├── pages/                      One file per screen in levelup-designs
├── routes/
│   ├── paths.js                All URLs in one place
│   └── router.jsx              Route definitions
├── services/
│   ├── apiClient.js            fetch wrapper (get/post/put/delete, throws ApiError)
│   └── graduateService.js      Calls to /api/graduates
├── styles/
│   ├── fonts.css               @font-face rules for the self-hosted fonts
│   ├── theme.css               Brand tokens (colours, fonts)
│   ├── base.css                Element defaults in plain CSS
│   └── components.css          Reusable plain CSS classes (.retro-stripes, .text-pixel, .bg-space)
├── utils/date.js               getCurrentYear() for the "Level Up {year}" headings
└── index.css                   Imports Tailwind and the files above
```

## Pages

| Route                     | Page                   | API endpoint               |
|---------------------------|------------------------|----------------------------|
| `/`                       | `HomePage`             | -                          |
| `/graduates`              | `ViewAllGraduatesPage` | `GET /api/graduates` (and `DELETE` from the popup) |
| `/graduates/create`       | `CreateGraduatePage`   | `POST /api/graduates`      |
| `/graduates/:id`          | `ViewGraduatePage`     | `GET /api/graduates/{id}`  |
| `/graduates/:id/edit`     | `UpdateGraduatePage`   | `PUT /api/graduates/{id}`  |

## Theme

The brand guide's colours and fonts are defined once in `src/styles/theme.css` and work in both
Tailwind and plain CSS:

| Token          | Value     | Tailwind                              | CSS                         |
|----------------|-----------|---------------------------------------|-----------------------------|
| Black Hole     | `#000000` | `bg-black-hole`, `text-black-hole`    | `var(--color-black-hole)`   |
| Orbit Green    | `#E3F0D3` | `text-orbit-green`, `bg-orbit-green`  | `var(--color-orbit-green)`  |
| Solar Gold     | `#F1A51F` | `text-solar-gold`, `border-solar-gold`| `var(--color-solar-gold)`   |
| Rocket Red     | `#ED2224` | `bg-rocket-red`                       | `var(--color-rocket-red)`   |
| Lunar Blue     | `#31ADE3` | `bg-lunar-blue`                       | `var(--color-lunar-blue)`   |
| Alien Green    | `#71C389` | `border-alien-green`                  | `var(--color-alien-green)`  |
| Deep Space     | `#080808` | `bg-deep-space` (page background)     | `var(--color-deep-space)`   |
| Stardust       | `#8A8A82` | `border-stardust` (dividers)          | `var(--color-stardust)`     |
| Orbitron       | font      | `font-orbitron` (default `font-sans`) | `var(--font-orbitron)`      |
| Micro 5        | font      | `font-micro`, or the `.text-pixel` class | `var(--font-micro)`      |

The fonts are self-hosted from `public/assets/fonts` (see `src/styles/fonts.css`). Orbitron comes in
Regular (400) and ExtraBold (800); bold weights such as `font-bold` render as ExtraBold.

## Assets

Everything in `public/assets` is served from the site root, so reference it by absolute path,
for example `<img src="/assets/icons/rocket_white.webp" />` or `url("/assets/...")` in CSS.

| Folder          | Contents |
|-----------------|----------|
| `backgrounds/`  | `space-background.webp`: starfield (also available as the `.bg-space` class) |
| `fonts/`        | Orbitron Regular and ExtraBold, Micro 5 |
| `icons/`        | `rocket_black.webp`, `rocket_white.webp`: the rocket used on buttons and table headings |
| `illustrations/`| `cover.webp` (landing page), `dude.webp`, `max.webp`, `robot.webp`, `space-lady.webp`, `ufo.webp` |
| `logos/`        | `level-up-logo.webp`, `level-up-logo_mini.webp`, `softserve-logo.webp`, `time-to-level-up.webp` (landing page headline) |
