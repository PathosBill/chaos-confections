---
name: Chaos Confections
description: A little chaos…a lot of YUM! Individually wrapped treats from Crestview, Austin, made with local ingredients and world-class cake craft, presented like an Austin screenprinted show poster.
colors:
  press-ink: "#1f1a2e"
  poster-stock: "#f4ecd8"
  stock-shadow: "#e6dabd"
  sunset-orange: "#ef5f2f"
  lone-star-gold: "#f4b63a"
  bluebonnet: "#3b57a3"
  agave: "#2e8a7e"
  overprint-plum: "#6b3550"
typography:
  display:
    fontFamily: "Alfa Slab One, serif"
    fontSize: "5rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "0.01em"
  billing:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.04em"
  title:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0.05em"
  body:
    fontFamily: "Work Sans, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  body-long:
    fontFamily: "Work Sans, ui-sans-serif, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  fine-print:
    fontFamily: "Work Sans, ui-sans-serif, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.08em"
  label:
    fontFamily: "Anton, Impact, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  tag: "2px"
  chop: "9999px"
spacing:
  gutter: "16px"
  gutter-sm: "28px"
  grid-gap: "24px"
  poster-pad: "24px"
  poster-pad-lg: "48px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.sunset-orange}"
    textColor: "{colors.press-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.6rem"
  button-secondary:
    backgroundColor: "{colors.poster-stock}"
    textColor: "{colors.press-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.6rem"
  button-on-dark:
    backgroundColor: "{colors.lone-star-gold}"
    textColor: "{colors.press-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.6rem"
  poster:
    backgroundColor: "{colors.poster-stock}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.none}"
  ink-band:
    backgroundColor: "{colors.bluebonnet}"
    textColor: "{colors.poster-stock}"
    rounded: "{rounded.none}"
  edition-tag:
    backgroundColor: "{colors.press-ink}"
    textColor: "{colors.poster-stock}"
    typography: "{typography.fine-print}"
    rounded: "{rounded.tag}"
    padding: "0.25rem 0.6rem"
  printer-chop:
    textColor: "{colors.press-ink}"
    rounded: "{rounded.chop}"
    size: "56px"
  stockist-row:
    backgroundColor: "{colors.poster-stock}"
    textColor: "{colors.press-ink}"
    typography: "{typography.title}"
  input:
    backgroundColor: "{colors.poster-stock}"
    textColor: "{colors.press-ink}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.8rem"
  nav-bar:
    backgroundColor: "{colors.press-ink}"
    textColor: "{colors.poster-stock}"
  footer:
    backgroundColor: "{colors.press-ink}"
    textColor: "{colors.poster-stock}"
---

# Design System: Chaos Confections

## Overview

**Creative North Star: "Tonight Only, Every Day: The Austin Show Poster Bakery"**

Austin is a screenprinting town. Its gig posters, pulled by hand in small runs at shops like Bearded Lady, collected through Mondo's gallery shows, and sold flat on tables at the Flatstock convention during SXSW, are how the city announces what's worth showing up for. Chaos Confections borrows that language to announce its treats. Every page reads like a poster stapled to a telephone pole on South Congress: a big headliner, a few spot inks laid flat on cream stock, and the fine print telling you exactly where and when.

This is an homage to the *craft and conventions* of the Austin screenprint scene, not to any specific poster or artist. Never trace, copy or closely imitate an existing artwork. Original illustration, original lettering, our own photos.

The headliner is always the treat (a wrapped cookie, a slice of cake bread) or Tony's craft. The supporting acts are the local partners whose ingredients go into it. The "tour dates" are the shops where you can buy it. The chaos lives in the printing: bold color, a touch of misregistration, ink overlaps. The baking it advertises is precise.

**Key Characteristics:**
- A limited spot-ink palette, three or four colors per surface, printed flat on warm cream "poster stock"
- Overprint: where two inks overlap they make a third, darker color (multiply), never a gradient
- Deliberate, slight misregistration (a 2–4px color offset) on display lettering and illustrations
- Show-bill hierarchy: one huge headliner, a billing line, then fine print with the "where and when"
- Screenprint texture: subtle paper grain and an occasional halftone, never glossy, never blurred
- Edition details as trust signals: batch names, "printed" dates, a round printer's chop mark

## Colors

A hand-pulled spot-ink run. Each surface uses **at most three inks plus the paper**, the way a real poster is limited by its screens.

### Paper
- **Poster Stock** (#f4ecd8): Warm cream, the default page and poster background. It stands in for heavyweight uncoated cover stock. A faint paper-grain texture (about 4% opacity) may sit on top.
- **Stock Shadow** (#e6dabd): A slightly darker cream for alternating rows, input wells and the poster's deckle edge. Never used for text.

### Inks
- **Press Ink** (#1f1a2e): The key plate. Text, rules, outlines and the nav and footer. It is a deep plum-black, never pure black.
- **Sunset Orange** (#ef5f2f): The headline ink and the main action. Primary buttons ("Find a shop near you"), headliner lettering, sun and burst shapes. The hot Texas evening.
- **Lone Star Gold** (#f4b63a): The warm second ink. Stars, highlights, buttons on dark surfaces, the "Now in stock" tag.
- **Bluebonnet** (#3b57a3): The cool counterweight. Ink bands, the "Where to find us" section, sky shapes.
- **Agave** (#2e8a7e): The local-ingredients ink, used for partner and ingredient callouts ("Made with eggs from…") and leafy, growing shapes.

### Overprint
- **Overprint Plum** (#6b3550): What you get where Sunset Orange prints over Bluebonnet. Use it only where two inks actually overlap in an illustration or misregistered title, or as a multiply blend. Never as a standalone fill.

### Named Rules
**The Three Screens Rule.** Any single poster, card or section uses Press Ink plus at most two other inks. Pick them per section; don't use all five at once.

**The Flat Ink Rule.** No gradients, glows or soft shadows. Color is flat and opaque, or it overprints with `mix-blend-mode: multiply`.

**The Contrast Rule.** Body text is Press Ink on Poster Stock, or Poster Stock on Press Ink or Bluebonnet. Text on Sunset Orange or Lone Star Gold is always Press Ink. Never put cream or white body text on orange or gold. Agave and Sunset Orange as text colors on Poster Stock are for large type only (Title size and up); small text stays Press Ink.

## Typography

**Display Font:** Alfa Slab One (fallback: serif). A heavy slab serif with the weight of carved wood type, the letterpress and wood-type tradition behind so many show bills. It is the headliner.

**Billing Font:** Anton (fallback: Impact, sans-serif). A tall, condensed gothic for billing lines, section titles, labels and the stockist list. It packs a lot of information into a little width, like a show poster's lineup.

**Body Font:** Work Sans (fallback: ui-sans-serif, sans-serif). Clean and readable for Tony's story, ingredient details and contact information. Medium (500) for short copy, regular (400) for long reading.

### Hierarchy
- **Display** (Alfa Slab One, 3.25rem on mobile / 5rem from 768px, line-height 0.95): The headliner. One per page, as the h1. It may be set slightly tilted (up to −2°), stacked over two or three lines, and printed with a misregistered second ink 3px down and right.
- **Billing** (Anton, 1.75rem on mobile / 2.5rem from 768px, uppercase, 0.04em tracking): Section headings ("Tonight's lineup", "Where to find us", "Made with"), and the "with special guests" line naming local partners.
- **Title** (Anton, 1.375rem, uppercase): Product names, shop names in the stockist list, card headings, form labels.
- **Body** (Work Sans 500, 1.0625rem, line-height 1.5): Short descriptions and CTA copy.
- **Body Long** (Work Sans 400, 1.0625rem, line-height 1.65, max ~65ch): Tony's bio and any multi-paragraph reading.
- **Fine Print** (Work Sans 600, 0.8125rem, uppercase, 0.08em tracking): The bottom of the poster: neighborhood, batch name, "printed" date, edition tags. Always at least 13px, and never in a light ink.
- **Label** (Anton, 1.0625rem, uppercase, 0.08em tracking): Button text.

### Named Rules
**The Show Bill Rule.** Every major surface reads top to bottom as headliner → billing → details → fine print. If two things compete to be the headliner, one of them is billing.

**No Fake Wood.** The wood-type feel comes from the typeface and the ink, not from photographic wood textures or distressed filters on body text.

## Layout

- **The poster frame:** Key surfaces (home hero, product features, the stockist section) are composed as posters: a portrait-leaning frame (roughly 2:3 or 3:4 on mobile, free-form on desktop) with a cream margin around the "printed" area, like the border on a hand-pulled print.
- **Containers:** Home uses 76rem; About uses 46rem for reading; Where to Find Us and Contact use 60rem. Side gutters are 16px, rising to 28px from 640px.
- **Rhythm:** Major sections sit 80px apart. Inside a poster, padding runs 24px compact, 48px for full posters.
- **Grids:** Product "lineup" cards run 1, 2, then 3 columns. The gallery is 2, 3, then 4 columns. The stockist list is a single-column table on mobile and two columns (name and neighborhood) from 768px.
- **Asymmetry is welcome.** Posters break the grid: a giant illustration can bleed off one edge, a tilted headliner can overlap a band of ink. Keep text blocks themselves on the grid so they stay readable.
- **Breakpoints:** Tailwind defaults: sm 640px, md 768px, lg 1024px.
- **Chrome:** A Press Ink nav bar with cream text, and a Press Ink footer carrying the printer's chop, socials and the "printed in Crestview, Austin, TX" line.

## Elevation & Depth

Screenprints are flat. There is no light source and no drop shadow on content.

- Depth comes from **layering inks**: an orange shape printed over a blue band, with the overlap in Overprint Plum.
- **Misregistration** is the signature "depth" effect: a duplicate of a display word or illustration in a second ink, offset 2–4px down and right, behind the key plate. Use it on headliners and spot illustrations only, never on body text, buttons or photos.
- Buttons get a **solid Press Ink offset** of 3px down and right, which they press into on click, like pulling a squeegee. Zero blur.
- Photos sit flat inside a cream border (the poster margin), with no shadow.

### Named Rules
**The Squeegee Rule.** The only shadow in the system is a solid, zero-blur Press Ink offset on buttons and inputs, and it disappears when pressed.

## Shapes

- **Corners:** square (0px) for posters, buttons, bands, inputs and photos. Edition tags may round to 2px.
- **Round, and only these:** the printer's chop mark, social badges and the logo badge.
- **Spot illustrations:** flat, original, hand-drawn shapes in one or two inks: the Texas sun, stars, bluebonnets, a whisk-as-lightning-bolt, a wrapped treat with a twist-tie. Keep them bold and simple enough to "cut as a screen."
- **Halftone:** a coarse dot halftone (Press Ink or Bluebonnet at about 30%, 3px dots on a 10px grid) may fill large shapes or fade an illustration. Use it on at most one shape per poster.
- **Paper grain:** a subtle noise texture over Poster Stock, at 4% or less, and always switched off for users who prefer reduced data or motion.
- **The deckle edge:** a gently uneven torn or trimmed edge may finish the bottom of a hero poster. Use it once per page at most.

## Components

### Buttons (`.btn`)
*Inked and pressable.*
- Square, with a 2px Press Ink border, padding 0.8rem × 1.6rem, Label type, and a 3px solid ink offset.
- **Variants:** Primary is Sunset Orange with Press Ink text. Secondary is Poster Stock with Press Ink text. On Press Ink or Bluebonnet surfaces, use Lone Star Gold with Press Ink text.
- **Hover:** the offset grows to 4px. **Active:** the button moves 3px into its offset, which drops to 0. Transitions run 80ms and are switched off under `prefers-reduced-motion`.
- **Focus:** a 3px solid Lone Star Gold outline with a 2px Press Ink inner ring, offset 3px, visible on every background.

### Headliner (`.headliner`)
*The poster shouting what's on tonight.*
- Display type, one per page, as the h1. Printed in Sunset Orange or Press Ink with an optional misregistered second ink. May be stacked and tilted up to −2°.

### Poster (`.poster`)
*One hand-pulled print.*
- A Poster Stock frame with a cream margin, holding a composed layout: headliner or title, an illustration or photo, a billing line and fine print. Ink bands (Bluebonnet, Agave or Press Ink) can run across it.
- Used for the home hero, product features, the "Made with" partners section and calls to action.

### Lineup card
*Each treat on the bill.*
- A small poster for one wrapped treat: product photo (once real photos exist; until then, an original spot illustration), the treat's name in Title type, a one-line description, and an edition tag such as "Small batch" or "Seasonal."
- The card links to where that treat is sold, not to a checkout.
- **Concept images:** any AI-generated or mock-up image (such as the wrapped cookie concept) must show a visible "Concept" edition tag on the image's top-left corner, in Press Ink with cream Fine Print text, and say "concept image" in its alt text.

### "With special guests" (local partners)
*Giving the ingredients top billing.*
- A billing line under a treat or in its own section, naming each confirmed local partner and what they supply ("with eggs from…", "featuring pecans from…"). Set in Agave ink. Partner logos may appear only with permission, in a single ink.
- Show nothing here until partners are confirmed. Never invent partner names.

### Stockist list ("Where to find us")
*The tour dates.*
- A show-bill list of shops that carry the treats: shop name in Title type, neighborhood and street in Fine Print, and an optional "Now in stock" Lone Star Gold tag. Rows alternate Poster Stock and Stock Shadow, separated by 2px Press Ink rules.
- Each shop name links to that shop's own map or website. If no shops are confirmed yet, the section says "Coming soon to a shop near you" and offers the retailer contact line instead.

### Edition tag and printer's chop
*The fine print that builds trust.*
- **Edition tag:** a small Press Ink tag with cream Fine Print text ("Batch 04 · Fall 2026", "Small batch"). Only state what is true.
- **Printer's chop:** a round 56px mark in the footer and on hero posters, like a print studio's embossed stamp, built from the Chaos Confections logo and "Crestview · Austin, TX." It is our own mark, never a printer's.

### Gallery and lightbox
*The custom-cake portfolio.*
- Gallery tiles are square photos with a cream poster margin and a Title caption below. The lightbox shows the whole photo on a Press Ink scrim at 85%, with square Lone Star Gold controls, a caption counter ("3 / 32"), arrow keys, Esc, swipe, and focus return. Tony's showpiece cakes are the credentials behind the treats.

### Inputs
*Fill-in-the-blanks on the poster.*
- Square, with a 2px Press Ink border, a Poster Stock fill and Work Sans 400. Labels sit above in Title type.
- **Focus:** the fill shifts to Stock Shadow and the gold focus ring appears. Native `required` validation for now.

### Navigation
*The marquee.*
- A sticky Press Ink bar with the round logo (44px) and the "Chaos Confections" wordmark in Display type, in cream.
- Links in Label type, cream. **Hover:** the text turns Lone Star Gold with a 3px Sunset Orange underline. **Current page:** a solid Lone Star Gold underline.
- Lead links: Our Treats, Where to Find Us, Made With, About Tony, Custom Cakes, Contact.

### Social badges
*Stickers on the poster table.*
- 44px circles in a single ink with cream icons, sharing the button press behavior. Each has an aria-label naming the platform.

## Do's and Don'ts

### Do:
- **Do** lead every page with a single headliner, and follow the show-bill order: headliner, billing, details, fine print.
- **Do** keep each surface to Press Ink plus at most two other inks on Poster Stock.
- **Do** use overprint (multiply) where inks overlap, and a small misregistration on headliners and spot illustrations.
- **Do** make "Where to find us" one tap away from every page, with Sunset Orange as the main action.
- **Do** give local partners real billing with "with special guests" lines, once they are confirmed.
- **Do** draw original illustrations in a bold, screen-cuttable style: flat shapes, few inks, Austin and Texas motifs.
- **Do** keep Tony's credentials visible as proof of craft ("from the cake artist behind Cakes by Tony, NYC").

### Don't:
- **Don't** copy, trace or closely imitate any existing poster, artist or print studio's work or marks. This is inspired by a scene, not by a specific piece.
- **Don't** use gradients, glows, blurred or soft shadows. Ink is flat.
- **Don't** use more than three inks on one surface, or Overprint Plum as a standalone color.
- **Don't** apply misregistration, grain or halftone to body text, buttons, forms or photos. Readability comes first.
- **Don't** set cream text on Sunset Orange or Lone Star Gold, or set Fine Print smaller than 13px.
- **Don't** list shops, partners, batch numbers or "sold out" states that aren't real.
- **Don't** show an AI-generated or mock-up image without its "Concept" tag.
- **Don't** let poster effects overwhelm the product. The treat is the headliner; the printing is the stage.
