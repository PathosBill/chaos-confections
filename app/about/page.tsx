import type { Metadata } from "next";
import Image from "next/image";
import Squiggle from "@/components/Squiggle";

export const metadata: Metadata = {
  title: "About | Chaos Confections",
  description: "Meet Tony Wright, the baker behind Chaos Confections.",
};

// Photos of Tony shown under the bio. Add more by dropping a file in
// public/about/ and adding an entry here.
const photos = [
  {
    src: "/about/me-and-yuki.jpg",
    alt: "Tony taking a selfie while his Shiba Inu, Yuki, sniffs the top of his head",
    caption: "Me and Yuki",
    width: 900,
    height: 1200,
  },
  {
    src: "/about/me-and-eddie-spence.jpg",
    alt: "Tony in an apron standing next to royal icing master Eddie Spence, MBE",
    caption: "Me and Eddie Spence, MBE",
    width: 960,
    height: 720,
  },
  {
    src: "/about/me-and-colette-peters.jpg",
    alt: "Tony and Colette Peters smiling and holding a framed photo of a painted “Cake” sign",
    caption: "Me and Colette Peters",
    width: 1200,
    height: 896,
  },
  {
    src: "/about/margaret-braun-cake.jpg",
    alt: "Tony standing beside a towering art deco wedding cake in a grand ballroom",
    caption: "Margaret Braun needed help with this one",
    width: 600,
    height: 800,
  },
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
              plenty of cakes, cookies and pies. Mom and Grammy Saling were
              always baking and decorating heaps of cookies and cakes, and my
              Aunt Jean was famous for her chocolate chip cookies.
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

      <div className="mt-12 grid items-start gap-8 sm:grid-cols-2">
        {photos.map((photo) => (
          <figure key={photo.src} className="panel bg-paper">
            <div className="p-3 sm:p-4">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 640px) 360px, 100vw"
                className="h-auto w-full border-4 border-ink"
              />
            </div>
            <figcaption className="caption -mb-1 -ml-1">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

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
