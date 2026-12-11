import Sezione from "./components/Sezione";
import Timeline from "./components/Timeline";

export default function App() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <nav className="flex flex-wrap gap-x-5 gap-y-2 py-6 text-sm font-medium text-muted">
        <a href="#profilo" className="hover:text-ink">
          Profilo
        </a>
        <a href="#competenze" className="hover:text-ink">
          Competenze
        </a>
        <a href="#esperienza" className="hover:text-ink">
          Esperienza
        </a>
        <a href="#istruzione" className="hover:text-ink">
          Istruzione
        </a>
        <a href="#contatti" className="hover:text-ink">
          Contatti
        </a>
      </nav>
      <header className="pb-16 pt-10 sm:pt-20">
        <h1 className="font-display text-[clamp(4rem,16vw,11rem)] font-extrabold uppercase leading-[0.85] tracking-tight">
          Francesco
          <br />
          <span className="text-transparent [-webkit-text-stroke:2px_var(--color-ink)]">
            Blasi
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-xl leading-relaxed">
          Frontend developer junior a latina. abile in React e Tailwind CSS.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:f.blasi0703@gmail.com"
            className="rounded-full bg-cobalt px-6 py-3 font-semibold text-white transition hover:bg-ink"
          >
            Scrivimi
          </a>
          <a
            href="https://github.com/FrancescoBlasi"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border-2 border-ink px-6 py-3 font-semibold hover:bg-ink hover:text-paper"
          >
            GitHub
          </a>
        </div>
      </header>
      <Sezione id="profilo" titolo="Profilo">
        <p className="max-w-prose text-lg leading-relaxed">
          Studente di Ingegneria Informatica con esperienza pratica in React e
          Tailwind CSS. Lavoro con documentazione e team in inglese senza
          difficoltà. Cerco una posizione junior o uno stage come frontend
          developer per contribuire a progetti reali.
        </p>
      </Sezione>
      <Sezione id="competenze" titolo="Competenze">
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-medium">JavaScript (ES6+)</span>
          </li>
          <li className="flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-medium">HTML5</span>
          </li>
          <li className="flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-medium">React</span>
            <span className="text-sm text-muted">intermedio</span>
          </li>
          <li className="flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-medium">CSS e Tailwind CSS</span>
            <span className="text-sm text-muted">intermedio</span>
          </li>
          <li className="flex items-baseline justify-between border-b border-line pb-2">
            <span className="font-medium">Swift e Xcode</span>
            <span className="text-sm text-muted">base</span>
          </li>
        </ul>
        <p className="mt-6 text-muted">
          Inglese avanzato, anche tecnico, lavoro in team, risoluzione dei
          problemi.
        </p>
      </Sezione>
      <Sezione id="esperienza" titolo="Esperienza">
        <Timeline
          tappe={[
            {
              periodo: "2022 – oggi",
              titolo: "Istruttore di ginnastica",
              luogo: "Gymnova, Latina",
              descrizione:
                "Gestisco gruppi di età diverse e coordino gli assistenti come istruttore principale.",
            },
          ]}
        />
      </Sezione>
      <Sezione id="istruzione" titolo="Istruzione">
        <Timeline
          tappe={[
            {
              periodo: "2025 – oggi",
              titolo: "Laureando in Ingegneria Informatica",
              luogo: "Università Guglielmo Marconi",
              descrizione: "Iscritto a fine 2025.",
            },
            {
              periodo: "2019",
              titolo: "Diploma di liceo scientifico",
              luogo: "Liceo M. Ramadù, Cisterna di Latina",
              descrizione: "Liceo scientifico. Corsi di informatica extracurriculari.",
            },
          ]}
        />
      </Sezione>
      <Sezione id="attivita" titolo="Fuori dal codice">
        <ul className="max-w-prose space-y-4 leading-relaxed">
          <li>
            Atleta della nazionale di ginnastica aerobica dal 2017 al 2022: lì
            ho imparato a lavorare in squadra e a dividere le responsabilità.
          </li>
          <li>
            Appassionato di videogiochi, da cui è nato il mio interesse per la
            programmazione.
          </li>
        </ul>
      </Sezione>
      <Sezione id="contatti" titolo="Contatti">
        <p className="text-lg">Disponibile per stage e posizioni junior.</p>
        <a
          href="mailto:f.blasi0703@gmail.com"
          className="mt-3 inline-block font-display text-3xl font-semibold text-cobalt underline-offset-4 hover:underline sm:text-4xl"
        >
          f.blasi0703@gmail.com
        </a>
      </Sezione>
    </div>
  );
}
