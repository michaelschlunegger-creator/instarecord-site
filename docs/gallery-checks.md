# Features gallery and Home links

[Website PR 5](https://github.com/michaelschlunegger-creator/instarecord-site/pull/5) · 22 December 2026

Reviewed website commit `2b9037c219b2a9cd1bb5808c7930661ff9e88cf0` on base `a39f257892c44ffd775fef415e08f5afdaa2975a`. The owner approved merging and publishing the waveform, device galleries and Home links after browser checks and independent review. Cloudflare serves only `dist` from main. The PR records deployment verification. No change to the shipping app, guide lessons, App Store or existing release gates.

## Source and scope

The initial six-second sample failed to load because it exceeded the single-segment limit. A five-second synthetic example with phrases, pauses and changes of volume passed the temporary PhoneLaunchTests/testGallerySpeech capture in the InstaRecord scheme on the InstaRecord 77 pair check simulator running iOS 27.0. The recording was opened from Library. The PNG matches the editor attachment byte for byte. The other seven images match the Build 77 simulator exports. No microphone recording, app code, test harness or private material is included. The guide retains its original Build 76 examples.

## Browser verification

Chrome 159.0.8154.113 on macOS 27.3.1 passed these checks on the local site and [Cloudflare preview](https://500dcc49.instarecord-site.pages.dev/).

- Check the header, footer, Home destinations and horizontal fit on the homepage, How-To, Support, Privacy and Share at 19 widths from 320 to 1440 CSS pixels. Confirm that the guide still has 25 topics and that searching for “sterio” returns a match.
- Open Features at 390 × 844, 844 × 390 and 1280 × 840. Check every gallery item, the editor close-up, previous and next wrapping, keyboard arrows, Escape, focus return and the close control. Confirm four 1206 × 2622 iPhone images and four 422 × 514 Watch images. Open the full image with scripts disabled.
- Check Smart Fill review, the Modern document preview, the demo dialog, reduced motion and wave pause and resume. No failed page requests or script errors were observed. Regenerating the guide produced no diff.
- Safari and physical devices were not tested. The simulator images demonstrate the interface only.

## Independent Codex review

**SAFE TO MERGE** for `2b9037c`. A separate read-only reviewer verified navigation at 13 widths, the waveform close-up, all eight images, keyboard movement, Escape and return of focus. No blocking issues were found. The deployment directory is unchanged by this evidence note.

Recommended model for this work was gpt-6.3-astra with xhigh reasoning. Execution used the current Codex session. The exact configured model and reasoning level were not independently verified.
