# Kelvin Nacho — Portfolio

A personal portfolio site for Kelvin Nacho, graphic designer and front-end web developer. Built from scratch with plain HTML, CSS, and JavaScript — no framework, no build step, just clone and open.

**Live preview:** open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Vercel).

## Design

- **Theme:** "The Plot" — a graphite-charcoal ground with a muted gold plot-line as the recurring motif, tying the visual language back to both the brand-design and data-visualization work shown on the page.
- **Fonts:** [Sora](https://fonts.google.com/specimen/Sora) for display type, [Inter](https://fonts.google.com/specimen/Inter) for body copy, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for labels and data.
- **Icons:** [Font Awesome Free](https://fontawesome.com/) via CDN.

## Structure

```
portfolio/
├── index.html          # single-page site: hero, about, skills, projects, process, contact
├── css/
│   └── style.css        # design system + layout
├── js/
│   └── main.js           # nav, scroll reveals, filters, hero animation, contact form
├── assets/
│   └── images/
│       ├── profile.jpg
│       ├── project-web-traffic.png
│       ├── project-kenya-gdp.png
│       └── project-chess.png
└── README.md
```

## Features

- Fully responsive, mobile-first navigation
- Services section covering both graphic design and web development offerings
- Animated hero plot-line and stat counters
- Scroll-triggered reveals for skill bars and project cards
- Filterable project grid (All / Data Viz / Web App)
- Direct contact via email, phone, and WhatsApp
- Accessible: skip link, visible focus states, `prefers-reduced-motion` support, semantic landmarks
- No build tools or dependencies required — everything runs from static files

## Customize

- **Content:** edit the copy directly in `index.html`.
- **Colors / type:** all design tokens live at the top of `css/style.css` under `:root`.
- **Contact form:** the form in `#contact-form` is front-end only. Wire it to a real endpoint (e.g. Formspree, Netlify Forms, or your own API) in `js/main.js`.
- **Projects:** add a new `<article class="project-card">` block in the projects grid and drop an image in `assets/images/`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set the source to the `main` branch, root folder.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## License

Free to use and adapt.
