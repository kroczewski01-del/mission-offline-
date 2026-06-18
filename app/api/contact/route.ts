import { NextResponse } from "next/server";

type Data = Record<string, string>;
const required = ["parentName", "phone", "email", "childName", "childAge", "location", "term", "consent"];
const fields = ["parentName", "phone", "email", "childName", "childAge", "location", "term", "notes", "consent"];
const esc = (value: string) => value.replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" })[c] || c);

export async function POST(request: Request) {
  try {
    const input = (await request.json()) as Record<string, unknown>;
    const data: Data = {};
    fields.forEach((field) => { data[field] = typeof input[field] === "string" ? input[field].trim().slice(0, field === "notes" ? 2000 : 160) : ""; });
    if (required.some((field) => !data[field])) return NextResponse.json({ message: "Uzupełnij wszystkie wymagane pola." }, { status: 400 });
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return NextResponse.json({ message: "Podaj poprawny adres e-mail." }, { status: 400 });
    if (Number(data.childAge) < 6 || Number(data.childAge) > 12) return NextResponse.json({ message: "Warsztaty są przeznaczone dla dzieci w wieku 6–12 lat." }, { status: 400 });

    if (process.env.RESEND_API_KEY) {
      if (!process.env.CONTACT_FROM_EMAIL) return NextResponse.json({ message: "Brakuje konfiguracji adresu nadawcy formularza." }, { status: 503 });
      const labels: [string, string][] = [["Rodzic", "parentName"], ["Telefon", "phone"], ["E-mail", "email"], ["Dziecko", "childName"], ["Wiek", "childAge"], ["Lokalizacja", "location"], ["Termin", "term"], ["Dodatkowe informacje", "notes"]];
      const html = labels.map(([label, key]) => `<tr><th align="left">${label}</th><td>${esc(data[key] || "—")}</td></tr>`).join("");
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL, to: [process.env.CONTACT_TO_EMAIL || "biuro@akademiaprzygody.com"], reply_to: data.email, subject: `Nowe zgłoszenie Mission Offline — ${data.childName}`, html: `<h1>Nowe zgłoszenie</h1><table cellpadding="8">${html}</table>` }),
      });
      if (!response.ok) throw new Error("Resend failed");
    } else if (process.env.FORMSPREE_ENDPOINT) {
      const response = await fetch(process.env.FORMSPREE_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Formspree failed");
    } else return NextResponse.json({ message: "Formularz wymaga konfiguracji wysyłki. Napisz na biuro@akademiaprzygody.com." }, { status: 503 });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "Nie udało się wysłać formularza. Zadzwoń pod numer 501 568 850." }, { status: 500 });
  }
}
