# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** Austin shoppers who find Chaos Confections' **individually wrapped treats** (cookies, baked goods, cake breads and other grab-and-go items) at local retailers, and want to know who made them, what's in them and where else to buy them. Many will arrive by scanning or searching after trying a treat. **The treats are not in shops yet (as of December 2026, expected soon); until then, customers order from Tony.**

**Also important:** local shop and café owners deciding whether to stock the treats. They are judging quality, consistency and the story they can tell their own customers.

**Secondary:** couples, families and event planners booking a custom wedding, big-event or birthday cake, who judge Tony's craft through the gallery and his background before reaching out.

## Product Purpose

The marketing site for Chaos Confections, the bakery of Tony Wright in Crestview, Austin, TX. It shows how to get the wrapped treats (ordering from Tony now, local shops soon), tells the story behind them (Tony's craft and the quality local ingredients he bakes with), and still turns interest in custom cakes into a quote request. It succeeds when a shopper knows how to get the treats again, a retailer wants to carry them, and an event client trusts the craft enough to call or email.

## Positioning

Serious, world-class cake craft in a playful package, soon to be easy to grab at a local shop. Tony's pedigree is real and hard to copy and stays central to the brand story: NYC "Cakes by Tony" (2006), bridal-magazine features, Food Network Cake Challenge, TLC's "Ultimate Cake-Off", assisting Colette Peters, Margaret Braun, Rose Levy Beranbaum and others, and two rounds of royal icing training in the UK with Eddie Spence, MBE. Alongside the pedigree, the site shines a light on **quality ingredients from local partners**: the same care that goes into a showpiece cake goes into every wrapped treat. The "chaos" personality is the wrapper; the craft and the ingredients are the proof. They are kept **in balance**; none should drown out the others.

## Operating Context

- Individually wrapped treats are headed to **local retailers**, but are **not in any shop yet** (December 2026). Never imply they are on shelves now, and list a shop only once Tony confirms it.
- Customers **can order treats from Tony now**. The site has no online checkout, so orders reach Tony by phone or email.
- Custom cake ordering is **quote-based**: the visitor calls or emails, and Tony replies with details and price. No prices are published and there is no online checkout.
- Retailers interested in stocking the treats reach Tony by phone or email.
- The contact form only opens the visitor's own email app with a pre-filled message (mailto). There is no backend.
- Visitors reach the site from Instagram, Facebook, Etsy and word of mouth, and from packaging and retail shelves once the treats are in shops.
- Tony offers **pickup in Crestview** and **delivery within the greater Austin area**. Neither is stated on the site yet. **Delivery prices: undecided**; do not publish or imply one, including "free".

## Capabilities and Constraints

- Next.js 16 (App Router) + Tailwind v4; static content, no CMS. Gallery and About photos are arrays in `app/gallery/page.tsx` and `app/about/page.tsx`.
- Routes: Home, Gallery (Cakes; Cookies & Baked Goods), About, Contact.
- Product lines: Cookies, Cakes & Cupcakes, Baked Goods, Cake Breads.
- Contact: (614) 448-6191, chaosconfectionsatx@gmail.com, Crestview, Austin, TX.
- Socials: Instagram, Facebook and Etsy are live. **TikTok link is a placeholder.**
- The "Local partnerships" section on About has an intro but **no partners listed yet**. **Far View Ranch is confirmed as a partner**; Tony is waiting on their logo. The section should grow to name local ingredient suppliers and the retailers that carry the treats, once Tony confirms them.

## Brand Commitments

- Name: **Chaos Confections**. Tagline: "A little chaos…a lot of YUM!"
- Badge logo (chef with whisk, lightning bolts, ocean waves): `public/logo.jpg`, `public/logo-cutout.png`.
- Voice: warm, first-person from Tony, funny and a little self-deprecating ("we'll bring the mess"), and proud of scratch baking ("No mixes, no shortcuts").
- Personal touchstones Tony includes on purpose: Minerva, Ohio roots, opera training, Dolly, Yuki the Shiba Inu, LFC ("you never walk alone").

## Evidence on Hand

- ~40 real gallery photos in `public/gallery/`, plus more raw photos in `media/My cakes/`.
- Photos of Tony with Eddie Spence, Colette Peters and a Margaret Braun cake in `public/about/`.
- 10 magazine page scans in `public/about/press/` (Brides, Bridal Guide, American Cake Decorating, and two pages whose magazine and year are not confirmed), shown on About, with three also on Home.
- Kitchen photos of loaves in plain plastic wrap: `public/gallery/labeled-wrapped-loaves.jpg` and `public/gallery/wrapped-dark-loaves.jpg`. These are not the retail packaging.
- Concept references in `media/concepts/`.
- One AI-generated concept image of a wrapped cookie: `public/images/cookie-wrapped-product.png` (prompt in `prompts/`). Wherever it appears on the site it must carry a visible **"Concept"** label, until a real photo replaces it.
- **None on hand:** customer testimonials, reviews, pricing, links to online press, names of shops carrying the treats, names of ingredient suppliers, and photos of the finished retail packaging. Do not fabricate them.

## Product Principles

1. **Easy to find again.** A shopper who loved a treat should quickly see how to get it again: from Tony today, from a shop once one is confirmed.
2. **Craft earns trust.** Tony's track record and real photos show the skill behind every treat and every cake.
3. **Local and real ingredients.** Celebrate the quality ingredients and local partners by name, only once they are confirmed.
4. **Personality, not noise.** The chaos is charm. It should never make the craft look less serious.
5. **Clear paths to Tony.** Shoppers order from Tony or, once confirmed, find a store; retailers and cake clients reach Tony by call or email.
6. **Tony's voice, Tony's story.** Keep it personal and first-person, never corporate.
7. **Only real proof.** Show real treats, real cakes, real partners and real credentials. No invented reviews, stats or partners.
