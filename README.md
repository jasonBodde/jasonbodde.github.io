# Portfolio Jason Bodde

Personal portfolio website of Jason Bodde, Software Developer student at ROC Mondriaan and intern at Go-Trex.

Live: https://jasonbodde.github.io

## Pages

| File | Content |
|------|---------|
| `index.html` | Introduction, short about me, languages & frameworks, internship, projects, contact and CV download |
| `about-me.html` | Who am I, skills, interests & goals, experience & education timeline |
| `portfolio.html` | About this website, colour scheme, sitemap |

## Built with

- HTML5 and CSS3 (`css/style.css`)
- [Bootstrap 5.3](https://getbootstrap.com) and Bootstrap Icons (loaded from a CDN)
- Plain JavaScript (`javascript/main.js`) for the language switch, the footer year and the scroll animations

## Languages (English / Dutch)

The site is written in English in the HTML. Dutch translations are in `lang/nl.json`.

- Visitors whose browser is set to Dutch automatically see the Dutch version; everyone else sees English.
- The EN/NL buttons in the menu switch manually; the choice is remembered in `localStorage`.

To make a text translatable, give the element a key and add that key to `lang/nl.json`:

```html
<p data-i18n="home.subtitle">Welcome to my portfolio.</p>
<img src="..." alt="Photo of Jason" data-i18n-alt="img.profile">
```

Also supported: `data-i18n-content` (for `<meta>`) and `data-i18n-aria-label`.
An element with `data-i18n` must only contain text (wrap text next to an icon in a `<span>`).

## Run locally

The translations are loaded with `fetch`, which does not work when you open the file directly (`file://`). Start a small local server in this folder instead:

```bash
python -m http.server 5500
```

Then open http://127.0.0.1:5500 in your browser.
