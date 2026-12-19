# Design System — Nguyen Anh Duy Portfolio

## Visual Direction
- **Reference Inspiration**: Editorial dark-cinema portfolio (`@renandooke`), tailored around the owner's studio portrait (black blazer, warm amber key light, deep burgundy backdrop).
- **Canvas & Surface Tokens**:
  - Obsidian primary ground: `#070709`
  - Secondary card surface: `#101014`
  - Elevated surface: `#15151b`
  - Crimson accent: `#D92626` (bright hover `#E63939`, deep studio shadow `#6E0C12`)
  - Watermark red: `rgba(178, 22, 28, 0.56)`
  - Text primary: `#F4F4F6`, Text secondary: `#A1A1AA`, Text muted: `#71717A`
- **Portrait Background Integration**:
  - Subject isolated with macOS Vision person segmentation (`assets/portrait-cutout.png`), layered above the giant `PORTFOLIO` watermark (`z-index: 1`) and studio crimson + warm rim radial spotlights, with a smooth bottom obsidian melt (`#070709`) over the lower torso.
- **Typography**:
  - Display: `Anton` (condensed uppercase, tight leading `0.92–0.95`)
  - Script accent: `Caveat` (hero greeting & quote signature)
  - Body / UI: `Manrope` (tabular numerals on metrics and rankings)
- **Interactive Moments**:
  - Selected Work category filter (`All`, `Ventures`, `Web & Design`, `Content & Video`)
  - Draggable / keyboard-accessible Before & After UI comparison slider (`FROM CONCEPT. TO CONVERSION.`)
  - Expandable career timeline accordion (`03 / THE JOURNEY`)
  - Campaign Reels modal linking to verified Facebook Reel & TikTok videos
