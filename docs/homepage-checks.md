# Recording to minutes homepage

[Website PR 6](https://github.com/michaelschlunegger-creator/instarecord-site/pull/6) · [Reviewed preview](https://f300af02.instarecord-site.pages.dev/) · 22 December 2026

The reviewed website revision is `3ef4f42a182cfa81eb0f2b16d84198201e6750fe`, based on `3dc1f293a606c040cb7d897daaf355f5c1f50085`. Only website files changed. The PR tracks owner approval and any production deployment. Check the production site only after an approved merge. No app, submission, guide content or release gate changed.

## Decision

The homepage pairs “Record meetings. Get minutes.” with voice recording, transcription, optional Apple Intelligence on supported iPhones and an explicit review step. The original slogan remains in the page title. The promotional image uses the iPhone and Watch home screens as visual references and depicts the result as a page of minutes. It is AI-generated artwork, separate from the unmodified screenshots. The previous artwork is in the iPad preview answer. The launch status remains unchanged.

## Checks

Chrome 159.0.8154.113 on macOS 27.3.1 passed these checks locally and on the Cloudflare preview.

- Resize the homepage across 14 widths from 320 to 1920 pixels. Confirm the artwork decodes, the headline stays on two lines, Sample minutes opens the five styles and the iPad answer opens with all three device images. Inspect the phone, tablet and desktop layouts. On narrow screens the headline and recording explanation precede the picture, with the drafting explanation and links below.
- Check the homepage, guide, support, privacy and share pages at 19 widths from 320 to 1440 pixels for horizontal overflow and Home navigation. Confirm 25 guide topics and a result for “sterio”.
- Open all eight gallery items at 390 × 844, 844 × 390 and 1280 × 840. Check image sizes, keyboard navigation, focus return, wrapping and direct access without scripts. Verify Smart Fill review, document enlargement, demo dialog, reduced motion, wave pause and resume.
- On the preview, verify the 1254-pixel file loads at 390 × 844 with 3× density and 1440 × 900 at 2×, and the 720-pixel file at 390 × 844 at 2×. Opening the iPad answer introduced no horizontal overflow.
- Safari and physical devices were not tested. The illustration does not represent a test of AI output or a new feature.

## Independent Codex review

**SAFE TO MERGE** for `3ef4f42`. The read-only reviewer checked claims and presentation, Chrome at 12 widths from 320 to 1440 with reduced motion and double-resolution rendering, gallery links, sample minutes, demo and Escape. No blockers found. This evidence note makes no change to deployed files.

Recommended model was gpt-6.3-astra with xhigh reasoning. Execution used the current Codex session. The actual model and reasoning settings were not independently verified.
