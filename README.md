# SwipeHome landing page

A static landing page to test demand for SwipeHome. Plain HTML, CSS, and one small JavaScript file. No build step, no framework, no dependencies.

The page is live at https://swipehome.app/ after you deploy it.

## Run it locally

```sh
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/.

## Files

| Path | Content |
| --- | --- |
| `index.html` | The page: hero, how it works, swipe demo, landlords, waitlist, FAQ |
| `privacy.html` | Privacy note for the waitlist |
| `styles.css` | All styles. Design tokens are the CSS variables at the top |
| `app.js` | Swipe demo, UTM capture, waitlist submit, analytics event |
| `assets/` | Three property photos, stored locally |
| `og.png` | Social preview image (1200×630) |
| `favicon.svg` | Icon |
| `.github/workflows/pages.yml` | GitHub Pages deploy |

## Deploy

### Cloudflare Pages

1. Connect the repository.
2. Framework preset: **None**.
3. Build command: empty. Output directory: `/`.

### GitHub Pages

1. Push to `main`.
2. Settings → Pages → Source: **GitHub Actions**.
3. The workflow deploys at `https://<user>.github.io/swipehome_landing/`.

For a custom domain, add the domain in Pages and create a `CNAME` file with the domain name.

## Before you publish

1. **Waitlist endpoint.** In `app.js`, set `FORM_ENDPOINT` to a Formspree or Tally endpoint. While it is empty, the form shows a success state and sends nothing.
2. **City.** Search for "Lisbon" in `index.html` and replace it with the city you test. Update the three flats and the prices too.
3. **Domain.** Replace `https://swipehome.app/` in `index.html` (canonical and Open Graph tags) and in `robots.txt`.
4. **Email.** Replace `hello@swipehome.app` in `index.html` and `privacy.html`.
5. **Analytics.** Listen for the page events, or add a script such as Plausible or Cloudflare Web Analytics in `index.html`. The page dispatches:

   ```js
   window.addEventListener("swipehome:event", (event) => {
     console.log(event.detail); // { name: "waitlist", props: { role, city, utm_source } }
   });
   ```

   Events: `swipe` (with `liked`, `flat`, `position`) and `waitlist` (with `role`, `city`, `utm_source`).

6. **Open Graph image.** `og.png` uses the current copy. Regenerate it if the headline changes.

## Measure

Use one link per channel, for example:

```
https://swipehome.app/?utm_source=reddit_lisbon
https://swipehome.app/?utm_source=flyer_cafe
https://swipehome.app/?utm_source=uni_group
```

The form stores `utm_source` with each signup. Read these numbers after two weeks and 150–250 visits:

| Metric | Good | Bad |
| --- | --- | --- |
| Email capture rate | 8% or more | under 3% |
| Swipe demo use | 25% or more of visitors | under 10% |
| Landlord signups | 5 or more | 0 |

If capture is low and demo use is high, change the message. If both are low, change the channel.

## What the page does not do

- No backend, no database, no authentication.
- No cookies and no tracking by default.
- No build step and no package manager.
