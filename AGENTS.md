# Creative Direction & Production Rules

## Current production
Produce a 50-second Arabic vertical explainer: **كيف تحمي كلمة مرورك؟** using the DARK TECH CINEMATIC visual preset.

## Visual system
- Deep navy backgrounds (#061629, #0B2943), blue UI surfaces (#123B59), cyan (#27A9E8), gold (#FFB51B), off-white (#F4F7FC).
- Glass panels, restrained glow, subtle particles, layered depth and 2.5D diagrams.
- Arabic typography, RTL layout, clean line breaks, no diacritics in captions.
- Scene-specific visual metaphors; never repeat one static card layout for every scene.

## Motion
- Use Remotion frame-driven animation, spring and eased interpolation.
- Stagger entrances, animate SVG paths, use camera drift, parallax, pulse and purposeful transitions.
- Tie visual events to narration beats and captions.
- Avoid linear-only motion, slideshow scenes, generic icon decoration and excessive glow.

## Engineering
- Remotion 4, React 18, TypeScript strict.
- Run `npm run typecheck` before rendering.
- Render only in GitHub Actions; do not require a powerful local machine.
- Keep generated voice and MP4 out of Git history.
- Verify the Actions run and artifact before claiming the MP4 is ready.
