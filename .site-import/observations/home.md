# Home page (/) — rebuilt from the owner's saved copy of https://ticketmaster.sg/

The live site blocked automated capture, so the source was the uploaded saved HTML plus the
site's public stylesheets, fonts and images. The live page was not opened in a browser, so
behaviour was taken from the page's own scripts, not observed.

| Control | Layout | Expected | Preview result |
| --- | --- | --- | --- |
| Header links (Events, Venues, Sign In/Register) | desktop 1280 | visible, keep source paths | pass |
| Categories dropdown (hover/click) | desktop | Concerts, Sports, Arts, Family links | pass |
| Location panel (SG button) | desktop, phone | 33 countries, 40vw / full width, Escape and Back close | pass |
| Language panel (EN button) | desktop | English entry, Back closes | pass |
| Banner carousel next / previous / wrap / pause | desktop | slide 2, wraps to 37, pause stops autoplay | pass |
| Popular Events tabs | desktop | New Onsales shows its own 12 cards | pass |
| Menu button + Categories submenu | phone 390 | full-width panel, submenu opens | pass |
| Footer accordion | phone | Customer Care opens | pass |
| Footer columns | desktop | all four lists visible | pass |
| Scroll to bottom with wheel | phone | reaches footer | pass |

Not available in the preview: search suggestions (needs the site's server), the "More" menu
(the site's own styles hide it at the tested widths), the two advertisement slots (empty in
the saved file), Cookie Settings (third-party consent tool). Links to pages that are not
imported (/activity, /venues, /categories/*, /login, event pages) keep their paths and show
the 404 page.
