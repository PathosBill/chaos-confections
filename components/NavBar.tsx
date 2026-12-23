"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const links = [
  { href: "/#treats", label: "Our Treats" },
  { href: "/#custom-cakes", label: "Custom Cakes" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About Tony" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  // <details> keeps the phone menu usable before JavaScript loads
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => menuRef.current?.removeAttribute("open");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuRef.current?.open) return;
      close();
      menuRef.current.querySelector("summary")?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) close();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const items = links.map((link) => (
    <li key={link.href}>
      <Link
        href={link.href}
        aria-current={pathname === link.href ? "page" : undefined}
        className="nav-link"
        onClick={() => menuRef.current?.removeAttribute("open")}
      >
        {link.label}
      </Link>
    </li>
  ));

  return (
    <header className="sticky top-0 z-50 bg-ink text-stock">
      <div className="mx-auto flex max-w-[76rem] items-center justify-between gap-4 px-4 py-2.5 sm:px-7">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt=""
            width={44}
            height={44}
            className="rounded-full"
            loading="eager"
          />
          <span className="font-display text-base leading-none max-[359px]:sr-only sm:text-xl">
            Chaos <br className="sm:hidden" />
            Confections
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-3 lg:gap-6">
          <ul className="hidden gap-6 lg:flex">{items}</ul>
          <Link href="/#find-us" className="btn btn-nav bg-orange">
            <span className="sm:hidden">Find us</span>
            <span className="hidden sm:inline">Where to find us</span>
          </Link>
          <details ref={menuRef} className="nav-menu lg:hidden">
            <summary>Menu</summary>
            <ul className="absolute inset-x-0 top-full border-t-2 border-stock bg-ink px-4 pb-5 pt-2 sm:px-7">
              {items}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  );
}
