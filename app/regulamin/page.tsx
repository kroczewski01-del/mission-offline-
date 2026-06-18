import Link from "next/link";

export const metadata = { title: "Regulamin | Mission Offline" };

export default function TermsPage() {
  return <main className="min-h-screen bg-paper py-16 text-ink"><article className="container-site max-w-3xl rounded-3xl bg-white p-7 shadow-sm md:p-12">
    <Link href="/" className="font-bold text-orange">← Wróć na stronę</Link>
    <h1 className="display-title mt-10 text-4xl md:text-6xl">Regulamin</h1>
    <div className="mt-8 space-y-6 leading-7 text-ink/72">
      <p>Pełny regulamin uczestnictwa w warsztatach Mission Offline zostanie opublikowany przed rozpoczęciem zapisów.</p>
      <p>Kontakt: biuro@akademiaprzygody.com lub 501 568 850.</p>
      <aside className="rounded-xl bg-orange/5 p-5 text-sm"><strong>Ważne:</strong> przed wdrożeniem zastąp tę stronę zatwierdzonym regulaminem warsztatów.</aside>
    </div>
  </article></main>;
}
