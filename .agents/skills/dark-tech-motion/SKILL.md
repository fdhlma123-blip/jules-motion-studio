# DARK TECH CINEMATIC — Motion Design Skill

## Purpose
Create original Arabic technology explainers with the visual language of premium dark-tech product films. This is a style system, not a fixed scene template.

## Art direction
- Palette: navy #061629 / #0B2943, blue glass #123B59, cyan #27A9E8, gold #FFB51B, white #F4F7FC.
- Layered dark gradients, low-density particles, ambient cyan/gold glows, thin technical lines.
- Glassmorphism cards, browser/device panels, floating 2.5D objects, animated diagrams and UI states.
- Keep backgrounds quiet and focal information legible.

## Typography
- Arabic RTL throughout.
- Main headlines bold white; key phrase in gold; supporting labels cyan.
- Captions short, bottom safe-zone, smaller than headlines, without tashkeel.
- Never mirror Arabic glyphs; use direction: rtl and unicode-bidi: plaintext where needed.

## Motion grammar
- spring entrances with calibrated damping/stiffness.
- eased interpolation for camera drift, opacity, scale and position.
- staggered entrances, SVG path drawing, subtle floating, pulse, progress fill, card expansion and button press.
- transitions: light wipe, push-in, match cut, shape morph and glow bridge.
- Motion must explain an idea; no decorative animation without purpose.

## Scene design
For each narration beat, define:
1. the spoken idea,
2. its visual metaphor,
3. the focal object,
4. the entrance/interaction,
5. the exit or match-cut connection.
Vary composition and visual metaphor from scene to scene.

## QA
Check RTL, caption safe zones, contrast, no clipped text, no unintended overlaps, consistent palette, timing against voice, and full video playback. Do not claim a render passed until the GitHub Actions run and artifact are confirmed.
