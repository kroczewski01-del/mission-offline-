import Link from "next/link";

export const metadata = { title: "Polityka prywatności | Mission Offline" };

export default function PrivacyPage() {
  return <main className="min-h-screen bg-paper py-16 text-ink"><article className="container-site max-w-3xl rounded-3xl bg-white p-7 shadow-sm md:p-12">
    <Link href="/" className="font-bold text-orange">← Wróć na stronę</Link>
    <h1 className="display-title mt-10 text-4xl md:text-6xl">Polityka prywatności</h1>
    <div className="mt-8 space-y-6 leading-7 text-ink/72">
      <p>Administratorem danych przekazywanych przez formularz jest organizator projektu Mission Offline. Kontakt: <a className="font-bold text-navy underline" href="mailto:biuro@akademiaprzygody.com">biuro@akademiaprzygody.com</a>.</p>
      <p>Dane z formularza wykorzystujemy wyłącznie do obsługi zgłoszenia, kontaktu z rodzicem lub opiekunem oraz organizacji warsztatów. Nie sprzedajemy danych i nie wykorzystujemy ich do niezwiązanych celów.</p>
      <p>Podanie danych jest dobrowolne, ale niezbędne do obsługi zgłoszenia. Możesz poprosić o dostęp, poprawienie lub usunięcie danych, kontaktując się z nami e-mailowo.</p>
      <aside className="rounded-xl border border-orange/20 bg-orange/5 p-5 text-sm"><strong>Przed publikacją:</strong> treść należy uzupełnić o pełne dane administratora, podstawy prawne, okresy retencji i wykorzystywanych dostawców oraz zweryfikować z osobą odpowiedzialną za zgodność prawną.</aside>
    </div>
  </article></main>;
}
