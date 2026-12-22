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
- Plain JavaScript (`javascript/main.js`) for the NL/EN language switch, the footer year and the scroll animations

## Languages (Dutch / English)

The site is written in Dutch in the HTML (the default language). English translations are in `lang/en.json`.

- Every visitor sees Dutch first.
- The NL/EN buttons at the top of the page switch languages; the choice is remembered in `localStorage`.

To make a text translatable, give the element a key and add that key with the English text to `lang/en.json`:

```html
<p data-i18n="home.subtitle">Welkom bij mijn portfolio.</p>
<img src="..." alt="Foto van Jason" data-i18n-alt="img.profile">
```

Also supported: `data-i18n-content` (for `<meta>`) and `data-i18n-aria-label`.
An element with `data-i18n` must only contain text (wrap text next to an icon in a `<span>`).

## Run locally

The English translation is loaded with `fetch`, which does not work when you open the file directly (`file://`); the Dutch version does work that way. Start a small local server in this folder instead:

```bash
python -m http.server 5500
```

Then open http://127.0.0.1:5500 in your browser.
