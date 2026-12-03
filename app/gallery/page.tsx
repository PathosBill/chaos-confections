import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid, { type Photo } from "./GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Chaos Confections",
  description: "Wedding cakes, birthday cakes, sugar work, and bakes from the Chaos Confections kitchen.",
};

const cakePhotos: Photo[] = [
  { title: "Four-tier wedding cake", src: "/gallery/wedding-four-tier.jpg" },
  { title: "Black and white rose tiers", src: "/gallery/black-white-rose-tiers.jpg" },
  { title: "Pink patterned tiers", src: "/gallery/pink-patterned-tiers.jpg" },
  { title: "Peach blossom tiers", src: "/gallery/peach-blossom-tiers.jpg" },
  { title: "Giant rainbow slice", src: "/gallery/rainbow-slice.jpg" },
  { title: "Royal icing gazebo", src: "/gallery/royal-icing-gazebo.jpg" },
  { title: "Robot birthday cake", src: "/gallery/robot-birthday.jpg" },
  { title: "Soccer birthday cake", src: "/gallery/soccer-birthday.jpg" },
  { title: "Block-head birthday cake", src: "/gallery/block-head-birthday.jpg" },
  { title: "Cowgirl first birthday", src: "/gallery/cowgirl-first-birthday.jpg" },
  { title: "Art deco 70th birthday", src: "/gallery/art-deco-70th.jpg" },
  { title: "Twin birthday sheet cake", src: "/gallery/twin-birthday-sheet.jpg" },
  { title: "Weightlifter cake", src: "/gallery/weightlifter.jpg" },
  { title: "Shark cake", src: "/gallery/shark-cake.jpg" },
  { title: "Cartoon face cake", src: "/gallery/cartoon-face.jpg" },
  { title: "40th birthday cake", src: "/gallery/fortieth-birthday.jpg" },
  { title: "Evergreen showpiece", src: "/gallery/evergreen-showpiece.jpg" },
  { title: "Sage cameo cake", src: "/gallery/sage-cameo.jpg" },
  { title: "Sugar flower wreath", src: "/gallery/sugar-flower-wreath.jpg" },
  { title: "Piped royal icing", src: "/gallery/piped-royal-icing.jpg" },
  { title: "Royal icing square cake", src: "/gallery/royal-icing-square-cake.jpg" },
  { title: "Coconut layer cake", src: "/gallery/coconut-layer.jpg" },
  { title: "Ladybug cupcakes", src: "/gallery/ladybug-cupcakes.jpg" },
  { title: "Ladybug picnic birthday table", src: "/gallery/ladybug-picnic-birthday.jpg" },
  { title: "White cake with piped rose border", src: "/gallery/piped-rose-border.jpg" },
  { title: "Royal icing fairy plaque", src: "/gallery/royal-icing-fairy.jpg" },
  { title: "Black and white monogram tiers", src: "/gallery/black-white-monogram-tiers.jpg" },
  { title: "Autumn rose wedding cake", src: "/gallery/autumn-rose-wedding.jpg" },
  { title: "Pink striped Ooh la la cake", src: "/gallery/pink-stripe-ooh-la-la.jpg" },
  { title: "Blue moon and stars cake", src: "/gallery/moon-and-stars.jpg" },
  { title: "Caterpillar birthday cake", src: "/gallery/caterpillar-birthday.jpg" },
  { title: "True crime 30th birthday cake", src: "/gallery/true-crime-30th.jpg" },
];

// Add cookie and baked goods photos here, same format as above.
const bakedGoodsPhotos: Photo[] = [
  { title: "Loaf batter in tins", src: "/gallery/loaf-batter-tins.jpg" },
  { title: "Labeled wrapped loaves", src: "/gallery/labeled-wrapped-loaves.jpg" },
  { title: "Glazed lemon poppyseed loaves", src: "/gallery/glazed-lemon-poppyseed-loaves.jpg" },
  { title: "Sliced poppyseed loaf", src: "/gallery/sliced-poppyseed-loaf.jpg" },
  { title: "Wrapped dark loaves", src: "/gallery/wrapped-dark-loaves.jpg" },
  { title: "Banana bread in the pan with mini loaves", src: "/gallery/banana-bread-pan-and-minis.jpg" },
  { title: "Banana bread loaves", src: "/gallery/banana-bread-loaves.jpg" },
  { title: "Oatmeal chocolate chip cookies", src: "/gallery/oatmeal-chocolate-chip-cookies.jpg" },
  { title: "Pumpkin pie with leaf crust", src: "/gallery/pumpkin-pie-leaf-crust.jpg" },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="sfx -rotate-1 font-display text-5xl text-yellow sm:text-7xl">
        The Gallery
      </h1>

      <h2 className="mt-10 font-display text-3xl tracking-wide sm:text-4xl">
        Cakes
      </h2>

      <GalleryGrid photos={cakePhotos} />

      <h2 className="mt-14 font-display text-3xl tracking-wide sm:text-4xl">
        Cookies and Baked Goods
      </h2>

      {bakedGoodsPhotos.length > 0 ? (
        <GalleryGrid photos={bakedGoodsPhotos} />
      ) : (
        <div className="panel halftone mt-6 bg-cyan p-6 sm:p-8">
          <p className="caption font-display text-lg tracking-wide">
            Photos coming soon!
          </p>
        </div>
      )}

      <div className="panel mt-14 flex flex-wrap items-center justify-between gap-6 bg-paper p-6 sm:p-8">
        <p className="max-w-lg text-lg">
          Want something like this for your next occasion? Tell us what
          you&apos;re celebrating and we&apos;ll bake it.
        </p>
        <Link href="/contact" className="btn bg-red text-paper">
          Order a cake
        </Link>
      </div>
    </div>
  );
}
