import type { Metadata } from "next";
import Squiggle from "@/components/Squiggle";
import GalleryGrid, { type Photo } from "../gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "About | Chaos Confections",
  description: "Meet Tony Wright, the baker behind Chaos Confections.",
};

// Photos of Tony shown under the bio. Add more by dropping a file in
// public/about/ and adding an entry here.
const photos: Photo[] = [
  {
    src: "/about/me-and-yuki.jpg",
    title: "Tony taking a selfie while his Shiba Inu, Yuki, sniffs the top of his head",
    caption: "Me and Yuki",
  },
  {
    src: "/about/me-and-eddie-spence.jpg",
    title: "Tony in an apron standing next to royal icing master Eddie Spence, MBE",
    caption: "Me and Eddie Spence, MBE",
  },
  {
    src: "/about/me-and-colette-peters.jpg",
    title: "Tony and Colette Peters smiling and holding a framed photo of a painted “Cake” sign",
    caption: "Me and Colette Peters",
  },
  {
    src: "/about/margaret-braun-cake.jpg",
    title: "Tony standing beside a towering art deco wedding cake in a grand ballroom",
    caption: "Margaret Braun needed help with this one",
  },
];

// Magazine features, shown under "Selected Press". Files live in
// public/about/press/. Round thumbnails are *-thumb.jpg crops of the cake.
const press: Photo[] = [
  { src: "/about/press/winter-blue-cake.jpg", thumb: "/about/press/winter-blue-cake-thumb.jpg", title: "Magazine page, “Winter” wedding theme, featuring a hand-painted blue fondant cake with sugar snow by Cakes by Tony" },
  { src: "/about/press/bridal-guide-2008-black-white.jpg", thumb: "/about/press/bridal-guide-2008-black-white-thumb.jpg", title: "Bridal Guide, Sept/Oct 2008, “Black & White” color scheme page featuring a monogrammed black and white cake by Cakes by Tony", caption: "Bridal Guide, 2008" },
  { src: "/about/press/brides-2008-ooh-la-la.jpg", thumb: "/about/press/brides-2008-ooh-la-la-thumb.jpg", title: "Brides, May/June 2008, “12 new ideas for cake toppers” page featuring a pink striped “Ooh la la!” cake with an Eiffel Tower topper by Cakes by Tony", caption: "Brides, 2008" },
  { src: "/about/press/orange-flower-cake.jpg", thumb: "/about/press/orange-flower-cake-thumb.jpg", title: "Magazine page featuring an orange cake with large white gum-paste flowers by Tony Wright, New York City" },
  { src: "/about/press/brides-2009-green-day.jpg", thumb: "/about/press/brides-2009-green-day-thumb.jpg", title: "Brides, July/August 2009, “Green Day” page featuring a two-tier climbing-vine cake by Cakes by Tony", caption: "Brides, 2009" },
  { src: "/about/press/brides-2008-stand-and-deliver.jpg", thumb: "/about/press/brides-2008-stand-and-deliver-thumb.jpg", title: "Brides, November/December 2008, “Stand and deliver” page featuring a yellow tiered cake on a pedestal by Cakes by Tony", caption: "Brides, 2008" },
  { src: "/about/press/bridal-guide-2009-modern.jpg", thumb: "/about/press/bridal-guide-2009-modern-thumb.jpg", title: "Bridal Guide, July/Aug 2009, “Modern” reception ideas page featuring a black and white graphic cake by Cakes by Tony", caption: "Bridal Guide, 2009" },
  { src: "/about/press/american-cake-decorating-2015.jpg", thumb: "/about/press/american-cake-decorating-2015-thumb.jpg", title: "American Cake Decorating, July/August 2015, feature on Tony Wright of Cakes by Tony with a green royal icing showpiece", caption: "American Cake Decorating, 2015" },
  { src: "/about/press/brides-2008-top-notes.jpg", thumb: "/about/press/brides-2008-top-notes-thumb.jpg", title: "Brides, November/December 2008, “Top notes” cake toppers page featuring cakes by Cakes by Tony", caption: "Brides, 2008" },
  { src: "/about/press/bridal-guide-2009-dress-rehearsal.jpg", thumb: "/about/press/bridal-guide-2009-dress-rehearsal-thumb.jpg", title: "Bridal Guide, Jan/Feb 2009, “Dress Rehearsal” page featuring a black and white cake by Cakes by Tony", caption: "Bridal Guide, 2009" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="sfx -rotate-1 font-display text-5xl text-cyan sm:text-7xl">
        About Me
      </h1>

      <div className="panel mt-10 bg-paper">
        <p className="caption -ml-1 -mt-1">Minerva, Ohio…</p>
        <div className="p-6 pt-8 sm:p-8">
          <p className="balloon text-xl leading-snug sm:text-2xl">
            Hi, I’m Tony Wright, the baker behind Chaos Confections!
          </p>
          <div className="mt-12 space-y-4 text-lg font-normal leading-relaxed">
            <p>
              I grew up in Minerva, a rural village in northeast Ohio, where I
              was a total ham: always smiling and into anything creative. My
              childhood was filled with farm stands, home-cooked feasts and
              plenty of cakes, cookies and pies. My mom and grandma Saling were constantly baking and
              decorating heaps of cookies and cakes, and my Aunt Jean was
              famous for her chocolate chip cookies.
            </p>
            <p>
              After high school, I headed to The Ohio State University and
              earned a bachelor’s degree in opera performance. Music is still a
              big part of my life, from classic rock to opera, orchestral and
              jazz… and, of course, Dolly!
            </p>
            <p>
              I started baking in 2001 and learned cake decorating under
              renowned cake artist Jan Kish of La Petite Fleur. In 2006 I moved
              to New York City and launched “Cakes by Tony.” By the next year
              my cakes were appearing regularly in bridal magazines, which led
              to spots on Food Network Cake Challenge, TLC’s “Ultimate
              Cake-Off” and several other Food Network segments with my amazing
              friend Colette Peters.
            </p>
            <p>
              In New York I also had the chance to assist some of the most
              celebrated names in cake, including Rose Levy Beranbaum (author
              of <em>The Cake Bible</em> and <em>The Bread Bible</em>), Margaret
              Braun, Kate Sullivan, Lisa Mansour and, of course, the “Queen of
              American Cake Decorating,” Colette Peters.
            </p>
            <p>
              Royal icing soon became a special passion for me, and I twice
              traveled to the UK for intensive training with world-renowned
              master Eddie Spence, MBE, whose creations graced the tables of
              the Royal Family for more than four decades.
            </p>
            <p>
              In 2016, I made Crestview in Austin, Texas, my home. My love of
              baking has only grown over the years… I love it nearly as much as
              my little Shiba Inu, Yuki! We’ve truly built our community here
              in Austin.
            </p>
            <p>
              I’ve spent years tweaking and perfecting my recipes, and I’m so
              happy to share them with you.
            </p>
          </div>
        </div>
      </div>

      <GalleryGrid
        photos={photos}
        gridClassName="mt-12 grid grid-cols-2 items-start gap-4 sm:grid-cols-4 sm:gap-5"
      />

      <div className="mt-16 flex items-center gap-2">
        <Squiggle color="cyan" />
        <h2 className="font-display text-3xl">Selected Press</h2>
      </div>
      <GalleryGrid
        photos={press}
        gridClassName="mt-6 grid grid-cols-2 items-start gap-4 sm:grid-cols-5 sm:gap-4"
      />

      <div className="panel halftone mt-16 bg-red p-5 text-paper">
        <h3 className="font-display text-xl leading-tight tracking-wide">
          Baked from scratch, every time
        </h3>
        <p className="mt-3">
          No mixes, no shortcuts. I make everything by hand and with lots of
          love!
        </p>
      </div>

      <div className="mt-16 flex items-center gap-2">
        <Squiggle color="yellow" />
        <h2 className="font-display text-3xl">Local partnerships</h2>
      </div>
      <p className="mt-4 max-w-xl text-lg font-normal">
        I like to partner locally whenever possible, since{" "}
        <em>you never walk alone</em> (thanks LFC!). Please join me in supporting these Austin
        businesses:
      </p>
    </div>
  );
}
