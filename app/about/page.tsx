import type { Metadata } from "next";
import Squiggle from "@/components/Squiggle";

export const metadata: Metadata = {
  title: "About | Chaos Confections",
  description: "Meet Tony Wright, the baker behind Chaos Confections.",
};

const manifesto = [
  {
    color: "bg-red text-paper",
    title: "Baked from scratch, every time",
    description: "No mixes, no shortcuts. I make everything by hand and with lots of love!",
  },
  {
    color: "bg-cyan",
    title: "Local, whatever that means this week",
    description: "Eggs, dairy, and fruit from farms within an hour — swapped whenever something better turns up.",
  },
  {
    color: "bg-yellow",
    title: "Too much is the right amount",
    description: "An extra swirl, an extra layer, an extra flavor. We'd rather it be a little much than a little boring.",
  },
];

const partners = [
  {
    kind: "Dairy",
    name: "Hollow Creek Dairy",
    description: "The butter in every croissant and the cream in every frosting.",
  },
  {
    kind: "Eggs",
    name: "Sunny Acre Farm",
    description: "Pasture-raised eggs, delivered twice a week before we open.",
  },
  {
    kind: "Fruit",
    name: "Miller Family Orchard",
    description: "Apples, peaches, and berries for the tarts and scones, whatever's in season.",
  },
  {
    kind: "Flour",
    name: "Riverbend Mill",
    description: "Stone-ground flour for every cookie, cake, and croissant we bake.",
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

      <div className="mt-16 flex items-center gap-2">
        <Squiggle color="red" />
        <h2 className="font-display text-3xl">The manifesto</h2>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        {manifesto.map((rule) => (
          <div key={rule.title} className={`panel halftone p-5 ${rule.color}`}>
            <h3 className="font-display text-xl leading-tight tracking-wide">
              {rule.title}
            </h3>
            <p className="mt-3">{rule.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 flex items-center gap-2">
        <Squiggle color="yellow" />
        <h2 className="font-display text-3xl">Local partnerships</h2>
      </div>
      <p className="mt-4 max-w-xl text-lg font-normal">
        We don&apos;t do this alone. These Riverton-area neighbors supply what
        goes into the case every morning.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {partners.map((partner) => (
          <div key={partner.name} className="panel bg-paper">
            <p className="caption -ml-1 -mt-1 bg-cyan text-sm">{partner.kind}</p>
            <div className="p-5 pt-3">
              <h3 className="font-display text-xl tracking-wide">{partner.name}</h3>
              <p className="mt-1 font-normal">{partner.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
