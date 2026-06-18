"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("sending"); setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(result.message || "Nie udało się wysłać zgłoszenia.");
      setStatus("success"); setMessage("Dziękujemy za zgłoszenie. Skontaktujemy się z Państwem w ciągu 24 godzin w celu potwierdzenia miejsca."); form.reset();
    } catch (error) {
      setStatus("error"); setMessage(error instanceof Error ? error.message : "Wystąpił błąd. Spróbuj ponownie lub skontaktuj się z nami telefonicznie.");
    }
  }

  return <form onSubmit={handleSubmit} className="rounded-[1.75rem] bg-white p-5 text-ink shadow-2xl shadow-black/15 md:p-8">
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm font-bold text-navy md:col-span-2">Imię i nazwisko rodzica<input className="field mt-2" name="parentName" autoComplete="name" required /></label>
      <label className="text-sm font-bold text-navy">Numer telefonu<input className="field mt-2" name="phone" type="tel" autoComplete="tel" required /></label>
      <label className="text-sm font-bold text-navy">Adres e-mail<input className="field mt-2" name="email" type="email" autoComplete="email" required /></label>
      <label className="text-sm font-bold text-navy">Imię dziecka<input className="field mt-2" name="childName" required /></label>
      <label className="text-sm font-bold text-navy">Wiek dziecka<input className="field mt-2" name="childAge" type="number" min="6" max="12" inputMode="numeric" required /></label>
      <label className="text-sm font-bold text-navy">Lokalizacja<select className="field mt-2" name="location" defaultValue="" required><option value="" disabled>Wybierz lokalizację</option><option>Wola — Elekcyjna 21/23</option><option>Bielany — Lindego 20</option><option>Ursus — Silnikowa 8A</option><option>Ursus — Sosnkowskiego 16</option></select></label>
      <label className="text-sm font-bold text-navy">Preferowany termin<input className="field mt-2" name="term" placeholder="np. 6–10 lipca" required /></label>
      <label className="text-sm font-bold text-navy md:col-span-2">Dodatkowe informacje <span className="font-normal text-ink/55">(opcjonalnie)</span><textarea className="field mt-2 min-h-28 resize-y" name="notes" placeholder="Napisz, o czym powinniśmy wiedzieć." /></label>
      <label className="flex items-start gap-3 text-sm leading-6 text-ink/70 md:col-span-2"><input className="mt-1 size-5 shrink-0 accent-orange" name="consent" type="checkbox" value="yes" required /><span>Wyrażam zgodę na kontakt w sprawie zgłoszenia i zapoznałem(-am) się z <Link href="/polityka-prywatnosci" className="font-bold text-navy underline decoration-orange underline-offset-4">polityką prywatności</Link>.</span></label>
    </div>
    <button type="submit" disabled={status === "sending"} className="mt-7 w-full rounded-xl bg-orange px-6 py-4 font-extrabold text-white shadow-lg shadow-orange/20 transition hover:bg-orange-dark disabled:cursor-wait disabled:opacity-65">{status === "sending" ? "Wysyłanie…" : "Wyślij zgłoszenie"}</button>
    {message && <p role="status" className={`mt-5 rounded-xl px-4 py-3 text-sm leading-6 ${status === "success" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>{message}</p>}
  </form>;
}
