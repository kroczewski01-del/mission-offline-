import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Icon, type IconName } from "@/components/Icons";
import { FounderMedia } from "@/components/FounderMedia";
import { FAQ } from "@/components/FAQ";
import { ContactForm } from "@/components/ContactForm";

const benefits: { icon: IconName; title: string; text: string }[] = [
  { icon: "screen", title: "Mniej ekranów", text: "Aktywny czas, relacje i zainteresowania rozwijane poza cyfrowym światem." },
  { icon: "motion", title: "Więcej ruchu", text: "Każdy dzień wypełniają gry, aktywność fizyczna i angażujące wyzwania." },
  { icon: "team", title: "Nauka współpracy", text: "Zadania zespołowe rozwijają komunikację i działanie w grupie." },
  { icon: "language", title: "Angielski w praktyce", text: "Język pojawia się naturalnie w grach, zadaniach i przygodach." },
];

const missions: { icon: IconName; number: string; title: string; text: string }[] = [
  { icon: "compass", number: "01", title: "Misja Odkrywcy", text: "Zagadki, wyzwania i kolejne etapy przygody, które rozbudzają ciekawość." },
  { icon: "build", number: "02", title: "Misja Konstruktor", text: "Kreatywne konstrukcje i wspólne realizowanie nietypowych projektów." },
  { icon: "agent", number: "03", title: "Misja Agent", text: "Gry terenowe i zadania logiczne rozwijające spostrzegawczość." },
  { icon: "survival", number: "04", title: "Misja Survival", text: "Podstawy samodzielności, współpracy i radzenia sobie w nowych sytuacjach." },
  { icon: "team", number: "05", title: "Misja Drużyna", text: "Sportowe wyzwania wymagające komunikacji, zaufania i współdziałania." },
];

const locations = [
  { district: "Wola" },
  { district: "Bielany" },
  { district: "Ursus",}
   
];

const facts: { icon: IconName; label: string; value: string }[] = [
  { icon: "clock", label: "Godziny", value: "8:00–16:00" },
  { icon: "price", label: "Cena", value: "199 zł / dzień" },
  { icon: "age", label: "Wiek", value: "6–12 lat" },
  { icon: "calendar", label: "Elastyczne zapisy", value: "Jeden lub wiele dni" },
];

export default function Home() {
  return <>
    <Header />
    <main id="main">
      <section id="start" className="relative flex min-h-[800px] items-end overflow-hidden bg-navy pt-28 text-white md:min-h-[760px] md:items-center">
        <Image src="https://images.pexels.com/photos/296301/pexels-photo-296301.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="Dzieci wspólnie pokonujące tor z drabinką podczas aktywności na świeżym powietrzu" fill priority sizes="100vw" className="object-cover object-[58%_center]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,18,35,.97)_0%,rgba(4,18,35,.81)_42%,rgba(4,18,35,.24)_78%),linear-gradient(0deg,rgba(4,18,35,.86)_0%,transparent_55%)]" />
        <div className="hero-grid absolute inset-0" />
        <div className="container-site relative z-10 pb-14 md:py-24">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-[.12em] uppercase backdrop-blur-md"><span className="size-2 animate-pulse rounded-full bg-orange" />Trwają zapisy — wakacje 2026</div>
            <p className="mb-3 text-sm font-extrabold tracking-[.22em] text-white/70 uppercase">Mission Offline <span className="mx-2 text-orange">/</span> Akademia Przygody</p>
            <h1 className="font-display text-[clamp(3.4rem,7.5vw,7.3rem)] font-black leading-[.86] tracking-[-.065em] text-white">Bez ekranów.<br /><span className="text-orange">Pełni przygód.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/78 md:text-xl">Warsztaty wakacyjne 2026 dla dzieci 6–12 lat. Ruch, współpraca, przygoda i angielski poprzez działanie.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#zapis" className="inline-flex items-center justify-center gap-3 rounded-xl bg-orange px-6 py-4 font-extrabold shadow-xl shadow-orange/25 transition hover:bg-orange-dark">Zapisz dziecko <Icon name="arrow" className="size-5" /></a>
              <a href="#program" className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-4 font-extrabold backdrop-blur-md transition hover:bg-white/18">Sprawdź program</a>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-20 bg-navy text-white" aria-label="Najważniejsze informacje">
        <div className="container-site grid grid-cols-2 divide-x divide-y divide-white/10 border-x border-white/10 md:grid-cols-4 md:divide-y-0">
          {[{ icon: "age" as IconName, value: "6–12 lat", label: "Dla dzieci" }, { icon: "clock" as IconName, value: "8:00–16:00", label: "Pełny dzień" }, { icon: "language" as IconName, value: "Angielski", label: "W praktyce" }, { icon: "pin" as IconName, value: "3 dzielnice", label: "Wola · Bielany · Ursus" }].map((item) => <div key={item.value} className="flex items-center gap-3 px-4 py-5 md:px-6 md:py-6"><Icon name={item.icon} className="size-6 shrink-0 text-orange" /><div><strong className="block text-sm md:text-base">{item.value}</strong><span className="text-xs text-white/55">{item.label}</span></div></div>)}
        </div>
      </section>

      <section id="dlaczego" className="bg-paper py-20 md:py-28">
        <div className="container-site">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_.72fr]">
            <div><span className="eyebrow">Dlaczego Mission Offline</span><h2 className="display-title mt-5 max-w-3xl text-4xl md:text-6xl">Dzieci potrzebują świata, którego mogą dotknąć.</h2></div>
            <p className="max-w-xl text-lg leading-8 text-ink/68 lg:pb-1">Tworzymy mądrą alternatywę dla czasu przed ekranem — pełną ruchu, relacji, naturalnej ciekawości i małych zwycięstw.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item, index) => <article key={item.title} className="lift card-shadow rounded-2xl border border-navy/5 bg-white p-6 md:p-7"><div className="flex items-start justify-between"><span className="grid size-13 place-items-center rounded-2xl bg-sky-soft text-navy"><Icon name={item.icon} /></span><span className="text-xs font-black text-navy/25">0{index + 1}</span></div><h3 className="mt-8 text-xl font-extrabold text-navy">{item.title}</h3><p className="mt-3 leading-7 text-ink/65">{item.text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[430px] overflow-hidden rounded-[2rem] md:min-h-[590px]">
            <Image src="https://images.pexels.com/photos/8535214/pexels-photo-8535214.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Dzieci wspólnie wykonujące kreatywne zadanie" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-navy/88 p-5 text-white backdrop-blur-md md:left-auto md:max-w-xs"><p className="text-sm font-bold uppercase tracking-[.14em] text-orange">Nasza zasada</p><p className="mt-2 text-lg font-bold leading-7">Najlepiej uczymy się wtedy, gdy naprawdę coś przeżywamy.</p></div>
          </div>
          <div><span className="eyebrow">Czym jest Mission Offline</span><h2 className="display-title mt-5 text-4xl md:text-6xl">Przygoda, która zostaje z dzieckiem na dłużej.</h2><div className="mt-7 space-y-5 text-lg leading-8 text-ink/70"><p>Mission Offline powstało jako odpowiedź na świat, w którym dzieci coraz więcej czasu spędzają przed ekranami.</p><p>Tworzymy przestrzeń pełną ruchu, wyzwań, współpracy i przygód. Dzieci uczą się poprzez działanie, a język angielski staje się naturalnym elementem zabawy.</p><p>Rozwijamy pewność siebie, samodzielność, sprawność fizyczną i kompetencje społeczne w atmosferze bezpieczeństwa, przyjaźni i dobrej energii.</p></div><a href="#program" className="mt-8 inline-flex items-center gap-3 font-extrabold text-navy underline decoration-orange decoration-2 underline-offset-8">Poznaj wszystkie misje <Icon name="arrow" className="size-5" /></a></div>
        </div>
      </section>
      <section id="program" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center"><span className="inline-block text-xs font-extrabold tracking-[.16em] text-orange uppercase">Program warsztatów</span><h2 className="mt-5 font-display text-4xl font-black leading-none tracking-[-.045em] md:text-6xl">Pięć misji. Nieskończenie wiele historii.</h2><p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/65">Każdy dzień przynosi inne wyzwania, ale zawsze prowadzi do tego samego: samodzielności, współpracy i radości z działania.</p></div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {missions.map((mission, index) => <article key={mission.title} className={`group rounded-2xl border border-white/12 bg-white/[.065] p-6 backdrop-blur-sm transition hover:border-orange/55 hover:bg-white/[.1] md:p-7 ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}><div className="flex items-center justify-between"><span className="grid size-12 place-items-center rounded-xl bg-orange text-white"><Icon name={mission.icon} /></span><span className="font-display text-3xl font-black text-white/16">{mission.number}</span></div><h3 className="mt-8 text-2xl font-extrabold">{mission.title}</h3><p className="mt-3 max-w-md leading-7 text-white/62">{mission.text}</p></article>)}
          </div>
        </div>
      </section>

      <section id="lokalizacje" className="bg-sky-soft py-20 md:py-28">
        <div className="container-site">
          <div className="grid gap-7 lg:grid-cols-[.8fr_1.2fr] lg:items-end"><div><span className="eyebrow">Lokalizacje</span><h2 className="display-title mt-5 text-4xl md:text-6xl">Blisko domu. Daleko od nudy.</h2></div><p className="max-w-xl text-lg leading-8 text-ink/68 lg:justify-self-end">Wybierz dogodną lokalizację w Warszawie. Po kliknięciu otworzymy dokładny adres w Mapach Google.</p></div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {locations.map((location, index) => (
  <article key={location.district} className="lift card-shadow flex min-h-[260px] flex-col rounded-3xl bg-white p-7 md:p-8">
    <div className="flex items-center justify-between">
      <span className="grid size-12 place-items-center rounded-full bg-navy text-white">
        <Icon name="pin" />
      </span>
      <span className="font-display text-5xl font-black text-navy/7">0{index + 1}</span>
    </div>

    <p className="mt-8 text-sm font-extrabold tracking-[.13em] text-orange uppercase">Warszawa</p>
    <h3 className="mt-2 text-3xl font-black text-navy">{location.district}</h3>
    <p className="mt-2 text-lg text-ink/65">{location.description}</p>
    <p className="mt-auto pt-7 text-sm font-bold text-navy/70">
      Dokładny adres zostanie podany po potwierdzeniu terminu.
    </p>
  </article>
))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="container-site">
          <div className="mx-auto max-w-3xl text-center"><span className="eyebrow">Informacje organizacyjne</span><h2 className="display-title mt-5 text-4xl md:text-6xl">Prosto, elastycznie, bez niespodzianek.</h2><p className="mt-6 text-lg leading-8 text-ink/68">Wybierasz lokalizację i liczbę dni. My wracamy z potwierdzeniem oraz wszystkimi szczegółami.</p></div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((fact) => <article key={fact.label} className="rounded-2xl border border-navy/8 bg-paper p-6 text-center"><span className="mx-auto grid size-13 place-items-center rounded-full bg-white text-orange shadow-sm"><Icon name={fact.icon} /></span><p className="mt-5 text-xs font-extrabold tracking-[.14em] text-ink/45 uppercase">{fact.label}</p><p className="mt-2 text-xl font-black text-navy">{fact.value}</p></article>)}
          </div>
          <div className="mt-10 rounded-2xl bg-orange px-6 py-7 text-white md:flex md:items-center md:justify-between md:px-9"><div><p className="text-2xl font-black">Masz już wybrany termin?</p><p className="mt-1 text-white/78">Wyślij zgłoszenie — odpowiemy w ciągu 24 godzin.</p></div><a href="#zapis" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-extrabold text-navy md:mt-0">Przejdź do formularza <Icon name="arrow" className="size-5" /></a></div>
        </div>
      </section>
      <section id="o-nas" className="overflow-hidden bg-paper py-20 md:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[.88fr_1.12fr] lg:gap-20">
          <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] bg-sky-soft md:min-h-[610px]"><FounderMedia /><div className="absolute bottom-5 left-5 rounded-xl bg-white/90 px-4 py-3 text-sm font-bold text-navy shadow-lg backdrop-blur-md">Andrzej Kroczewski<br /><span className="font-normal text-ink/55">Twórca Mission Offline</span></div></div>
          <div><span className="eyebrow">Kim jesteśmy</span><h2 className="display-title mt-5 text-4xl md:text-6xl">Za każdą dobrą misją stoi ktoś, kto w nią wierzy.</h2><div className="mt-7 space-y-5 text-lg leading-8 text-ink/70"><p>Nazywam się Andrzej Kroczewski i jestem twórcą projektu Mission Offline.</p><p>Od ponad 5 lat pracuję z dziećmi i młodzieżą jako wychowawca kolonijny, instruktor, korepetytor oraz trener sportowy. Wspieram rozwój kompetencji społecznych, sprawności fizycznej, samodzielności i współpracy w grupie.</p><p>Wierzę, że najcenniejsze umiejętności rozwijają się poprzez ruch, wspólne przeżywanie przygód, pokonywanie wyzwań i dobrą zabawę. Właśnie dlatego powstało Mission Offline.</p></div><div className="mt-8 flex items-center gap-3 border-t border-navy/10 pt-6"><span className="grid size-10 place-items-center rounded-full bg-navy text-white"><Icon name="check" className="size-5" /></span><p className="font-bold text-navy">Absolwent Uniwersytetu Warszawskiego</p></div></div>
        </div>
      </section>

      <FAQ />

      <section id="zapis" className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute -right-28 -top-28 size-96 rounded-full bg-orange/15 blur-3xl" />
        <div className="container-site relative grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
          <div><span className="text-xs font-extrabold tracking-[.16em] text-orange uppercase">Formularz zgłoszeniowy</span><h2 className="mt-5 font-display text-4xl font-black leading-none tracking-[-.045em] md:text-6xl">Pierwszy krok do wielkiej przygody.</h2><p className="mt-6 text-lg leading-8 text-white/68">Wypełnij krótki formularz. Skontaktujemy się w ciągu 24 godzin, aby potwierdzić miejsce i ustalić szczegóły.</p>
            <div className="mt-9 space-y-4">{["Zapis na jeden lub wiele dni", "Bez zobowiązań przed potwierdzeniem", "Szybki kontakt z organizatorem"].map((item) => <div key={item} className="flex items-center gap-3"><span className="grid size-8 place-items-center rounded-full bg-orange text-white"><Icon name="check" className="size-4" /></span><span className="font-semibold text-white/82">{item}</span></div>)}</div>
            <div className="mt-10 border-t border-white/12 pt-8"><p className="text-sm text-white/50">Wolisz porozmawiać?</p><a href="tel:+48501568850" className="mt-2 block text-2xl font-black">501 568 850</a><a href="mailto:biuro@akademiaprzygody.com" className="mt-2 block text-white/72 underline decoration-orange underline-offset-4">biuro@akademiaprzygody.com</a></div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="bg-[#061426] pb-28 pt-14 text-white md:pb-14">
        <div className="container-site grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div><p className="font-black tracking-[.14em]">MISSION OFFLINE</p><p className="mt-1 text-xs tracking-[.2em] text-white/45 uppercase">Akademia Przygody</p><p className="mt-5 max-w-sm leading-7 text-white/52">Bez ekranów. Pełni ruchu, relacji, odkryć i przygód, które zostają na długo.</p></div>
          <div><p className="text-xs font-bold tracking-[.14em] text-white/38 uppercase">Kontakt</p><div className="mt-4 space-y-3"><a href="tel:+48501568850" className="flex items-center gap-3 text-white/72 hover:text-white"><Icon name="phone" className="size-4 text-orange" />501 568 850</a><a href="mailto:biuro@akademiaprzygody.com" className="flex items-center gap-3 break-all text-white/72 hover:text-white"><Icon name="mail" className="size-4 shrink-0 text-orange" />biuro@akademiaprzygody.com</a></div></div>
          <div><p className="text-xs font-bold tracking-[.14em] text-white/38 uppercase">Informacje</p><div className="mt-4 flex flex-col gap-3"><Link href="/polityka-prywatnosci" className="text-white/72 hover:text-white">Polityka prywatności</Link><Link href="/regulamin" className="text-white/72 hover:text-white">Regulamin</Link><a href="#start" className="text-white/72 hover:text-white">Wróć na górę ↑</a></div></div>
        </div>
        <div className="container-site mt-12 border-t border-white/10 pt-6 text-sm text-white/35">© {new Date().getFullYear()} Mission Offline. Wszystkie prawa zastrzeżone.</div>
      </footer>
    </main>
    <a href="#zapis" className="fixed bottom-4 left-4 right-4 z-40 rounded-xl bg-orange px-5 py-4 text-center text-sm font-extrabold text-white shadow-2xl shadow-orange/30 md:hidden">Zapisz dziecko</a>
  </>;
}
