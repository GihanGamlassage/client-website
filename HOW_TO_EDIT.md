# How to Customize Your Golden Lens Website

Everything in `website/` is organized so you can edit text, swap photos, and add categories without touching HTML or CSS. (Your studio finance app in the main `index.html` outside `website/` is kept safe.)

## 1. Your WhatsApp Number & Brand Info
Your WhatsApp number (`+94 72 196 3804` / `94721963804`) is already set in `website/site-config.js`.
To update brand text, tagline, hero copy, about story, or add Instagram/Facebook links:
- Open `website/site-config.js` and edit `window.SITE_CONFIG`.

## 2. Adding Your Own Photos
### Hero Feature Photo & About Portrait
1. Save your photos inside `website/photos/` (e.g. `website/photos/hero.jpg` and `website/photos/about.jpg`).
2. In `website/site-config.js`, set:
   - `hero.image: "photos/hero.jpg"`
   - `about.image: "photos/about.jpg"`
   (Leave `""` to show the built-in golden editorial artwork.)

### Portfolio Gallery Works
1. Drop your photos into the matching subfolder inside `website/photos/`:
   - `website/photos/graduation/`
   - `website/photos/engagement/`
   - `website/photos/birthday/`
   - `website/photos/pre-shoot/`
   - `website/photos/wedding/`
   - `website/photos/events/`
   - `website/photos/custom/`
2. Open `website/site-config.js` and update or add entries inside `window.PORTFOLIO_ITEMS`:
```js
  {
    title: "Evening Convocation",
    subtitle: "Graduation Photography",
    category: "graduation",
    placeholderLabel: "Add graduation photo 02",
    image: "photos/graduation/grad-02.jpg",
    description: "Golden-hour portraits with family on campus.",
  },
```
3. Save `website/site-config.js` and refresh `website/index.html` in your browser.

## 3. Customizing Colors or Fonts
Open `website/styles.css` and change the values in `:root` at the top:
- `--paper`: `#f8f6f1` (cream page background)
- `--white`: `#fffefa` (section white)
- `--ink`: `#25231f` (main text)
- `--gold`: `#b08a4d` (gold accent)
- `--dark`: `#24221e` (footer background)
