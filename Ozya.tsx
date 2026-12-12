import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon, money } from './App'
import { AccountForm, Dashboard, Guests, Providers, Scenarios, useExtras } from './Espace'
import { Detaille } from './Detaille'
import { LoginForm, useCloud } from './Cloud'
import { choices, estimate, exportBudget, initialAnswers, stages, type Answers, type Overrides } from './ozya-budget'

const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-salmon px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-blush'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-clay/45 bg-white px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-paper'
const field = 'min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink hover:border-clay'
const heading = 'font-display font-extrabold tracking-[-.047em] text-ink'
const features = [
  { icon: 'wallet', title: 'Budget', note: 'Ajustez les montants au fil des devis.', path: '#espace' },
  { icon: 'users', title: 'Invités', note: 'Centralisez votre liste et les réponses.' },
  { icon: 'venue', title: 'Prestataires', note: 'Comparez les offres et vos contacts.' },
  { icon: 'calendar', title: 'Planning', note: 'Gardez le fil des tâches à faire.', path: '#espace/preparatifs' },
  { icon: 'chart', title: 'Plan de table', note: 'Répartissez vos invités par table.' },
]
const journey = [
  { title: 'Questionnaire', note: 'Décrivez votre réception, vos invités et vos envies.' },
  { title: 'Estimation', note: 'Découvrez une fourchette et le détail des postes.' },
  { title: 'Personnalisation', note: 'Ajustez les montants à mesure que vos devis arrivent.' },
  { title: 'Organisation', note: 'Retrouvez votre budget et les tâches à venir dans votre espace.' },
]
const advice = [
  { icon: 'wallet', topic: 'Budget', title: 'Par où commencer son budget ?', text: 'Fixez une enveloppe et choisissez ensemble vos trois priorités. Séparez les dépenses fixes, comme le lieu, de celles qui augmentent par invité, comme le repas. Gardez une marge pour les imprévus.' },
  { icon: 'users', topic: 'Invités', title: 'Construire sa première liste d’invités', text: 'Notez d’abord les personnes que vous souhaitez absolument inviter. Ajoutez ensuite les autres invités par foyer et comparez le total à la capacité du lieu et au coût du repas par personne.' },
  { icon: 'venue', topic: 'Réception', title: 'Les bonnes questions à poser au lieu', text: 'Demandez ce que couvre le prix : mobilier, personnel, nettoyage et heures supplémentaires. Vérifiez aussi les conditions d’annulation et la solution prévue si la météo change.' },
]
const starterTasks = [
  { id: 1, text: 'Faire une première estimation du budget', done: false },
  { id: 2, text: 'Préparer la liste des invités', done: false },
  { id: 3, text: 'Demander des devis pour la réception', done: false },
]

function Logo() {
  return <a href="#accueil" aria-label="OZYA.M, accueil" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-clay">
    <svg aria-hidden="true" width="45" height="32" viewBox="0 0 56 38" fill="none"><circle cx="19" cy="19" r="15.25" stroke="#FFA69E" strokeWidth="6.5" /><circle cx="37" cy="19" r="15.25" stroke="#FF7E6B" strokeWidth="6.5" /><path d="M19 3.75a15.25 15.25 0 0 1 13.8 8.8" stroke="#FFA69E" strokeWidth="6.5" /></svg>
    <span className="font-display text-[34px] leading-none font-extrabold tracking-[-.065em]">ozya<span className="text-blush">.</span>m</span>
  </a>
}

function Tag({ children, mint = false }: { children: ReactNode; mint?: boolean }) {
  return <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs leading-none font-extrabold tracking-[.09em] uppercase ${mint ? 'bg-mint text-ink' : 'bg-blush/30 text-clay-deep'}`}>{children}</span>
}

function Home({ titleRef }: { titleRef: React.RefObject<HTMLHeadingElement | null> }) {
  const [imageFailed, setImageFailed] = useState(false)
  const example = estimate(initialAnswers, {}, 8)
  const slices = [
    { title: 'Lieu et installation', amount: example.lines[0].amount, color: 'bg-clay' },
    { title: 'Repas et boissons', amount: example.lines[1].amount + example.lines[2].amount, color: 'bg-salmon' },
    { title: 'Autres postes et imprévus', amount: example.lines.slice(3).reduce((sum, line) => sum + line.amount, example.contingency), color: 'bg-mint' },
  ]
  const subtitle = `${heading} text-[clamp(1.95rem,3.7vw,3.25rem)] leading-[1.12]`
  return <>
    <section className="overflow-hidden bg-white">
      <div className="shell grid items-center gap-8 py-11 md:grid-cols-[1.05fr_1fr] md:gap-9 md:py-[66px] lg:gap-[64px] lg:py-[78px]">
        <div>
          <Tag><Icon name="calculator" size={15} /> Le budget mariage, simplement</Tag>
          <h1 ref={titleRef} tabIndex={-1} className={`${heading} mt-5 max-w-[620px] text-[clamp(2.55rem,4.45vw,4.6rem)] leading-[1.05]`}>Votre mariage commence par <span className="text-clay">une bonne estimation.</span></h1>
          <p className="mt-5 max-w-[485px] text-base leading-[1.7] text-muted sm:text-lg">Combien coûtera le mariage dont vous rêvez ? Décrivez-nous votre projet et découvrez une première estimation adaptée à votre nombre d’invités et à vos envies.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <a className={`${button} min-h-[52px]`} href="#simulateur">Estimer le budget de mon mariage <Icon className="shrink-0" name="arrow" size={17} /></a>
            <a className={secondary} href="#le-projet">Découvrir OZYA.M</a>
          </div>
          <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-sm font-medium text-muted"><span className="grid size-6 place-items-center rounded-full bg-mint text-ink"><Icon name="check" size={15} /></span> Gratuit <span aria-hidden="true">·</span> Sans inscription <span aria-hidden="true">·</span> Environ 3 minutes</p>
        </div>
        <figure className="relative isolate overflow-hidden rounded-3xl border border-line bg-paper p-4 sm:p-8 lg:p-10" aria-labelledby="preview-label">
          <div aria-hidden="true" className="pointer-events-none absolute -top-28 -right-24 -z-10 size-72 rounded-full border-[28px] border-blush/40" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-18 -z-10 size-50 rounded-full border-[22px] border-blush/30" />
          <figcaption id="preview-label" className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-[.13em] text-clay-deep uppercase"><span className="size-2 rounded-full bg-clay" /> Aperçu du simulateur</figcaption>
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_14px_38px_#8c5e5817]">
            <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-5"><span className="flex items-center gap-2 text-sm font-bold"><Icon className="shrink-0 text-clay-deep" name="wallet" size={19} /> Budget mariage</span><span className="rounded-full bg-mint px-2.5 py-1 text-xs font-bold">Exemple</span></div>
            <div className="p-4 sm:p-5">
              <div className="rounded-xl bg-paper px-4 py-3.5">
                <p className="text-sm font-medium text-muted">Estimation pour {initialAnswers.guests} invités</p>
                <p className={`${heading} mt-1 text-[clamp(2.2rem,4vw,3.15rem)] leading-tight`}>{money(example.total)}</p>
                <p className="mt-1.5 text-sm font-medium text-muted">Fourchette : {money(example.min)} à {money(example.max)}</p>
              </div>
              <p className="mt-4 text-sm font-bold">Répartition du budget</p>
              <div aria-hidden="true" className="mt-2.5 flex h-2.5 overflow-hidden rounded-full">{slices.map(slice => <span key={slice.title} className={slice.color} style={{ width: `${100 * slice.amount / example.total}%` }} />)}</div>
              <dl className="mt-3 grid gap-2 text-sm">{slices.map(slice => <div key={slice.title} className="flex items-baseline justify-between gap-2"><dt className="flex items-baseline gap-2 text-muted"><span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${slice.color}`} />{slice.title}</dt><dd className="shrink-0 font-bold tabular-nums">{money(slice.amount)}</dd></div>)}</dl>
            </div>
          </div>
        </figure>
      </div>
    </section>
    <section id="le-projet" className="scroll-mt-5 border-y border-line bg-paper py-10 md:py-13">
      <div className="shell flex flex-wrap items-center justify-between gap-5">
        <div className="max-w-[700px]">
          <p className="text-xs font-extrabold tracking-[.15em] text-clay-deep uppercase">01 / Le simulateur de budget</p>
          <h2 className={`${subtitle} mt-2.5`}>Un budget clair, même sans devis.</h2>
          <p className="mt-3 max-w-[610px] text-base leading-relaxed text-muted">Lieu, repas, boissons, prestataires, fait-maison : indiquez ce que vous imaginez. OZYA.M estime chaque poste pour vous aider à faire vos premiers choix.</p>
        </div>
        <a href="#simulateur" className={secondary}>Essayer le simulateur <Icon name="arrow" size={17} /></a>
      </div>
    </section>
    <section className="bg-white py-12 md:py-16">
      <div className="shell">
        <p className="text-xs font-extrabold tracking-[.15em] text-clay-deep uppercase">02 / Les outils d’organisation</p>
        <h2 className={`${subtitle} mt-2.5`}>Vos préparatifs, au même endroit.</h2>
        <p className="mt-3 text-base leading-relaxed text-muted">Un espace à part pour passer de l’estimation aux préparatifs.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {features.map((item, index) => <article key={item.title} className="flex flex-col items-start rounded-2xl border border-line p-4">
            <span className={`grid size-10 place-items-center rounded-xl ${index === 0 || index === 3 ? 'bg-mint/70' : 'bg-paper text-clay-deep'}`}><Icon name={item.icon} size={20} /></span>
            <h3 className={`${heading} mt-3 text-lg`}>{item.title}</h3><p className="mt-1.5 grow text-sm leading-relaxed text-muted">{item.note}</p>
            {item.path ? <a href={item.path} className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-clay-deep hover:underline">Ouvrir <span className="sr-only">{item.title}</span><Icon name="arrow" size={15} /></a> : <span className="mt-3 rounded-full bg-paper px-2.5 py-1 text-xs font-bold text-clay-deep">À venir</span>}
          </article>)}
        </div>
      </div>
    </section>
    <section className="shell pb-12 md:pb-16">
      <div className="grid items-stretch overflow-hidden rounded-2xl border border-line bg-paper md:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
          <p className="text-xs font-extrabold tracking-[.15em] text-clay-deep uppercase">03 / Notre promesse</p>
          <h2 className={`${subtitle} mt-2.5`}>Un beau mariage ne dépend pas uniquement de son budget.</h2>
          <p className="mt-3 max-w-[475px] text-base leading-relaxed text-muted">Un repas en petit comité ou une grande fête : l’important, c’est de choisir ce qui compte pour vous deux. Une estimation vous aide à décider où mettre votre temps et votre argent.</p>
        </div>
        {imageFailed ? <div className="grid min-h-48 place-items-center bg-blush/30 text-clay-deep" role="img" aria-label="Illustration de deux alliances"><Icon name="rings" size={68} /></div> : <img className="h-full min-h-48 w-full object-cover" src={`${import.meta.env.BASE_URL}ozya-table.webp`} alt="Une table de réception ensoleillée dans une cour, avec des invités en arrière-plan" loading="lazy" onError={() => setImageFailed(true)} />}
      </div>
    </section>
    <section id="comment-ca-marche" className="scroll-mt-5 border-y border-line bg-paper py-11 md:py-15">
      <div className="shell">
        <p className="text-xs font-extrabold tracking-[.15em] text-clay-deep uppercase">04 / De la première idée au jour J</p>
        <h2 className={`${subtitle} mt-2.5`}>Comment ça marche ?</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((item, index) => <li key={item.title} className="border-t border-line pt-4"><span className="inline-grid size-9 place-items-center rounded-lg bg-mint text-sm font-extrabold">0{index + 1}</span><h3 className={`${heading} mt-2.5 text-xl`}>{item.title}</h3><p className="mt-1.5 text-sm leading-relaxed text-muted">{item.note}</p></li>)}
        </ol>
      </div>
    </section>
    <section id="conseils" className="scroll-mt-5 bg-white py-11 md:py-15">
      <div className="shell">
        <p className="text-xs font-extrabold tracking-[.15em] text-clay-deep uppercase">05 / Conseils et ressources</p>
        <h2 className={`${subtitle} mt-2.5`}>Des repères pour bien démarrer.</h2>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-3">{advice.map(item => <details key={item.title} className="group rounded-2xl border border-line bg-white">
          <summary className="flex min-h-24 cursor-pointer list-none items-center gap-3 rounded-2xl p-4"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-paper text-clay-deep"><Icon name={item.icon} size={19} /></span><span className="flex-1"><span className="block text-sm font-medium text-muted">{item.topic}</span><span className="mt-0.5 block text-sm font-bold">{item.title}</span></span><Icon name="down" size={17} className="shrink-0 text-clay-deep group-open:rotate-180" /></summary>
          <p className="px-4 pb-4 text-sm leading-relaxed text-muted">{item.text}</p>
        </details>)}</div>
      </div>
    </section>
    <section className="bg-white pb-12 md:pb-16">
      <div className="shell rounded-2xl border border-line bg-paper px-5 py-8 text-center sm:p-10">
        <h2 className={subtitle}>Et si on commençait à organiser votre mariage ?</h2>
        <p className="mt-3 text-base text-muted">Quelques réponses suffisent pour poser les bases de votre budget.</p>
        <a href="#simulateur" className={`${button} mt-5`}>Commencer gratuitement <Icon name="arrow" size={17} /></a>
      </div>
    </section>
  </>
}

function OptionGroup({ id, title, values, selected, onSelect }: { id: string; title: string; values: readonly { label: string; note?: string }[]; selected: number; onSelect: (value: number) => void }) {
  return <fieldset>
    <legend className="mb-2.5 text-base font-bold">{title}</legend>
    <div className="grid gap-2.5 sm:grid-cols-3">{values.map((option, i) => <label key={option.label} className="cursor-pointer">
      <input type="radio" name={id} checked={selected === i} onChange={() => onSelect(i)} className="peer sr-only" />
      <span className="flex h-full min-h-15 gap-2.5 rounded-2xl border border-line bg-white p-3 text-sm hover:border-clay peer-checked:border-clay peer-checked:bg-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay">
        <span aria-hidden="true" className={`mt-0.5 size-4 shrink-0 rounded-full border border-clay ${selected === i ? 'bg-clay shadow-[inset_0_0_0_3px_#fff7f8]' : 'bg-white'}`} />
        <span><strong className="block">{option.label}</strong>{option.note && <span className="mt-1 block text-muted">{option.note}</span>}</span>
      </span>
    </label>)}</div>
  </fieldset>
}

function NumberInput({ label, value, onChange, max = 1000000, suffix }: { label: string; value: number | null; onChange: (value: number | null) => void; max?: number; suffix: string }) {
  return <label className="grid min-w-0 gap-1.5 text-sm font-bold">{label}
    <span className="relative block"><input className={`${field} no-spinner pr-9 font-medium`} value={value ?? ''} type="number" min={0} max={max} inputMode="numeric" onChange={event => onChange(event.currentTarget.value === '' ? null : Math.min(max, Math.max(0, Math.round(event.currentTarget.valueAsNumber || 0))))} /><span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 grid items-center text-muted">{suffix}</span></span>
  </label>
}

function Summary({ result, count, margin }: { result: ReturnType<typeof estimate>; count: number; margin: number }) {
  return <aside className="panel overflow-hidden">
    <div className="bg-mint/65 p-5 sm:p-6">
      <p className="flex items-center gap-2 text-sm font-bold"><Icon name="wallet" size={20} /> Budget estimé</p>
      <output aria-live="polite" className={`${heading} mt-1 block break-words text-[clamp(2.2rem,4vw,3.5rem)] leading-tight`}>{money(result.total)}</output>
      <p className="mt-1 text-sm text-clay-deep">{money(result.total / count)} par personne · {count} {count === 1 ? 'invité' : 'invités'}</p>
    </div>
    <div className="p-5 sm:p-6">
      <p className="text-sm font-bold">Répartition des dépenses</p>
      <div aria-hidden="true" className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-paper">{result.lines.filter(line => line.amount > 0).map(line => <span key={line.id} style={{ width: `${line.amount / result.subtotal * 100}%`, backgroundColor: line.color }} />)}</div>
      <dl className="mt-4 grid gap-2.5 text-sm">{result.lines.filter(line => line.amount > 0).map(line => <div className="flex justify-between gap-2" key={line.id}><dt className="flex items-baseline gap-2 text-muted"><span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: line.color }} />{line.label}</dt><dd className="shrink-0 font-bold tabular-nums">{money(line.amount)}</dd></div>)}<div className="flex justify-between gap-2 border-t border-line pt-2.5"><dt className="text-muted">Imprévus ({margin} %)</dt><dd className="shrink-0 font-bold">{money(result.contingency)}</dd></div></dl>
    </div>
  </aside>
}

function Ozya() {
  const [hash, setHash] = useState(window.location.hash)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(initialAnswers)
  const [guestInput, setGuestInput] = useState<number | ''>(initialAnswers.guests)
  const [overrides, setOverrides] = useState<Overrides>({})
  const [margin, setMargin] = useState<number | null>(8)
  const [target, setTarget] = useState<number | null>(null)
  const [hasBudget, setHasBudget] = useState(false)
  const [tasks, setTasks] = useState(starterTasks)
  const extras = useExtras()
  const nextTask = useRef(4)
  const [taskDraft, setTaskDraft] = useState('')
  const pageTitle = useRef<HTMLHeadingElement>(null)
  const stepTitle = useRef<HTMLHeadingElement>(null)
  const lastPage = useRef('')
  const page = hash === '#simulateur' ? 'simulateur' : hash === '#simulateur-detaille' ? 'detaille' : hash === '#connexion' ? 'connexion' : hash === '#compte' ? 'compte' : hash.startsWith('#espace') ? 'espace' : 'accueil'
  const prep = hash === '#espace/preparatifs'
  const tab = hash.startsWith('#espace/') && !prep ? hash.slice(8) : ''
  const result = estimate(answers, overrides, margin ?? 0)
  const finished = step === stages.length
  const done = tasks.filter(task => task.done).length
  const saveBudget = () => {
    if (!hasBudget) setTasks(current => current.map(task => task.id === 1 ? { ...task, done: true } : task))
    setHasBudget(true)
  }

  const cloud = useCloud({ answers, overrides, margin, target, hasBudget, tasks, guests: extras.guests, providers: extras.providers, couple: extras.couple }, s => {
    setAnswers(s.answers); setGuestInput(s.answers.guests); setOverrides(s.overrides); setMargin(s.margin); setTarget(s.target); setHasBudget(s.hasBudget)
    setTasks(s.tasks); nextTask.current = Math.max(4, ...s.tasks.map(task => task.id + 1)); extras.setGuests(s.guests); extras.setProviders(s.providers); extras.setCouple(s.couple)
  })

  useEffect(() => {
    const update = () => setHash(window.location.hash)
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useEffect(() => {
    document.title = page === 'simulateur' || page === 'detaille' ? 'Simulateur de budget · OZYA.M' : page === 'espace' || page === 'connexion' || page === 'compte' ? 'Mon espace mariage · OZYA.M' : 'OZYA.M — Votre budget mariage'
    document.documentElement.lang = 'fr'
    if (['#comment-ca-marche', '#conseils', '#le-projet'].includes(hash)) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (lastPage.current && lastPage.current !== page) {
      window.scrollTo(0, 0)
      pageTitle.current?.focus({ preventScroll: true })
    } else if (page === 'accueil' && hash === '#accueil') window.scrollTo(0, 0)
    lastPage.current = page
  }, [page, hash])

  function changeStep(next: number) {
    if (guestInput === '') setGuestInput(answers.guests)
    setStep(next)
    if (next === stages.length) saveBudget()
    requestAnimationFrame(() => stepTitle.current?.focus())
  }

  function group(id: Exclude<keyof Answers, 'guests' | 'region'>, title: string) {
    return <OptionGroup id={id} title={title} values={choices[id]} selected={answers[id]} onSelect={index => setAnswers(current => ({ ...current, [id]: index }))} />
  }

  const nav = [{ id: 'comment-ca-marche', label: 'Comment ça marche ?' }, { id: 'simulateur', label: 'Le simulateur' }, { id: 'conseils', label: 'Nos conseils' }]

  return <>
    <header className="border-b border-line bg-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-3 py-2 md:min-h-[77px] md:flex-nowrap">
        <Logo />
        <nav aria-label="Navigation principale" className="order-last flex w-full flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 lg:order-0 lg:w-auto lg:gap-x-8">
          {nav.map(item => <a key={item.id} href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined} className={`relative inline-flex min-h-11 items-center text-sm hover:text-ink ${page === item.id ? 'font-bold text-ink after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:rounded-full after:bg-salmon' : 'font-medium text-muted'}`}>{item.label}</a>)}
        </nav>
        <div className="flex flex-wrap items-center gap-x-3">
          <a href={page === 'espace' ? '#espace' : '#connexion'} aria-current={page === 'espace' || page === 'connexion' ? 'page' : undefined} className="inline-flex min-h-11 items-center text-sm font-bold text-clay-deep hover:underline">{page === 'espace' ? 'Mon espace' : 'Se connecter'}</a>
          {cloud.user && <button type="button" onClick={cloud.signOut} className="inline-flex min-h-11 items-center text-sm font-bold text-clay-deep hover:underline">Se déconnecter</button>}
          <a href="#simulateur" className={`${button} min-h-11 px-4`}>Commencer gratuitement <Icon name="arrow" size={16} /></a>
        </div>
      </div>
    </header>

    <main>
      {page === 'accueil' && <Home titleRef={pageTitle} />}
      {page === 'connexion' && <section className="shell min-h-[65vh] py-12 sm:py-16">
        <div className="panel mx-auto max-w-lg p-6 sm:p-8">
          <Tag mint>Espace de démonstration</Tag>
          <h1 ref={pageTitle} tabIndex={-1} className={`${heading} mt-3 text-3xl sm:text-4xl`}>Accéder à mon espace</h1>
          <p className="mt-3 text-base leading-relaxed text-muted">Aucun compte n’est nécessaire pour essayer le prototype. Vous retrouverez les données de votre session en cours, jusqu’au rechargement de la page.</p>
          {cloud.enabled ? <LoginForm cloud={cloud} /> : <a href="#espace" className={`${button} mt-5`}>Ouvrir mon espace <Icon name="arrow" size={17} /></a>}
        </div>
      </section>}
      {page === 'compte' && <section className="shell min-h-[65vh] py-12 sm:py-16"><div className="panel mx-auto max-w-lg p-6 sm:p-8"><Tag mint>Gratuit</Tag><h1 ref={pageTitle} tabIndex={-1} className={`${heading} mt-3 text-3xl sm:text-4xl`}>Créer mon espace</h1><p className="mt-3 text-base text-muted">Retrouvez votre estimation, vos invités et vos prestataires au même endroit.</p><AccountForm couple={extras.couple} onSave={extras.setCouple} cloud={cloud} /></div></section>}
      {page === 'detaille' && <Detaille titleRef={pageTitle} onApply={(g, o, m) => { setAnswers(a => ({ ...a, guests: g })); setGuestInput(g); setOverrides(o); setMargin(m); saveBudget(); window.location.hash = '#espace' }} />}
      {page === 'simulateur' && <section className="shell min-h-[70vh] py-9 sm:py-12">
        <Tag mint><Icon name="calculator" size={15} /> Simulateur gratuit</Tag>
        <h1 className={`${heading} mt-3 text-[clamp(2.3rem,5vw,4.1rem)] leading-tight`} ref={pageTitle} tabIndex={-1}>Estimez le coût de votre mariage</h1>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">Indiquez vos envies, pas vos tarifs. Nous construisons une première estimation à partir de vos réponses.</p>
        <p className="mt-3 text-sm text-muted">Vous préférez plus de précision (vin d’honneur, soirée, prestataires) ? <a className="font-bold text-clay-deep underline" href="#simulateur-detaille">Essayer le simulateur détaillé</a></p>
        <div className="mt-7 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(290px,1fr)]">
          <div className="panel p-4 sm:p-7">
            <nav aria-label="Étapes du simulateur" className="mb-6">
              <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">{stages.map((item, index) => <li key={item}><button type="button" aria-current={step === index ? 'step' : undefined} onClick={() => changeStep(index)} className={`flex min-h-12 w-full items-center gap-1.5 rounded-xl px-2 text-left text-sm font-bold hover:bg-blush/30 ${step === index ? 'bg-blush/35 text-ink' : 'text-muted'}`}><span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs ${index < step ? 'bg-mint text-ink' : 'bg-paper text-clay-deep'}`}>{index < step ? <Icon name="check" size={13} /> : index + 1}</span>{item}</button></li>)}</ol>
              <progress aria-label="Progression du questionnaire" className="oz-progress mt-3 block" value={Math.min(step + 1, 5)} max={5} />
            </nav>
            {!finished ? <>
              <p className="text-xs font-extrabold tracking-widest text-clay uppercase">Étape {step + 1} sur {stages.length}</p>
              <h2 ref={stepTitle} tabIndex={-1} className={`${heading} mt-1 text-2xl sm:text-3xl`}>{['Commençons par les invités', 'Où aura lieu la réception ?', 'Que servirez-vous à vos invités ?', 'Quel niveau de prestations imaginez-vous ?'][step]}</h2>
              <div className="mt-5 grid gap-5">
                {step === 0 && <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-paper p-3.5">
                    <label htmlFor="oz-guests" className="grid text-sm font-bold">Nombre d’invités <span className="font-normal text-muted">Adultes et enfants, vous compris.</span></label>
                    <div className="flex items-center rounded-xl border border-line bg-white">
                      <button type="button" className="grid size-11 place-items-center rounded-l-xl hover:bg-blush/40 disabled:opacity-50" disabled={answers.guests <= 1} aria-label="Retirer un invité" onClick={() => { setGuestInput(answers.guests - 1); setAnswers({ ...answers, guests: answers.guests - 1 }) }}><Icon name="minus" size={16} /></button>
                      <input id="oz-guests" type="number" inputMode="numeric" min={1} max={1000} value={guestInput} onChange={event => { const value = event.currentTarget.value; const next = Math.max(1, Math.min(1000, Math.round(Number(value)))); setGuestInput(value === '' ? '' : next); if (value !== '') setAnswers({ ...answers, guests: next }) }} onBlur={() => { if (guestInput === '') setGuestInput(answers.guests) }} className="no-spinner h-11 w-[4.25rem] border-x border-line bg-white text-center font-bold" />
                      <button type="button" className="grid size-11 place-items-center rounded-r-xl hover:bg-blush/40 disabled:opacity-50" disabled={answers.guests >= 1000} aria-label="Ajouter un invité" onClick={() => { setGuestInput(answers.guests + 1); setAnswers({ ...answers, guests: answers.guests + 1 }) }}><Icon name="plus" size={16} /></button>
                    </div>
                  </div>{group('format', 'Quel format vous ressemble ?')}
                </>}
                {step === 1 && <>{group('venue', 'Type de lieu')}<label className="grid gap-2 text-sm font-bold">Région<select className={`${field} font-medium`} value={answers.region} onChange={event => setAnswers({ ...answers, region: Number(event.currentTarget.value) })}>{choices.region.map((option, i) => <option key={option.label} value={i}>{option.label}</option>)}</select></label></>}
                {step === 2 && <>{group('vin', 'Vin d’honneur')}{group('meal', 'Formule de repas')}{group('drinks', 'Formule de boissons')}</>}
                {step === 3 && <>{group('service', 'Photo, musique, tenues et décoration')}{group('diy', 'Quelle place pour le fait-maison ?')}</>}
              </div>
            </> : <>
              <Tag mint><Icon name="check" size={15} /> Estimation prête</Tag>
              <h2 ref={stepTitle} tabIndex={-1} className={`${heading} mt-2 text-3xl`}>Votre première estimation</h2>
              <p className="mt-3 text-base text-muted">Prévoyez <strong className="text-ink">{money(result.min)} à {money(result.max)}</strong>, marge comprise. Cette fourchette applique une variation de ±15 % aux postes sans devis : ce n’est pas un prix garanti.</p>
              <div className="mt-5 rounded-2xl bg-paper p-4 text-sm leading-relaxed text-muted">
                <h3 className="mb-2 flex items-center gap-2 font-bold text-ink"><Icon name="spark" size={18} /> Des pistes pour votre mariage</h3>
                <ul className="ml-4 list-disc space-y-1.5">
                  {answers.venue === 2 ? <li>Demandez au restaurant si la privatisation, le service et les boissons sont inclus.</li> : <li>Vérifiez si le lieu fournit le mobilier, la vaisselle et le nettoyage avant de comparer les devis.</li>}
                  {answers.meal !== 0 ? <li>Si le repas pèse trop dans le budget, comparez votre formule à un buffet.</li> : <li>Pour le buffet, vérifiez la quantité prévue par personne et les frais de service.</li>}
                  {answers.diy > 0 ? <li>Chiffrez le matériel et le temps nécessaires avant de vous engager dans le fait-maison.</li> : <li>Une partie de la papeterie faite maison peut réduire le budget sans tout prendre en charge.</li>}
                </ul>
              </div>
              <Scenarios answers={answers} overrides={overrides} margin={margin ?? 0} />
            </>}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              {step > 0 ? <button type="button" className={secondary} onClick={() => changeStep(step - 1)}><Icon name="back" size={16} /> Précédent</button> : <a href="#accueil" className={secondary}><Icon name="back" size={16} /> Accueil</a>}
              {finished ? <a href="#espace" className={button}>Personnaliser dans mon espace <Icon name="arrow" size={16} /></a> : <button type="button" className={button} onClick={() => changeStep(step + 1)}>{step === stages.length - 1 ? 'Voir mon estimation' : 'Continuer'} <Icon name="arrow" size={16} /></button>}
            </div>
          </div>
          {finished ? <Summary result={result} count={answers.guests} margin={margin ?? 0} /> : <aside className="panel bg-mint/35 p-5 sm:p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-mint text-ink"><Icon name="spark" size={22} /></span><h2 className={`${heading} mt-3 text-xl`}>Pas besoin d’avoir de devis</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{['Le nombre d’invités influence avant tout le coût du repas et des boissons. Une approximation suffit pour commencer.', 'Le lieu et la région aident à ajuster les tarifs de départ. Ils restent des hypothèses, pas des prix du marché.', 'Choisissez la formule que vous imaginez. Dans votre espace, vous pourrez remplacer le total par votre devis.', 'Le fait-maison réduit uniquement le budget décoration et papeterie dans cette estimation.'][step]}</p>
          </aside>}
        </div>
      </section>}

      {page === 'espace' && <section className="shell min-h-[70vh] py-9 sm:py-12">
        <Tag mint><Icon name="rings" size={16} /> Votre espace mariage</Tag>
        <h1 ref={pageTitle} tabIndex={-1} className={`${heading} mt-3 text-[clamp(2.3rem,5vw,4.1rem)] leading-tight`}>Mon espace mariage</h1>
        <p className="mt-2 text-base text-muted">Plan de table, jour J, ressources et paramètres arrivent bientôt. Retrouvez votre budget et vos préparatifs. {cloud.enabled ? (cloud.user ? `Compte connecté : ${cloud.status === 'error' ? 'enregistrement impossible, vérifiez votre connexion.' : cloud.status === 'saving' ? 'enregistrement…' : 'modifications enregistrées automatiquement.'}` : 'Connectez-vous pour conserver votre projet.') : 'Vos données restent sur cette page jusqu’à son rechargement.'}</p>
        <nav aria-label="Sections de mon espace" className="mt-5 flex flex-wrap gap-2">
          <a className={tab === 'tableau' ? button : secondary} href="#espace/tableau"><Icon name="chart" size={17} /> Tableau de bord</a>
          <a className={!prep && !tab ? button : secondary} href="#espace" aria-current={!prep && !tab ? 'page' : undefined}><Icon name="wallet" size={17} /> Mon budget</a>
          <a className={tab === 'invites' ? button : secondary} href="#espace/invites"><Icon name="users" size={17} /> Mes invités</a>
          <a className={tab === 'prestataires' ? button : secondary} href="#espace/prestataires"><Icon name="venue" size={17} /> Mes prestataires</a>
          <a className={prep ? button : secondary} href="#espace/preparatifs" aria-current={prep ? 'page' : undefined}><Icon name="calendar" size={17} /> Mes préparatifs</a>
        </nav>
        {tab === 'tableau' ? <Dashboard couple={extras.couple} total={result.total} target={target} tasks={tasks} guests={extras.guests} providers={extras.providers} /> : tab === 'invites' ? <Guests guests={extras.guests} setGuests={extras.setGuests} /> : tab === 'prestataires' ? <Providers providers={extras.providers} setProviders={extras.setProviders} /> : prep ? <div className="panel mt-5 max-w-3xl p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2"><h2 className={`${heading} text-2xl`}>Ma liste de tâches</h2><span className="rounded-full bg-mint px-3 py-1.5 text-sm font-bold">{done}/{tasks.length} terminées</span></div>
          <progress className="oz-progress mt-3 block" aria-label="Tâches terminées" max={tasks.length || 1} value={done} />
          <form className="mt-4 flex flex-wrap items-end gap-2.5" onSubmit={event => { event.preventDefault(); const text = taskDraft.trim(); if (text) { const id = nextTask.current++; setTasks(items => [...items, { id, text, done: false }]); setTaskDraft('') } }}>
            <label className="grid min-w-0 flex-1 basis-48 gap-1.5 text-sm font-bold">Nouvelle tâche<input className={field} maxLength={100} placeholder="Ex. : appeler le traiteur" value={taskDraft} onChange={event => setTaskDraft(event.currentTarget.value)} required /></label>
            <button className={button} type="submit"><Icon name="plus" size={16} /> Ajouter</button>
          </form>
          {tasks.length ? <ul className="mt-4 divide-y divide-line">{tasks.map(task => <li key={task.id} className="flex min-w-0 items-center gap-2.5 py-1"><label className="flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-3 break-words py-2 text-sm font-medium"><input className="size-5 shrink-0 accent-clay" type="checkbox" checked={task.done} onChange={event => { const checked = event.currentTarget.checked; setTasks(items => items.map(item => item.id === task.id ? { ...item, done: checked } : item)) }} /><span className={task.done ? 'break-all text-muted line-through' : 'break-all'}>{task.text}</span></label><button className="min-h-11 shrink-0 rounded-lg px-2 text-sm font-bold text-clay-deep hover:bg-paper" aria-label={`Supprimer : ${task.text}`} onClick={() => setTasks(items => items.filter(item => item.id !== task.id))}>Supprimer</button></li>)}</ul> : <p className="mt-4 text-sm text-muted">Votre liste est vide. Ajoutez votre prochaine tâche.</p>}
        </div> : !hasBudget ? <div className="panel mt-5 max-w-3xl p-6 sm:p-8"><span className="grid size-12 place-items-center rounded-xl bg-mint"><Icon name="wallet" size={23} /></span><h2 className={`${heading} mt-4 text-2xl`}>Votre budget commence ici</h2><p className="mt-2 max-w-lg text-base text-muted">Terminez le questionnaire pour obtenir une estimation, puis modifiez chaque poste au fur et à mesure que vos devis arrivent.</p><a className={`${button} mt-5`} href="#simulateur">Ouvrir le simulateur <Icon name="arrow" size={17} /></a></div> :
          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(290px,1fr)]">
            <div className="panel p-5 sm:p-7">
              <h2 className={`${heading} text-2xl`}>Personnalisez votre budget</h2><p className="mt-2 text-sm leading-relaxed text-muted">Saisissez les montants TTC de vos devis. Un champ vide reprend l’estimation ; saisissez 0 si le poste est déjà compris ailleurs.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {result.lines.map(line => <div key={line.id} className="rounded-2xl border border-line bg-paper p-3"><NumberInput label={line.label} value={overrides[line.id] ?? null} suffix="€" onChange={value => setOverrides(current => ({ ...current, [line.id]: value ?? undefined }))} /><p className="mt-1.5 text-sm text-muted">Montant utilisé : {money(line.amount)}</p></div>)}
                <NumberInput label="Marge pour imprévus" value={margin} onChange={setMargin} suffix="%" max={100} />
                <NumberInput label="Budget maximum (facultatif)" value={target} onChange={setTarget} suffix="€" />
              </div>
              {target !== null && <p aria-live="polite" className={`mt-4 rounded-xl px-4 py-3 text-sm font-bold ${target >= result.total ? 'bg-mint' : 'bg-blush/50'}`}>{target >= result.total ? `Il vous reste ${money(target - result.total)} sur le budget prévu.` : `Votre estimation dépasse votre budget de ${money(result.total - target)}.`}</p>}
              <div className="mt-5 flex flex-wrap gap-2.5"><button type="button" className={button} onClick={() => exportBudget(answers, result, target)}><Icon name="download" size={17} /> Télécharger le CSV</button><a className={secondary} href="#simulateur" onClick={() => setStep(0)}>Modifier mes réponses</a><a className={secondary} href="#compte">Créer mon compte</a></div>
            </div>
            <Summary result={result} count={answers.guests} margin={margin ?? 0} />
          </div>}
      </section>}
    </main>
    <footer className="border-t border-line bg-white">
      <div className="shell flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4"><Logo /><p className="text-sm text-muted">OZYA.M · Le wedding planner gratuit.</p><a href="#comment-ca-marche" className="inline-flex min-h-11 items-center text-sm font-bold text-clay-deep hover:underline">Comment ça marche <Icon name="arrow" className="ml-2" size={16} /></a></div>
    </footer>
  </>
}

export default Ozya
