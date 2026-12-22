# InstaRecord public website

Cloudflare Pages serves [the product page](https://instarecord-site.pages.dev/) from the main branch, output directory `dist`, without a framework or build command. This repository contains public artwork and pages only. The top-level HTML predates the current deployment and is retained as a historical fallback. Use the files in `dist`.

Preview with `python3 -m http.server 8735 --directory dist`. Check the home, support, privacy and sharing pages. The link and QR code on the sharing page lead to the public site. The 24-second film uses an iPhone simulator and preloaded sample suggestions. A text walkthrough is available under Support. Apple Intelligence availability varies. The Watch companion is optional.

The launch page uses “Coming to the App Store” until public availability is verified. The sitemap and sharing metadata refer to the Cloudflare domain. This site has no submission forms or analytics.

## Illustrated guide

The website uses the approved Build 76 simulator examples and help text in `dist/how-to/`. Run `python3 build_guide.py` after updating that folder. The page works as a list of expandable topics without JavaScript. With scripts enabled, search runs entirely in the browser. The optional Apple Intelligence search runs in the iPhone app. No questions or personal app data are sent to a search service. To verify, open How-To, try “sterio”, enlarge a screenshot, and follow Next. Check that a link to `/how-to#watch-sync` opens the transfer instructions directly.

## Homepage wave

The homepage draws a decorative sound wave behind the device artwork using a local script and a canvas. No audio, microphone or third-party service is involved. The wave stays still when Reduce Motion is enabled. Otherwise use the round pause or play button at the lower right of the opening section. Motion also stops when the section leaves the screen, the tab is hidden or a dialog is open.

For a visual check, compare the homepage at phone and desktop widths. Check the wave on both sides of the devices, the contrast under the text and the pause button. Pause and resume with a keyboard, open and close the demo, then turn on Reduce Motion and check that the button disappears and the wave stays still. Publishing uses only the files under `dist`.

## Studio credit and device preview

The navigation credits Navarro Studios using the mint and white Pearl logo. The guide uses the Support header through `build_guide.py`. The 13-inch iPad Pro simulator screenshot uses synthetic data from the Build 77 recording screen before pairing. The public page labels the iPad as a preview. It makes no promise of availability in the initial release. Keep Apple Intelligence claims limited to supported devices.

Verify that the credit and header links fit on narrow screens, the iPad availability answer opens and both sides of the Watch band remain visible. The guide lessons and illustrations still describe Build 76.

## Device galleries and Home navigation

The Features link opens `/#tour`. The iPhone editor close-up uses the same unmodified screen as the second gallery item. Its waveform comes from a five-second synthetic speech example with pauses and volume changes in an isolated simulator fixture. The other seven images come from the Build 77 simulator examples. The source app revision for the editor was 8f5598d. The fixture and its audio stay outside the website. These illustrations do not establish real-world device performance.

Open any screenshot for the full-screen viewer. Use the arrows to move between iPhone and Apple Watch, Escape or the close button to return, and the image itself to open the original. Links open the original directly without JavaScript. Keep Home visible in the header and footer on narrow screens. Regenerate How-To from Support when changing these shared links. Guide lessons and their Build 76 images remain separate.

## Homepage artwork

The homepage leads with voice recording and transcription for notes, interviews, lectures and meetings. Explore features opens the editor gallery. The Watch shortcut goes to `#remote`, with instructions for controlling a nearby paired iPhone and for using the Watch microphone independently. Keep the open, unlocked iPhone requirement and timer confirmation explicit. The AI section and document examples follow the recording features. Meeting minutes are one example among 20 templates.

The square artwork is a generated product illustration based on the phone and Watch home screens. It is separate from the simulator galleries. The two WebP sizes serve the same composition. Preserve the intrinsic dimensions, high fetch priority, descriptive text and clear space for the wave. On narrow screens the picture appears between the introduction and the drafting explanation.


## Website sharing

Run `node tools/render-previews.cjs` from the repository root with Playwright and Chrome available to render the two website cards from local assets. Check the 1200 × 630 link preview and 1080 × 1350 download, including the QR destination. The public share action only includes website text and a URL. Each public page describes the shared artwork in its link metadata. Run `python3 build_guide.py` when the shared Support header changes.
