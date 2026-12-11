---
name: Chaos Confections
description: A little chaos…a lot of YUM! Custom cakes and bakes in Austin, TX, drawn as a Sunday comic strip.
colors:
  printers-ink: "#0a1c30"
  newsprint-sky: "#dff3fb"
  panel-white: "#ffffff"
  caption-yellow: "#ffd23f"
  pow-red: "#e8401c"
  ben-day-cyan: "#3fb6e8"
  hero-blue: "#1f5fa8"
typography:
  display:
    fontFamily: "Luckiest Guy, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Luckiest Guy, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.025em"
  title:
    fontFamily: "Luckiest Guy, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.02em"
  body:
    fontFamily: "Comic Neue, ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.375
  body-long:
    fontFamily: "Comic Neue, ui-sans-serif, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Luckiest Guy, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.03em"
rounded:
  none: "0px"
  balloon: "999px / 70%"
  full: "9999px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  grid-gap: "24px"
  panel-pad: "20px"
  panel-pad-lg: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "{colors.pow-red}"
    textColor: "{colors.panel-white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.5rem"
  button-secondary:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.printers-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.5rem"
  button-on-blue:
    backgroundColor: "{colors.caption-yellow}"
    textColor: "{colors.printers-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.5rem"
  caption:
    backgroundColor: "{colors.caption-yellow}"
    textColor: "{colors.printers-ink}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.75rem"
  panel:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.printers-ink}"
    rounded: "{rounded.none}"
  balloon:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.printers-ink}"
    rounded: "{rounded.balloon}"
    padding: "1.25rem 2rem"
  input:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.printers-ink}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
  nav-bar:
    backgroundColor: "{colors.caption-yellow}"
    textColor: "{colors.printers-ink}"
  nav-link-hover:
    backgroundColor: "{colors.pow-red}"
    textColor: "{colors.panel-white}"
    padding: "0.25rem 0.625rem"
  social-badge:
    textColor: "{colors.printers-ink}"
    rounded: "{rounded.full}"
    size: "48px"
  footer:
    backgroundColor: "{colors.hero-blue}"
    textColor: "{colors.panel-white}"
---

# Design System: Chaos Confections

## Overview

**Creative North Star: "The Sunday Funnies Bakery"**

The site is drawn like a newspaper comic strip from a neighborhood bakery. Every surface is a panel with a heavy ink border and a hard offset shadow, printed on a sky-blue page with a fine Ben-Day dot screen. Narrator caption boxes set the scene ("Meanwhile, in Austin, Texas…", "Minerva, Ohio…"), speech balloons carry Tony's own voice, and page titles shout in outlined sound-effect lettering. The mood is warm, neighborly and funny, the paper you read at the kitchen table, not a superhero blockbuster.

The comic is the frame, not the subject. The cake photos are the real art, and the comic devices exist to present them: round "portrait" crops sit inside dotted color panels, the way a strip spotlights its star. The chaos lives in the frame (tilted titles, bursts of primary color, lightning-bolt markers) so the work inside it can read as precise and serious.

The palette is a four-color print run: navy ink, three loud primaries (yellow, red, cyan) and one royal blue, on newsprint sky and panel white. Everything is flat ink. Depth comes from offset shadows and dot screens, never from light.

**Key Characteristics:**
- Heavy ink borders on everything (3–4px Printer's Ink)
- Hard, solid offset shadows that buttons "sink into" when pressed
- Ben-Day halftone dots on the page and on colored panels
- Comic devices with fixed jobs: caption = narrator/label, balloon = Tony speaking, SFX = page title
- Square panels; round shapes only for photos, badges and balloons
- Two type voices: Luckiest Guy shouts, Comic Neue talks

## Colors

A four-color comic print run: one ink, three punchy primaries and a deep blue, printed on sky-tinted newsprint.

### Primary
- **POW! Red** (#e8401c): The action color. Primary buttons ("See the gallery", "Order a cake", "Send It"), nav-link hover fill, the Contact page SFX title, and the "Baked from scratch" accent panel.
- **Caption Yellow** (#ffd23f): The narrator's voice. The default caption-box fill, the sticky nav bar, the home hero panel, the footer headings, and the button on blue panels.

### Secondary
- **Ben-Day Cyan** (#3fb6e8): A cool counterweight to the red and yellow. Feature panels, the "Send a message" caption, social badges, gallery arrow buttons, and the About SFX title.
- **Hero Blue** (#1f5fa8): The closing note. The footer, the home call-to-action band, and the gallery panel rotation. Its tint also makes the page's dot screen.

### Neutral
- **Printer's Ink** (#0a1c30): All text, every border, every shadow. It is navy-black, never pure black.
- **Newsprint Sky** (#dff3fb): The page under the panels, always with the dot screen on top (Hero Blue at 18% alpha, 1.5px dots on a 14px grid).
- **Panel White** (#ffffff): Panel interiors, the balloon fill, inputs, secondary buttons, and text on red or blue.

### Named Rules
**The One Ink Rule.** Text, borders and shadows all use Printer's Ink. No grays, and no second outline color.

**The Panel Rotation Rule.** When panels repeat (gallery tiles), their fills cycle Caption Yellow → Ben-Day Cyan → POW! Red → Hero Blue in that order, so neighbors never match.

## Typography

**Display Font:** Luckiest Guy (fallback: sans-serif). A chunky, hand-inked comic-lettering face used for titles, headings, captions, nav and buttons. It is the shouting voice.

**Body Font:** Comic Neue (fallback: ui-sans-serif, sans-serif). A cleaned-up comic hand that stays readable at length. Bold (700) is the site's default weight; regular (400) is for long reading passages.

### Hierarchy
- **Display** (Luckiest Guy 400, 3rem on mobile / 4.5rem from 640px, line-height 1, 0.02em tracking): Page titles only. Always set as `.sfx` (3px ink stroke plus a 5px hard ink shadow), tilted −1°, filled in a primary color (Yellow for Gallery, Cyan for About, Red for Contact).
- **Headline** (Luckiest Guy 400, 1.875rem on mobile / 2.25rem from 640px): Section headings ("What we bake", "Cakes", "Local partnerships"), often led by a lightning-bolt Squiggle.
- **Title** (Luckiest Guy 400, 1.25rem): Card names in caption boxes, footer and panel headings, form labels.
- **Body** (Comic Neue 700, 1.125rem, line-height 1.375): Default text, feature descriptions, CTA copy.
- **Body Long** (Comic Neue 400, 1.125rem, line-height 1.625, max ~65ch): Tony's bio, contact details, and any multi-paragraph reading.
- **Label** (Luckiest Guy 400, 1.15rem, 0.03em tracking): Button text. Captions use 0.875–1rem in the same face, in uppercase unless a card name overrides it.

### Named Rules
**The Two Voices Rule.** Luckiest Guy shouts and Comic Neue talks. Never set paragraphs in Luckiest Guy, and never use Comic Neue for a page title.

## Layout

- **Containers:** Home and Gallery use 72rem (max-w-6xl); About uses 48rem (max-w-3xl) for reading; Contact uses 56rem (max-w-4xl). Side gutters are 16px, rising to 24px from 640px.
- **Rhythm:** Major sections sit 64px apart, sub-blocks 40–56px, and grid gaps are 16–24px. Inner panel padding runs 20px for compact panels and 32–40px for content panels.
- **Grids:** The home "What we bake" grid is 1 column, then 2 from 640px, then a 6-column track from 1024px with alternating 4/2 and 2/4 spans for a strip-like rhythm. The gallery is 2, 3, then 4 columns (gaps 16px, then 24px). The About photos are 2, then 4 columns.
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px.
- **Chrome:** A sticky yellow nav bar with a 4px ink bottom rule, and a Hero Blue footer over a thin ink copyright strip.

## Elevation & Depth

The system is flat print. There is no ambient light, blur or soft shadow on content. Depth is a hard, solid Printer's Ink offset to the lower right, like a misregistered print plate.

**Shadow Vocabulary**
- `6px 6px 0 var(--ink)`: Panels (sections, cards, gallery tiles, lightbox frame).
- `4px 4px 0 var(--ink)`: Buttons at rest, and focused inputs.
- `5px 5px 0 var(--ink)`: Button hover, lifted 1px up and left.
- `0 0 0 var(--ink)`: Button active. It moves 4px down and right into its own shadow.
- `3px 3px 0 var(--ink)`: Small round lightbox controls.
- `5px 5px 0 var(--ink)` (text-shadow): SFX titles.

The lightbox overlay is the one exception to flatness: Printer's Ink at 70% with a small backdrop blur, used only to push the page back behind an open photo.

### Named Rules
**The Misregistration Rule.** Every shadow is solid Printer's Ink, offset down and to the right, with zero blur. Pressing a button removes the offset so the button lands in its shadow.

## Shapes

- **Panels, buttons, captions, inputs, nav links:** square corners (0px) with 3–4px ink borders (4px for panels, 3px for buttons, captions and inputs, 2px for small photo-caption tags).
- **Round shapes, and only these:** photo thumbnails (full circles inside their panels), the circular logo, social badges and lightbox controls (9999px), and the speech balloon (999px / 70% ellipse with a skewed tail at the lower left, 18% in from the edge).
- **Patterns:** `.halftone` (Printer's Ink 22% dots, 2px on a 12px grid) over colored panels; `.halftone-burst` (POW! Red 45% dots, 3px on a 14px grid) on the home hero only.
- **Lightning bolt:** the Squiggle icon (an ink-stroked bolt filled with a primary color) is the section-heading marker and echoes the bolts in the logo.
- **Unused:** a `.burst` starburst clip-path is defined in `globals.css` for "the one big action moment" but no page uses it yet.

## Components

### Buttons (`.btn`)
*Chunky and pressable, like a panel you can push.*
- Square, with a 3px ink border, padding 0.7rem × 1.5rem, Label type, and a 4px offset ink shadow.
- **Variants:** Primary is POW! Red with white text. Secondary is Panel White with ink text. On blue panels, use Caption Yellow with ink text.
- **Hover:** lifts 1px up and left, and the shadow grows to 5px. **Active:** moves 4px into its shadow, which drops to 0. Transitions run 80ms ease and are switched off under `prefers-reduced-motion`.
- **Focus:** the global focus ring, a 3px dashed POW! Red outline offset by 3px.

### Caption box (`.caption`)
*The narrator's voice.*
- An inline block, Caption Yellow by default, with a 3px ink border, padding 0.35rem × 0.75rem, uppercase, and 0.02em tracking.
- Used for scene-setting lines, card names (pulled −4px up and left onto the panel's corner, with `normal-case` for product names), panel headers ("Contact details"; the Cyan variant is "Send a message"), and the lightbox counter.

### Panel (`.panel`)
*A single frame of the strip.*
- A 4px ink border, a 6px hard shadow, and a Panel White fill by default. Tailwind fills recolor it to Yellow, Cyan, Red or Blue, usually with `.halftone` dots on colored fills.
- Holds feature cards, CTAs, the bio, the contact block, gallery tiles and the lightbox.

### Speech balloon (`.balloon`)
*Tony talking directly to you.*
- A white ellipse with a 3px ink border, padding 1.25rem × 2rem, and a skewed tail at the lower left. Use it only for first-person lines in Tony's voice (the About intro, the Contact intro).

### SFX title (`.sfx`)
*The page shouting its own name.*
- Display type with a 3px ink text-stroke, a 5px hard ink text-shadow and a −1° tilt, filled in a primary color. One per page, as the h1.

### Gallery tile and lightbox
*A spotlight frame for each cake.*
- **Tile:** a halftone panel (with the Panel Rotation fill) holding a circular photo button (4px ink border, white backing, square aspect). The photo scales to 105% on hover over 300ms, and an optional small white caption tag sits below.
- **Lightbox:** a modal dialog over a 70% ink scrim. The photo is shown whole (object-contain) in a bordered white well inside a rotating-color panel. It has round Cyan prev/next buttons and a round Yellow close button that overlaps the top-right corner, plus a caption counter ("3 / 32"). It supports arrow keys, Esc, swipe, and returns focus to the tile that opened it.

### Inputs
*Plain paper forms with an ink outline.*
- Square, with a 3px ink border, a Panel White fill, and padding 0.5rem × 0.75rem in Comic Neue 400. Labels sit above in Title type.
- **Focus:** the fill tints to Caption Yellow at 30% and a 4px hard ink shadow appears; there is no outline ring. Native `required` validation only; there is no custom error state yet.

### Navigation
*The masthead of the strip.*
- A sticky Caption Yellow bar with a 4px ink bottom border. It holds the round logo (48px, 3px ink border) and a "Chaos Confections" wordmark in display type (1.5rem, then 1.875rem from 640px).
- Links are in display type (1rem, then 1.125rem) with padding 0.25rem × 0.625rem and a transparent 3px border. **Hover:** the border turns ink, the fill turns POW! Red and the text turns white. There is no active-page state yet.

### Social badges
*Round stickers.*
- 48px circles built as `.btn` (so they share the press behavior), with ink icons in fixed colors: Facebook Cyan, TikTok Yellow, Instagram Red, Etsy White. Each has an aria-label naming the platform.

## Do's and Don'ts

### Do:
- **Do** frame content in `.panel`: a 4px Printer's Ink border plus a `6px 6px 0` ink shadow.
- **Do** cycle repeated panel fills Caption Yellow → Ben-Day Cyan → POW! Red → Hero Blue, and add `.halftone` dots on colored fills.
- **Do** give each page exactly one `.sfx` h1, tilted −1° and filled in a primary color.
- **Do** keep each comic device to its job: captions narrate or label, balloons are Tony speaking first-person, and the Squiggle bolt marks section headings.
- **Do** set long reading text in Comic Neue 400 at 1.125rem / 1.625, and keep 700 for short copy.
- **Do** keep photos round inside square panels, and show the whole photo uncropped (object-contain) in the lightbox.
- **Do** use POW! Red for the main action on a surface, and Caption Yellow buttons on Hero Blue panels.

### Don't:
- **Don't** use blurred, soft or colored shadows on content. Shadows are solid Printer's Ink with zero blur; the lightbox scrim is the only blur.
- **Don't** round panels, buttons, captions or inputs. Corners stay 0px; rounding is only for photos, badges, the logo and balloons.
- **Don't** introduce grays or pure black. All neutrals are Printer's Ink, Newsprint Sky or Panel White.
- **Don't** set paragraphs in Luckiest Guy, or headings in Comic Neue.
- **Don't** set small body text in Panel White on POW! Red (#ffffff on #e8401c is about 4:1, below AA for small text). Keep white-on-red to button labels and large headings, or use Hero Blue (about 6.4:1) behind white body copy.
- **Don't** let the comic devices crowd the cake photos. The frame is loud so the work can be the star.
