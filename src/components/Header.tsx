"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navItems = [
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 shrink-0 border-b-2 border-black bg-[#40456A] text-[#F99D1B]">
      <div className="flex items-center justify-between gap-4 px-6 py-3">
        <Link
          href="/products"
          className="flex items-center no-underline text-inherit"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/ouvran.svg"
            alt="Ouvran Golf"
            width={165}
            height={20}
            priority
            className="h-auto w-[165px]"
          />
        </Link>

        <button
          type="button"
          className="lg:hidden flex h-10 w-10 items-center justify-center bg-transparent p-0 text-inherit"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex w-6 flex-col gap-1.5">
            <span
              className={`block h-0.5 bg-current transition-transform ${open ? "translate-y-[8px] rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 bg-current transition-transform ${open ? "-translate-y-[8px] -rotate-45" : ""}`}
            />
          </span>
        </button>

        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="m-0 flex list-none gap-3 p-0">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="btn">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div
        className={`absolute inset-x-0 top-full z-50 overflow-hidden lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <nav
          id="mobile-nav"
          className={`border-y-2 border-black bg-[#40456A] text-[#F99D1B] transition-transform duration-200 ease-out ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
          aria-label="Main navigation"
        >
          <ul className="m-0 flex list-none flex-col divide-y-2 divide-black p-0">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="btn"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
