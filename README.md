# Fitness Karkhana Gym — Website

A premium, dark-themed, responsive one-page website built with plain HTML5, CSS3, and vanilla JavaScript (no frameworks, no build step).

## Folder structure

```
fitness-karkhana/
├── index.html      → all page markup & content
├── style.css        → all styling, design tokens, animations
├── script.js        → all interactivity (BMI calc, slider, lightbox, nav, etc.)
├── images/          → put real photos here (see list below)
├── icons/           → favicon.svg placeholder (swap with real logo mark)
└── assets/          → put the hero background video here
```

## Placeholder assets to replace before launch

Drop real files into `/images` using these exact filenames (or update the paths in `index.html`):

- `hero-bg.jpg` — fullscreen hero background photo
- `about-gym-floor.jpg` — about section photo
- `trainer-1.jpg`, `trainer-2.jpg`, `trainer-3.jpg` — trainer headshots
- `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg` — member photos
- `gallery-1.jpg` … `gallery-6.jpg` — gym floor photos for the gallery grid

In `/assets`:
- `hero-video-placeholder.mp4` — optional background video reel for the hero (falls back to `hero-bg.jpg` if missing)

## Things to configure

1. **Phone number** — replace every `+91XXXXXXXXXX` in `index.html` (tel: links, WhatsApp links) with the real number.
2. **Google Maps embed** — the current iframe uses a generic Durgakund query. For pinpoint accuracy, generate a proper embed URL from Google Maps ("Share" → "Embed a map") using the exact gym location and paste it into the `iframe src` in the Contact section.
3. **Contact form** — `script.js` currently only validates and shows a success message locally. Connect it to a real backend or a service like Formspree/EmailJS to actually receive submissions.
4. **Social links** — the `#` placeholders in the footer and trainer cards should point to real Instagram/Facebook/YouTube/WhatsApp profiles.

## Notes for editing

- All colors, fonts, and spacing are defined as CSS variables at the top of `style.css` under `:root` — change them once and the whole site updates.
- Sections in `script.js` are numbered and commented so you can find BMI calculator, slider, lightbox, etc. quickly.
- The site respects `prefers-reduced-motion` for accessibility.
