# Voice recorder homepage and remote recording

[Website PR 7](https://github.com/michaelschlunegger-creator/instarecord-site/pull/7) · [Reviewed preview](https://beaa2af4.instarecord-site.pages.dev/) · 22 December 2026

The owner approved merging and publishing the wider voice recorder message after checks and independent review. The reviewed website revision is `55f36efc071d0ddb2694ca176f0a176a4fa8522d` on `4ea5cf4879313da77ad2561a507c133349e2c2bc`. The PR records final delivery. Only website content and its sharing previews changed.

## Customer experience

The homepage introduces audio recording, transcription, editing and sharing for personal notes, interviews, lectures and meetings. Apple Watch remote control has a prominent link and a section at `/#remote`. The iPhone must be ready for a remote start. The page explains opening InstaRecord on an unlocked iPhone, microphone permission, selecting Record on iPhone on the paired Watch and checking that the iPhone timer starts. Record on Watch uses the Watch microphone. Every iPhone workflow remains independent of the optional Watch (C07).

The Watch guide and existing Watch app session controls are the basis for these instructions. The 20 document templates include site inspection reports, letters and meeting minutes. The approved artwork, demo and five example styles remain. The homepage presents minutes as one use for a transcript. The website link preview and QR card use existing simulator screens. The Support, Privacy and How-To changes describe the new shared image in link metadata only.

## Verification

Chrome 159.0.8154.113 on macOS 27.3.1. The focused checks passed locally and on the reviewed preview.

- Check the layout, reachability of the Watch shortcut, heading and metadata at 32 widths between 320 and 1920 pixels. Follow the shortcut and open the Watch guide at 390 and 1280 pixels. Confirm the correct lesson expands. Open the editor gallery, Smart Fill and the Professional template.
- Check all five pages and Home links at 19 widths. Exercise eight gallery items, zoom, keyboard navigation, focus return, reduced motion and pause/resume. Verify the two-line heading and artwork at 14 widths, the iPad answer, high-density image selection and the video dialog.
- Verify the Share action with a simulated browser share handler. No message was sent. Decode the 1080 × 1350 card with Apple Vision and confirm the QR code targets https://instarecord-site.pages.dev/. Check the 1200 × 630 link preview. All nine revised public files matched the reviewed preview byte for byte.
- Safari and physical devices were not tested. Website checks do not establish physical Watch behavior. No app or App Store changes were made.

## Independent Codex review

**SAFE WITH NON-BLOCKING NOTES** for `a9b2454`. The reviewer verified product claims, keyboard navigation, templates, remote instructions and previews. A small header alignment issue at intermediate widths was corrected. **SAFE TO MERGE** for `55f36ef` after 19 further width checks including both sides of the breakpoint. The evidence commit leaves the deployment directory unchanged.

Recommended model was gpt-6.3-astra with xhigh reasoning. The actual model and reasoning settings were not independently verified.
