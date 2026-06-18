const questions = [
  { question: "Czy mogę zapisać dziecko tylko na jeden dzień?", answer: "Tak. Można wybrać jeden dzień, kilka wybranych dni albo dłuższy cykl warsztatów — zależnie od potrzeb rodziny i dostępności miejsc." },
  { question: "Czy dziecko musi znać język angielski?", answer: "Nie. Angielski pojawia się naturalnie w grach, zadaniach i codziennych sytuacjach. Aktywności są prowadzone tak, aby każde dziecko mogło w nich swobodnie uczestniczyć." },
  { question: "Jak wygląda typowy dzień?", answer: "Dzień łączy aktywność ruchową, wyzwania zespołowe, zadania kreatywne i elementy angielskiego w praktyce. Konkretne misje zmieniają się, dzięki czemu każdy dzień przynosi coś nowego." },
  { question: "Czy zajęcia są dopasowane do wieku dzieci?", answer: "Tak. Poziom trudności zadań i sposób pracy są dostosowywane do wieku oraz możliwości uczestników, tak aby wyzwania były angażujące i bezpieczne." },
  { question: "Co dziecko powinno zabrać ze sobą?", answer: "Szczegółową listę organizacyjną prześlemy po potwierdzeniu zapisu. Warto przygotować wygodny strój odpowiedni do aktywności i pogody." },
  { question: "Kiedy otrzymam potwierdzenie miejsca?", answer: "Po wysłaniu formularza skontaktujemy się w ciągu 24 godzin, aby potwierdzić dostępność, termin oraz wszystkie szczegóły organizacyjne." },
];

export function FAQ() {
  return <section id="faq" className="bg-white py-20 md:py-28">
    <div className="container-site grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
      <div><span className="eyebrow">FAQ</span><h2 className="display-title mt-5 text-4xl md:text-5xl">Rodzice pytają. My odpowiadamy.</h2><p className="mt-6 max-w-md text-lg leading-8 text-ink/70">Najważniejsze informacje przed zapisem. Jeśli nie ma tu Twojego pytania, zadzwoń lub napisz — chętnie pomożemy.</p></div>
      <div className="divide-y divide-navy/10 border-y border-navy/10">
        {questions.map((item, index) => <details key={item.question} className="group py-1" open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-bold text-navy marker:content-none">{item.question}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-sky-soft text-xl font-normal text-navy transition group-open:rotate-45">+</span></summary>
          <p className="max-w-2xl pb-6 pr-12 leading-7 text-ink/70">{item.answer}</p>
        </details>)}
      </div>
    </div>
  </section>;
}
