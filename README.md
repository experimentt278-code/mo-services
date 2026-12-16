# mo — services portfolio

A single-page portfolio for the AI services outreach, plus three concept demos.
Plain HTML, one CSS file per job, no framework, no build step, no external
requests (no web fonts, no analytics, no CDN). Arabic and English live on the
same page and the switch also flips the page direction.

    index.html            portfolio page
    work/dental.html      concept demo — dental clinic, Cairo
    work/hotel.html       concept demo — hotel, Sharm El-Sheikh
    work/estate.html      concept demo — real estate office, New Cairo
    assets/site.css       base: tokens, type, header, buttons
    assets/portfolio.css  portfolio page only
    assets/demo.css       demo shell + the three demo themes
    assets/i18n.js        Arabic copy for every page, plus page titles
    assets/site.js        language switch, direction, demo-form notice

## Honesty rules for this site

- The three demos are concept work for invented businesses. Every demo page
  carries a bar saying so, and the portfolio page says it again in a note.
- No invented statistics, no testimonials, no client logos, no "years of
  experience". Nothing on the page claims a client or a result that does not
  exist.
- Demo forms are not connected to anything. Submitting one says so instead of
  pretending to send.
- Contact address is the client-facing inbox: mo.warks.eg@gmail.com

## Language switch

English is the text in the HTML. `assets/i18n.js` holds the Arabic, keyed by
`data-i18n` attributes, so a missing key falls back to English rather than
leaving a blank. The choice is remembered in localStorage and can be forced
with `?lang=ar` or `?lang=en`, which is useful for sending someone straight to
the Arabic version.

## Local preview

    python3 -m http.server 8080

then open http://localhost:8080/
