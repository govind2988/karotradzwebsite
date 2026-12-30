# KaroTradz website 2.0

Four static pages in the KaroTradz Website 2.0 design system: HTML, compiled Tailwind CSS and vanilla JavaScript.

## Open it

Open `index.html` in a browser. To test it as a real site, run `npx serve .` and open the address it prints.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | Homepage |
| `products/eco-packaging.html` | Eco packaging category page |
| `markets/uk.html` | UK market page |
| `manufacturers.html` | Page for Gujarat manufacturers |
| `assets/css/style.css` | Compiled styles. Do not edit. |
| `assets/js/main.js` | Site code, minified. Do not edit. |
| `assets/js/plugins.js` | jQuery slim 3.7.1, Owl Carousel 2.3.4 and WOW.js 1.2.2 |
| `src/css/style.css` | Styles to edit |
| `src/js/main.js` | JavaScript to edit |
| `tailwind.config.js` | Design tokens: colours, type, spacing, radii |

## Change it

Needs Node.js 18 or newer.

    npm install
    npm run build

`npm run watch` rebuilds the CSS while you work. Run `npm run build` after adding new Tailwind classes to a page.

## Before going live

1. **Connect the forms.** Each `<form>` has an empty `data-endpoint=""`. Put your form address there (Formspree, or your own API). It receives a normal POST. Until then, visitors see "Your details were not sent".
2. **Fill in the text in square brackets.** Search the HTML for `[`: company name, address, email, WhatsApp, MOQs, sizes, transit time and four FAQ answers.
3. **Add photos.** Replace each `<div class="photo-slot">` with a WebP image, for example `<img class="aspect-[4/3] w-full object-cover" src="assets/images/bagasse-plates.webp" alt="Stack of round bagasse plates" width="800" height="600" loading="lazy">`. On the eco page, leave out `loading="lazy"` for the top photo. Then run `npm run build`.
4. **Check these statements are true today:**
   - "Every eco claim on this page has proof on file" (eco page)
   - "Each rule links to its official source" (UK page; the links are not there yet)
   - "Each has samples and spec sheets" (homepage)
5. **Point links at real pages as you build them.** All product cards open the eco page and all market cards open the UK page, as in the original design. "Spec sheet (PDF)" links go to the sample request, and the Hindi and Gujarati links go to the form.
6. **Check the web address.** Canonical, sharing and sitemap addresses use `https://www.karotradz.com/`.

## Deploy

Upload `index.html`, `manufacturers.html`, `products/`, `markets/`, `assets/`, `robots.txt` and `sitemap.xml` to any static host. Turn on gzip or Brotli compression and long caching for `/assets/`. Then submit `sitemap.xml` in Google Search Console.

## Good to know

- Links can choose form options: `index.html?country=uk&category=textiles#samples`. Countries: `uae`, `uk`, `us`, `de`. Categories: `eco`, `auto`, `textiles`, `building`.
- Scroll animations are off for visitors who ask for reduced motion.
- Licences: Tailwind CSS, Animate.css, jQuery, Owl Carousel and WOW.js 1.2.2 are MIT. Lucide icons are ISC. Poppins is under the SIL Open Font License.
