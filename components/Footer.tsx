import Image from "next/image";
import SocialBadges from "@/components/SocialBadges";

export default function Footer() {
  return (
    <footer className="bg-ink text-stock">
      <div className="mx-auto grid max-w-[76rem] gap-10 px-4 py-14 sm:px-7 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/logo.jpg"
              alt=""
              width={56}
              height={56}
              className="rounded-full"
            />
            <div>
              <p className="font-display text-2xl leading-none">Chaos Confections</p>
              <p className="mt-2">A little chaos…a lot of YUM!</p>
            </div>
          </div>
          <div className="mt-6">
            <SocialBadges />
          </div>
        </div>
        <div>
          <p className="font-billing text-[1.375rem] uppercase tracking-wider">Contact me</p>
          <p className="mt-2">
            <a href="tel:+16144486191" className="text-link">
              (614) 448-6191
            </a>
          </p>
          <p className="mt-2 [overflow-wrap:anywhere]">
            <a href="mailto:chaosconfectionsatx@gmail.com" className="text-link">
              chaosconfectionsatx@gmail.com
            </a>
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-[76rem] flex-wrap justify-between gap-x-8 gap-y-1 px-4 pb-8 text-sm sm:px-7">
        <p>Printed in Crestview, Austin, TX</p>
        <p>© 2026 Chaos Confections. All rights reserved.</p>
      </div>
    </footer>
  );
}
