# SwipeHome landing page

One page with one goal: get private landlords in the Netherlands to fill in the survey.
Plain HTML and CSS, no build step. Live address: https://swipehome.nl/ (once the domain is connected).

## Preview

```sh
python3 -m http.server 8080
```

Open http://127.0.0.1:8080/.

## Files

| Path | Content |
| --- | --- |
| `index.html` | The page |
| `privacy.html` | Privacy page |
| `styles.css` | Styles; colours and fonts are the variables at the top |
| `app.js` | Fires an event when the survey is opened (for later analytics) |
| `assets/` | Local fonts |
| `og.png` | Preview image for WhatsApp, LinkedIn and others |

## Links

- Survey: https://docs.google.com/forms/d/e/1FAIpQLSfJEafBGZTWn8RPGQla0ybKWYMkmEhp9gFQftKljJFyTNVZsQ/viewform
- Email form: https://docs.google.com/forms/d/e/1FAIpQLScEXTArCqWAGK-7rume_tP_OLHr90QxAn7CWinZztSs0VSO0w/viewform

To change the survey link, replace it everywhere in `index.html` and in `privacy.html`.

## Publishing

Every push to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.
Custom domain: Settings, Pages, Custom domain: `swipehome.nl`.

## Contributing

Issues are welcome. Pull requests are not accepted.
See [CONTRIBUTING.md](.github/CONTRIBUTING.md).
