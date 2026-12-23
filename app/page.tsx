import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CookieArt, LoafArt, SliceArt, SunArt } from "@/components/TreatArt";

const PHONE = "(614) 448-6191";
const PHONE_LINK = "tel:+16144486191";
const EMAIL = "chaosconfectionsatx@gmail.com";

export const metadata: Metadata = {
  description:
    "Individually wrapped cookies, cake breads and baked goods from Tony Wright in Crestview, Austin, TX. Custom cakes by request.",
};

// Every line here is on the About page too. Only add what Tony has confirmed.
const billing = [
  { name: "Cakes by Tony", detail: "My New York City cake business, launched in 2006" },
  { name: "Food Network Cake Challenge", detail: "TV appearance" },
  { name: "TLC’s “Ultimate Cake-Off”", detail: "TV appearance" },
  { name: "Eddie Spence, MBE", detail: "Two trips to the UK to train in royal icing" },
  {
    name: "Colette Peters, Margaret Braun, Rose Levy Beranbaum",
    detail: "Three of the cake artists and authors I’ve assisted",
  },
];

const press = [
  {
    src: "/about/press/american-cake-decorating-2015.jpg",
    width: 1132,
    alt: "American Cake Decorating feature on Tony Wright with a green royal icing showpiece",
    caption: "American Cake Decorating, 2015",
  },
  {
    src: "/about/press/brides-2008-ooh-la-la.jpg",
    width: 1176,
    alt: "Brides page showing a pink striped “Ooh la la!” cake by Cakes by Tony",
    caption: "Brides, 2008",
  },
  {
    src: "/about/press/bridal-guide-2008-black-white.jpg",
    width: 1156,
    alt: "Bridal Guide page showing a monogrammed black and white cake by Cakes by Tony",
    caption: "Bridal Guide, 2008",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero poster. Inks: gold, orange. */}
      <section className="p-3 sm:p-4">
        <div className="overflow-hidden bg-gold">
          <div className="relative isolate flex items-end justify-center border-b-4 border-ink pt-8 sm:pt-10">
            <SunArt className="absolute inset-0 -z-10 h-full w-full" />
            <LoafArt className="-mr-[9%] w-[46%] max-w-[25rem] shrink-0 -rotate-12 self-center sm:-mr-6 lg:mr-2" />
            <div className="relative z-10 w-[46%] max-w-[19rem] shrink-0 pb-4 md:max-w-[min(19rem,36svh)]">
              <CookieArt className="block h-auto w-full" />
              <Image
                src="/logo-cutout.png"
                alt="Chaos Confections badge logo: a chef holding a whisk, flanked by lightning bolts over ocean waves"
                width={1300}
                height={1299}
                sizes="160px"
                loading="eager"
                className="absolute left-1/2 top-[48.5%] h-auto w-[42%] -translate-x-1/2 -translate-y-1/2"
              />
            </div>
            <SliceArt className="-ml-[7%] w-[34%] max-w-[15rem] shrink-0 rotate-12 self-center sm:-ml-2 lg:ml-10" />
          </div>

          <div className="mx-auto grid max-w-[76rem] gap-x-12 gap-y-6 px-4 py-8 sm:px-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end">
            <h1 className="headliner -rotate-1">
              A little chaos…
              <br />a lot of YUM!
            </h1>
            <div>
              <p className="max-w-md text-lg">
                Cookies, cake breads and baked goods, individually wrapped and
                baked from scratch by me, Tony Wright, in Crestview, Austin.
              </p>
              <div className="mt-5 flex flex-wrap gap-4">
                <a href="#find-us" className="btn bg-orange">
                  Where to find us
                </a>
                <Link href="/contact" className="btn bg-stock">
                  Order a cake
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The lineup. Inks: orange. */}
      <section id="treats" className="home-wrap section-gap">
        <h2 className="billing">The lineup</h2>
        <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-12">
          <article className="md:col-span-7">
            <Image
              src="/gallery/banana-bread-loaves.jpg"
              alt="Three golden banana bread loaves cooling on a wire rack"
              width={1600}
              height={1034}
              sizes="(min-width: 768px) 44rem, 100vw"
              className="h-auto w-full"
            />
            <h3 className="mt-5 font-billing text-4xl uppercase tracking-wide md:text-5xl">
              Cake breads
            </h3>
            <p className="mt-2 max-w-lg">
              Banana, lemon, pumpkin and whatever else is ripe. Moist and
              delicious from end to end, and usually gone by morning.
            </p>
          </article>
          <article className="md:col-span-5">
            <Image
              src="/gallery/cookies.jpg"
              alt="Oatmeal cookies cooling on a wire rack"
              width={1114}
              height={1600}
              sizes="(min-width: 768px) 31rem, 100vw"
              className="aspect-[4/3] w-full object-cover object-bottom md:aspect-[1.1]"
            />
            <h3 className="mt-5 font-billing text-4xl uppercase tracking-wide md:text-5xl">
              Cookies
            </h3>
            <p className="mt-2 max-w-lg">
              Traditional flavors and a few of my own. Each bite should send
              you back for the next one.
            </p>
          </article>
          <article className="grid items-center gap-6 border-y-2 border-ink py-6 sm:grid-cols-[14rem_1fr] md:col-span-12">
            <Image
              src="/gallery/pumpkin-pie-leaf-crust.jpg"
              alt="Pumpkin pie with a crust of pastry leaves"
              width={448}
              height={336}
              sizes="(min-width: 640px) 14rem, 100vw"
              className="aspect-[4/3] w-full object-cover"
            />
            <div>
              <h3 className="font-billing text-3xl uppercase tracking-wide">
                Baked goods
              </h3>
              <p className="mt-2 max-w-xl">
                A little bit of everything, from shortbread to meringues to a
                pie that raked its own leaves.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* The wrapper. Ink: orange. */}
      <section className="section-gap bg-orange">
        <div className="mx-auto grid max-w-[90rem] md:grid-cols-[3fr_2fr]">
          <figure className="relative">
            <Image
              src="/images/cookie-wrapped-product.png"
              alt="Concept image: a chocolate chip cookie in a clear wrapper with the Chaos Confections badge on it"
              width={2400}
              height={1792}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="h-full w-full object-cover"
            />
            <span className="edition-tag absolute left-4 top-4">Concept</span>
          </figure>
          <div className="self-center px-4 py-10 sm:px-7 md:p-12">
            <h2 className="billing">Wrapped one at a time</h2>
            <p className="mt-4 max-w-md text-lg">
              Grab one off the shelf and go. No slicing, no plate, no waiting on
              a whole cake. Sharing is up to you.
            </p>
            <p className="mt-4 max-w-md">
              This picture is a concept, not a photo of the finished wrapper.
            </p>
          </div>
        </div>
      </section>

      {/* Where to find us. Inks: bluebonnet, gold. */}
      <section id="find-us" className="bg-bluebonnet py-16 text-stock md:py-24">
        <div className="mx-auto max-w-[60rem] px-4 sm:px-7">
          <h2 className="billing text-gold">Where to find us</h2>
          <p className="mt-5 text-balance font-billing text-[2.75rem] uppercase leading-[1.05] tracking-wide md:text-7xl">
            Coming soon to a shop near you
          </p>
          <p className="mt-5 max-w-xl text-lg">
            I’ll list each Austin shop here once it’s confirmed.
          </p>
          <div className="mt-10 grid gap-6 border-t-2 border-stock pt-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h3 className="font-billing text-[1.375rem] uppercase tracking-wider">
                Run a shop or café?
              </h3>
              <p className="mt-2 max-w-md">
                Let’s talk about stocking the treats. Call me at{" "}
                <a href={PHONE_LINK} className="text-link whitespace-nowrap">
                  {PHONE}
                </a>{" "}
                or send an email.
              </p>
            </div>
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent("Stocking Chaos Confections treats")}`}
              className="btn justify-self-start bg-gold"
            >
              Email about stocking
            </a>
          </div>
        </div>
      </section>

      {/* From scratch. Ink: agave. */}
      <section className="home-wrap section-gap grid items-end gap-x-6 gap-y-8 md:grid-cols-12">
        <figure className="md:col-span-7 md:row-span-2">
          <Image
            src="/gallery/labeled-wrapped-loaves.jpg"
            alt="Three rows of wrapped loaves on a kitchen counter, labeled A, B and C"
            width={1600}
            height={1509}
            sizes="(min-width: 768px) 44rem, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="mt-3">
            Loaves A, B and C. Yes, I label them.
          </figcaption>
        </figure>
        <div className="md:col-span-5 md:self-start">
          <h2 className="font-billing text-5xl uppercase leading-none tracking-wide text-agave md:text-[2.6rem] lg:text-6xl xl:text-7xl">
            No mixes,
            <br />
            no shortcuts
          </h2>
          <p className="mt-5 max-w-md text-lg">
            I’ve spent years tweaking and perfecting my recipes, and I make
            everything by hand.
          </p>
          <p className="mt-4 max-w-md">
            I like to partner locally whenever possible, since you never walk
            alone (thanks, LFC!).
          </p>
        </div>
        <Image
          src="/gallery/loaf-batter-tins.jpg"
          alt="Small loaf tins filled with batter, ready for the oven"
          width={1200}
          height={1600}
          sizes="(min-width: 768px) 20rem, 60vw"
          className="aspect-[4/3] w-3/5 object-cover object-[50%_80%] md:col-span-4 md:mb-9 md:w-full"
        />
      </section>

      {/* Tony's billing. Inks: gold. */}
      <section className="section-gap bg-ink py-16 text-stock md:py-24">
        <div className="home-wrap grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2 className="billing text-gold">Your baker, Tony Wright</h2>
            <figure className="mt-6">
              <Image
                src="/about/me-and-eddie-spence.jpg"
                alt="Tony in an apron standing next to royal icing master Eddie Spence, MBE"
                width={960}
                height={720}
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="h-auto w-full border-8 border-stock"
              />
              <figcaption className="mt-3">
                Me and Eddie Spence, MBE. I’m the one still taking notes.
              </figcaption>
            </figure>
          </div>
          <div>
            <ul>
              {billing.map((act) => (
                <li key={act.name} className="border-b-2 border-stock/40 py-5 first:pt-0">
                  <h3 className="font-billing text-[1.75rem] uppercase leading-tight tracking-wide md:text-4xl">
                    {act.name}
                  </h3>
                  <p className="mt-1">{act.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-lg">
              Before all that: Minerva, Ohio, and a degree in opera performance.
              The kitchen has excellent acoustics.
            </p>
            <Link href="/about" className="btn mt-6 bg-gold">
              Read my story
            </Link>
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="home-wrap section-gap">
        <h2 className="billing">In the magazines</h2>
        <ul className="mt-8 grid grid-cols-2 items-end gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-[6fr_4fr_4fr]">
          {press.map((page) => (
            <li key={page.src} className="first:col-span-2 md:first:col-span-1">
              <Image
                src={page.src}
                alt={page.alt}
                width={page.width}
                height={1600}
                sizes="(min-width: 768px) 32rem, 100vw"
                className="h-auto w-full border-2 border-ink"
              />
              <p className="mt-3">{page.caption}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/about" className="text-link">
            See all the press pages
          </Link>
        </p>
      </section>

      {/* Custom cakes. Inks: gold. */}
      <section id="custom-cakes" className="section-gap bg-gold py-16 md:py-24">
        <div className="home-wrap grid items-center gap-x-12 gap-y-10 md:grid-cols-2">
          <div>
            <h2 className="billing">Planning something that calls for cake?</h2>
            <p className="mt-4 max-w-md text-lg">
              Birthdays, weddings, or a Tuesday that needs fixing. Tell me the
              occasion and I’ll bring the mess.
            </p>
            <p className="mt-4 max-w-md">
              Call or email with what you have in mind, and I’ll reply with
              details and a price.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/contact" className="btn bg-orange">
                Ask about a cake
              </Link>
              <Link href="/gallery" className="btn bg-stock">
                See the gallery
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-[3fr_2fr] items-end gap-4">
            <Image
              src="/gallery/pink-patterned-tiers.jpg"
              alt="Four-tier pink cake with quilted sides and bright patterned bands"
              width={1200}
              height={1600}
              sizes="(min-width: 768px) 22rem, 60vw"
              className="h-auto w-full border-8 border-stock"
            />
            <div className="grid gap-4">
              <Image
                src="/gallery/shark-cake.jpg"
                alt="Shark-shaped cake with a huge toothy grin"
                width={1080}
                height={1080}
                sizes="(min-width: 768px) 14rem, 40vw"
                className="h-auto w-full border-8 border-stock"
              />
              <Image
                src="/gallery/royal-icing-gazebo.jpg"
                alt="White royal icing gazebo on a cake with piped flower panels"
                width={720}
                height={720}
                sizes="(min-width: 768px) 14rem, 40vw"
                className="h-auto w-full border-8 border-stock"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sign-off */}
      <section className="mx-auto grid max-w-[60rem] items-center gap-8 px-4 py-20 sm:grid-cols-[18rem_1fr] sm:gap-12 sm:px-7">
        <Image
          src="/about/me-and-yuki.jpg"
          alt="Tony taking a selfie while his Shiba Inu, Yuki, sniffs the top of his head"
          width={900}
          height={1200}
          sizes="(min-width: 640px) 18rem, 100vw"
          className="h-auto w-full"
        />
        <div>
          <h2 className="billing">Come say hi</h2>
          <p className="mt-4 max-w-md text-lg">
            I love baking nearly as much as I love my Shiba Inu, Yuki, seen here
            checking my head for crumbs.
          </p>
          <p className="mt-5">
            <a href={PHONE_LINK} className="text-link font-billing text-3xl tracking-wide">
              {PHONE}
            </a>
          </p>
          <p className="mt-3 [overflow-wrap:anywhere]">
            <a href={`mailto:${EMAIL}`} className="text-link">
              {EMAIL}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
