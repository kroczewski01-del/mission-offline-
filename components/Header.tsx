"use client";

import { useState } from "react";

const links = [
  { href: "#dlaczego", label: "Dlaczego my" }, { href: "#program", label: "Program" },
  { href: "#lokalizacje", label: "Lokalizacje" }, { href: "#o-nas", label: "O nas" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/88 text-white shadow-lg shadow-navy/10 backdrop-blur-xl">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-navy">Przejdź do treści</a>
      <div className="container-site flex h-[76px] items-center justify-between">
        <a href="#start" className="flex flex-col leading-none" aria-label="Mission Offline — strona główna">
          <span className="text-[.95rem] font-black tracking-[.13em]">MISSION OFFLINE</span>
          <span className="mt-1 text-[.63rem] font-semibold tracking-[.2em] text-white/58 uppercase">Akademia Przygody</span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Główna nawigacja">
          {links.map((link) => <a key={link.href} href={link.href} className="text-sm font-semibold text-white/74 transition hover:text-white">{link.label}</a>)}
          <a href="#zapis" className="rounded-full bg-orange px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange/25 transition hover:bg-orange-dark">Zapisz dziecko</a>
        </nav>
        <button type="button" className="grid size-11 place-items-center rounded-full border border-white/18 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Zamknij menu" : "Otwórz menu"} onClick={() => setOpen((value) => !value)}>
          <span className="relative block h-4 w-5">
            <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-5 bg-white transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
      {open && <nav id="mobile-menu" className="border-t border-white/10 bg-navy px-4 pb-5 pt-3 lg:hidden" aria-label="Nawigacja mobilna">
        <div className="container-site flex flex-col">
          {links.map((link) => <a key={link.href} href={link.href} className="border-b border-white/10 py-4 font-semibold" onClick={() => setOpen(false)}>{link.label}</a>)}
          <a href="#zapis" className="mt-4 rounded-xl bg-orange px-5 py-4 text-center font-extrabold" onClick={() => setOpen(false)}>Zapisz dziecko</a>
        </div>
      </nav>}
    </header>
  );
}
