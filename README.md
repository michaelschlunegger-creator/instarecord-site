# InstaRecord public website

Cloudflare Pages serves [the product page](https://instarecord-site.pages.dev/) from the main branch, output directory `dist`, without a framework or build command. This repository contains public artwork and pages only. The top-level HTML predates the current deployment and is retained as a historical fallback. Use the files in `dist`.

Preview with `python3 -m http.server 8735 --directory dist`. Check the home, support, privacy and sharing pages. The link and QR code on the sharing page lead to the public site. The 24-second film uses an iPhone simulator and preloaded sample suggestions. A text walkthrough is available under Support. Apple Intelligence availability varies. The Watch companion is optional.

The launch page uses “Coming to the App Store” until public availability is verified. The sitemap and sharing metadata refer to the Cloudflare domain. This site has no submission forms or analytics.

## Illustrated guide

The website uses the approved Build 76 simulator examples and help text in `dist/how-to/`. Run `python3 build_guide.py` after updating that folder. The page works as a list of expandable topics without JavaScript. With scripts enabled, search runs entirely in the browser. The optional Apple Intelligence search runs in the iPhone app. No questions or personal app data are sent to a search service. To verify, open How-To, try “sterio”, enlarge a screenshot, and follow Next. Check that a link to `/how-to#watch-sync` opens the transfer instructions directly.
