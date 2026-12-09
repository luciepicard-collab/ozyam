import { useRef, useState, type ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  rings: <><ellipse cx="9" cy="13" rx="6" ry="7" transform="rotate(-27 9 13)" /><ellipse cx="15" cy="13" rx="6" ry="7" transform="rotate(27 15 13)" /></>,
  calculator: <><rect x="5" y="2.5" width="14" height="19" rx="2" /><path d="M8 7h8m-8 5h1m3 0h1m3 0h.1M8 16h1m3 0h1m3 0h.1" /></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  back: <path d="M20 12H5m6-6-6 6 6 6" />,
  down: <path d="m6 9 6 6 6-6" />,
  users: <><circle cx="9" cy="7" r="3" /><path d="M3 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2" /></>,
  venue: <><path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-6h4v6" /></>,
  spark: <path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z" />,
  chart: <><path d="M12 3a9 9 0 1 0 9 9h-9z" /><path d="M15 3.5A8 8 0 0 1 20.5 9H15z" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M5 12h14m-7-7v14" />,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18" /></>,
  wallet: <><path d="M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7m19 7h-5" /></>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />,
}

export function Icon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}

function Ornament({ className = '' }: { className?: string }) {
  return <svg aria-hidden="true" className={className} width="53" height="19" viewBox="0 0 53 19" fill="none"><path d="M0 9.5h17m19 0h17M26.5 1C26.5 6 23 9.5 18 9.5c5 0 8.5 3.5 8.5 8.5 0-5 3.5-8.5 8.5-8.5-5 0-8.5-3.5-8.5-8.5Z" stroke="currentColor" /></svg>
}

const steps = [
  { label: 'Les essentiels', icon: 'users', title: 'Parlons de votre mariage', intro: 'Commençons par les grandes lignes de votre journée.' },
  { label: 'La réception', icon: 'venue', title: 'Imaginez votre réception', intro: 'Ajustez les tarifs du lieu et du repas selon vos envies ou vos premiers devis.' },
  { label: 'Les prestataires', icon: 'spark', title: 'Choisissez vos prestataires', intro: 'Retenez uniquement ce dont vous avez besoin, puis personnalisez chaque montant.' },
  { label: 'Votre budget', icon: 'chart', title: 'Votre budget en détail', intro: 'Vérifiez vos postes de dépenses et gardez une marge pour les imprévus.' },
]

const extras = [
  { id: 'photo', label: 'Photographe', amount: 1500, enabled: true },
  { id: 'video', label: 'Vidéaste', amount: 1200, enabled: false },
  { id: 'music', label: 'DJ ou musique', amount: 950, enabled: true },
  { id: 'flowers', label: 'Fleurs et décoration', amount: 1000, enabled: true },
  { id: 'outfits', label: 'Tenues et accessoires', amount: 1400, enabled: true },
  { id: 'beauty', label: 'Coiffure et maquillage', amount: 250, enabled: false },
  { id: 'paper', label: 'Papeterie et cadeaux', amount: 300, enabled: false },
  { id: 'transport', label: 'Transport et hébergement', amount: 700, enabled: false },
]
const seasons = [{ label: 'Printemps', factor: 1 }, { label: 'Été', factor: 1.15 }, { label: 'Automne', factor: 0.95 }, { label: 'Hiver', factor: 0.85 }]
const regions = [{ label: 'France métropolitaine (hors Île-de-France)', factor: 1 }, { label: 'Île-de-France', factor: 1.2 }, { label: 'Outre-mer', factor: 1.1 }, { label: 'Autre destination', factor: 1 }]
const receptions = [
  { label: 'Salle de réception', location: 3000, meal: 85 },
  { label: 'Domaine ou château', location: 5500, meal: 105 },
  { label: 'Restaurant (salle incluse)', location: 0, meal: 95 },
  { label: 'Mariage à domicile', location: 1200, meal: 65 },
]
const faq = [
  ['Comment le budget est-il calculé ?', 'Le total additionne le lieu, les repas et boissons multipliés par le nombre d’invités, les prestataires sélectionnés et une marge pour les imprévus. La région et la saison ajustent les tarifs suggérés du lieu et du repas, pas les prix que vous saisissez vous-même.'],
  ['Les tarifs correspondent-ils à des devis ?', 'Non. Les montants de départ sont des hypothèses de planification en euros, pas des prix vérifiés sur le marché. Remplacez-les par les montants TTC de vos devis pour obtenir une estimation plus fiable.'],
  ['Puis-je conserver mon estimation ?', 'Oui, téléchargez le récapitulatif CSV à la dernière étape pour l’ouvrir dans un tableur. Vos réponses restent sur cette page pendant la session et sont effacées si vous la rechargez.'],
]

const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
export const money = (value: number) => euro.format(value)
const inputClass = 'min-h-12 w-full rounded-lg border border-line bg-white px-3.5 text-ink hover:border-clay/60'
const primaryClass = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-clay px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-clay-deep'

function NumberField({ label, value, onChange, suffix = '€', max = 1000000 }: { label: string; value: number | null; onChange: (value: number | null) => void; suffix?: string; max?: number }) {
  return <label className="grid gap-2 text-sm font-semibold">{label}
    <div className="relative">
      <input className={`${inputClass} pr-12 font-normal`} type="number" min={0} max={max} inputMode="numeric" value={value ?? ''} onChange={event => onChange(event.target.value === '' ? null : Math.min(max, Math.max(0, Math.round(Number(event.target.value)))))} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3.5 grid place-items-center text-muted">{suffix}</span>
    </div>
  </label>
}

function App() {
  const [step, setStep] = useState(0)
  const [guests, setGuests] = useState<number | ''>(80)
  const [season, setSeason] = useState(0)
  const [region, setRegion] = useState(0)
  const [reception, setReception] = useState(0)
  const [room, setRoom] = useState<number | null | undefined>(undefined)
  const [meal, setMeal] = useState<number | null | undefined>(undefined)
  const [drinks, setDrinks] = useState<number | null>(18)
  const [options, setOptions] = useState(extras)
  const [margin, setMargin] = useState<number | null>(8)
  const [target, setTarget] = useState<number | null>(null)
  const [imageError, setImageError] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const count = guests === '' ? 1 : guests
  const multiplier = seasons[season].factor * regions[region].factor
  const venueTotal = room ?? Math.round(receptions[reception].location * multiplier)
  const perMeal = meal ?? Math.round(receptions[reception].meal * multiplier)
  const foodTotal = count * (perMeal + (drinks ?? 0))
  const extrasTotal = options.reduce((sum, option) => sum + (option.enabled ? option.amount : 0), 0)
  const contingency = Math.round((venueTotal + foodTotal + extrasTotal) * (margin ?? 0) / 100)
  const total = venueTotal + foodTotal + extrasTotal + contingency
  const categories = [
    { label: 'Lieu de réception', amount: venueTotal, color: '#a65a48' },
    { label: 'Repas et boissons', amount: foodTotal, color: '#cb8e78' },
    { label: 'Prestataires et autres frais', amount: extrasTotal, color: '#879174' },
    { label: 'Marge pour imprévus', amount: contingency, color: '#dac3a5' },
  ]

  function goTo(next: number) {
    if (guests === '') setGuests(1)
    setStep(next)
    requestAnimationFrame(() => heading.current?.focus())
  }

  function download() {
    const rows = [
      ['Poste', 'Montant en euros'], ['Nombre d’invités', String(count)], ['Lieu de réception', String(venueTotal)],
      ['Repas', String(count * perMeal)], ['Boissons', String(count * (drinks ?? 0))],
      ...options.filter(option => option.enabled).map(option => [option.label, String(option.amount)]),
      ['Marge pour imprévus', String(contingency)], ['Total estimé', String(total)],
      ...(target !== null ? [['Budget maximum', String(target)]] : []),
    ]
    const url = URL.createObjectURL(new Blob(['\ufeff', rows.map(row => row.join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'budget-mariage.csv'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return <div id="accueil">
    <header className="border-b border-line/70 bg-paper">
      <div className="shell flex min-h-[76px] items-center justify-between gap-4 py-2">
        <a href="#accueil" className="inline-flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Jour d’Union, accueil">
          <span className="grid size-10 place-items-center rounded-full bg-blush text-clay"><Icon name="rings" size={25} /></span>
          <span className="font-display text-[27px] font-medium leading-none">Jour d’Union<span className="text-clay">.</span></span>
        </a>
        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          {[['Accueil', 'accueil'], ['Calculateur', 'calculateur'], ['Questions fréquentes', 'questions']].map(([label, id], index) => <a key={id} className={`inline-flex min-h-11 items-center hover:text-clay ${index === 0 ? 'text-ink' : ''}`} href={`#${id}`}>{label}</a>)}
        </nav>
        <a href="#calculateur" className="hidden min-h-11 items-center gap-2 rounded-lg border border-clay/45 px-4 text-sm font-semibold text-clay hover:bg-blush sm:inline-flex"><Icon name="calculator" size={17} /> Estimer mon budget</a>
      </div>
    </header>

    <main>
      <section aria-labelledby="hero-title" className="overflow-hidden bg-paper">
        <div className="shell grid items-center gap-9 py-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:py-14 lg:gap-[76px]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blush px-3.5 py-2 text-xs font-bold tracking-[.13em] text-clay uppercase"><Icon name="spark" size={14} /> Le budget de votre mariage</div>
            <h1 id="hero-title" className="font-display text-[clamp(3rem,5.15vw,4.95rem)] leading-[.98] font-medium tracking-[-.045em]">Un mariage à<br />votre image,<br /><em className="font-medium text-clay">sans les surprises.</em></h1>
            <p className="mt-5 max-w-[415px] text-base leading-[1.75] text-muted">Du lieu de réception aux petits détails, estimez le coût de votre mariage et construisez un budget qui vous ressemble.</p>
            <a href="#calculateur" className={`${primaryClass} mt-6 min-h-[52px] px-5.5`}><Icon name="calculator" size={18} /> Calculer mon budget <Icon name="arrow" size={17} /></a>
            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted"><Icon name="check" size={17} className="text-clay" /> Gratuit <span aria-hidden="true">·</span> Sans inscription <span aria-hidden="true">·</span> Environ 3 min</p>
          </div>
          <figure className="relative isolate">
            <div className="absolute -inset-y-3 -right-3 left-4 -z-10 rounded-[24px] border border-[#e5c8b9]" />
            <div className="relative aspect-[1.38] overflow-hidden rounded-[20px] bg-[#eee0d2]">
              {!imageError ? <img src={`${import.meta.env.BASE_URL}mariage-reception.webp`} alt="Une longue table de mariage fleurie devant une villa de campagne" className="size-full object-cover" fetchPriority="high" onError={() => setImageError(true)} /> : <div role="img" aria-label="Illustration d’une réception de mariage" className="grid size-full place-items-center bg-gradient-to-br from-blush to-[#dfbfaa] text-clay"><Icon name="rings" size={112} /></div>}
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2b1e13]/70 to-transparent" />
              <figcaption className="absolute right-5 bottom-4 flex items-center gap-2 text-sm font-medium text-white"><Icon name="spark" size={15} /> Le début d’une belle histoire</figcaption>
            </div>
            <span aria-hidden="true" className="absolute -top-4 -right-4 hidden size-10 place-items-center rounded-full bg-blush text-clay md:grid"><Icon name="spark" size={23} /></span>
          </figure>
        </div>
      </section>

      <section id="calculateur" aria-labelledby="calc-title" className="scroll-mt-6 border-y border-line/65 bg-[#f9f3ee] pt-10 pb-15 md:pt-11 md:pb-18">
        <div className="shell">
          <div className="mx-auto mb-7 max-w-xl text-center md:mb-8">
            <Ornament className="mx-auto mb-2.5 text-clay" />
            <h2 id="calc-title" className="font-display text-[clamp(2.4rem,4vw,3.55rem)] leading-[1.02] font-medium tracking-[-.035em]">Votre calculateur de <em className="font-medium text-clay">budget</em></h2>
            <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">Répondez à quelques questions pour obtenir une estimation personnalisée, poste par poste.</p>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(285px,1fr)] lg:gap-6">
            <div className="panel overflow-hidden">
              <nav aria-label="Étapes du calculateur" className="grid grid-cols-2 border-b border-line sm:grid-cols-4">
                {steps.map((item, index) => <button key={item.label} type="button" aria-current={index === step ? 'step' : undefined} onClick={() => goTo(index)} className={`relative flex min-h-[69px] items-center justify-center gap-2 px-2 py-2 text-left text-sm leading-tight font-semibold hover:bg-blush/60 focus-visible:z-10 focus-visible:outline-offset-[-3px] ${index === step ? 'bg-[#fcf4ef] text-clay after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-clay' : 'text-muted'}`}><span className={`grid size-7 shrink-0 place-items-center rounded-full ${index === step ? 'bg-clay text-white' : 'bg-[#f5eee8]'}`}><Icon name={item.icon} size={15} /></span>{item.label}</button>)}
              </nav>
              <div className="p-5 sm:p-7 lg:p-8">
                <p className="text-xs font-bold tracking-[.15em] text-clay uppercase">Étape {step + 1} sur {steps.length}</p>
                <h3 tabIndex={-1} ref={heading} className="mt-1 font-display text-4xl leading-tight font-medium tracking-[-.025em]">{steps[step].title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{steps[step].intro}</p>

                {step === 0 && <div className="mt-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-[#fdf9f6] p-3.5 sm:px-4">
                    <label htmlFor="guests" className="grid gap-1 text-sm font-semibold">Nombre d’invités <span className="font-normal text-muted">Adultes et enfants, vous compris.</span></label>
                    <div className="flex items-center rounded-lg border border-line bg-white">
                      <button type="button" aria-label="Retirer un invité" className="grid size-11 place-items-center text-clay hover:bg-blush disabled:opacity-50" disabled={count <= 1} onClick={() => setGuests(count - 1)}><Icon name="minus" size={16} /></button>
                      <input id="guests" type="number" min={1} max={1000} inputMode="numeric" className="no-spinner h-11 w-[4.25rem] border-x border-line text-center font-semibold tabular-nums" value={guests} onChange={event => setGuests(event.target.value === '' ? '' : Math.max(1, Math.min(1000, Math.round(Number(event.target.value)))))} onBlur={() => { if (guests === '') setGuests(1) }} />
                      <button type="button" aria-label="Ajouter un invité" className="grid size-11 place-items-center text-clay hover:bg-blush disabled:opacity-50" disabled={count >= 1000} onClick={() => setGuests(count + 1)}><Icon name="plus" size={16} /></button>
                    </div>
                  </div>
                  <fieldset>
                    <legend className="mb-2 text-sm font-semibold">À quelle saison vous mariez-vous ?</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {seasons.map((item, index) => <label key={item.label} className="cursor-pointer"><input type="radio" name="saison" className="peer sr-only" checked={index === season} onChange={() => setSeason(index)} /><span className="flex min-h-11 items-center justify-center rounded-lg border border-line px-2 text-center text-sm hover:border-clay/60 peer-checked:border-clay peer-checked:bg-blush peer-checked:font-semibold peer-checked:text-clay peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay">{item.label}</span></label>)}
                    </div>
                  </fieldset>
                  <label className="grid gap-2 text-sm font-semibold">Où aura lieu le mariage ?
                    <select className={`${inputClass} font-normal`} value={region} onChange={event => setRegion(Number(event.target.value))}>{regions.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}</select>
                  </label>
                </div>}

                {step === 1 && <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold sm:col-span-2">Type de lieu
                    <select className={`${inputClass} font-normal`} value={reception} onChange={event => { setReception(Number(event.target.value)); setRoom(undefined); setMeal(undefined) }}>{receptions.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}</select>
                  </label>
                  <NumberField label="Location du lieu" value={room === undefined ? venueTotal : room} onChange={setRoom} />
                  <NumberField label="Repas par invité" value={meal === undefined ? perMeal : meal} onChange={setMeal} />
                  <NumberField label="Boissons par invité" value={drinks} onChange={setDrinks} />
                  <div className="self-end text-sm leading-relaxed text-muted">Saisissez 0 € si le poste est déjà compris dans un autre tarif. Les champs lieu et repas laissés vides utilisent les tarifs suggérés.</div>
                </div>}

                {step === 2 && <div className="mt-5 divide-y divide-line">
                  {options.map((option, index) => <div key={option.id} className="flex min-h-[62px] flex-wrap items-center justify-between gap-x-3 py-2">
                    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium"><input type="checkbox" className="size-5 accent-clay" checked={option.enabled} onChange={event => setOptions(previous => previous.map((entry, i) => i === index ? { ...entry, enabled: event.target.checked } : entry))} />{option.label}</label>
                    {option.enabled && <div className="relative w-28"><input aria-label={`Montant : ${option.label}`} className={`${inputClass} pr-8`} type="number" min={0} max={1000000} inputMode="numeric" value={option.amount || ''} placeholder="0" onChange={event => setOptions(previous => previous.map((entry, i) => i === index ? { ...entry, amount: Math.min(1000000, Math.max(0, Math.round(Number(event.target.value)))) } : entry))} /><span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-sm text-muted" aria-hidden="true">€</span></div>}
                  </div>)}
                </div>}

                {step === 3 && <div className="mt-6">
                  <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Marge pour imprévus" max={100} suffix="%" value={margin} onChange={setMargin} /><NumberField label="Budget maximum (facultatif)" value={target} onChange={setTarget} /></div>
                  {target !== null && <p aria-live="polite" className="mt-4 rounded-lg bg-blush px-4 py-3 text-sm font-medium text-clay-deep">{target >= total ? `Il vous reste ${money(target - total)} sur votre budget.` : `Votre estimation dépasse votre budget de ${money(total - target)}.`}</p>}
                  <dl className="mt-5 divide-y divide-line text-sm">
                    {[{ label: 'Location du lieu', amount: venueTotal }, { label: `Repas (${count} invités)`, amount: count * perMeal }, { label: `Boissons (${count} invités)`, amount: count * (drinks ?? 0) }, ...options.filter(option => option.enabled), { label: 'Marge pour imprévus', amount: contingency }].map(line => <div key={line.label} className="flex items-baseline justify-between gap-4 py-2.5"><dt>{line.label}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(line.amount)}</dd></div>)}
                    <div className="flex justify-between gap-4 pt-3 text-base font-bold"><dt>Total estimé</dt><dd>{money(total)}</dd></div>
                  </dl>
                </div>}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  {step > 0 ? <button className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-clay hover:underline" type="button" onClick={() => goTo(step - 1)}><Icon name="back" size={16} /> Précédent</button> : <span className="text-sm text-muted">Modifiable à tout moment</span>}
                  {step < 3 ? <button className={primaryClass} type="button" onClick={() => goTo(step + 1)}>Continuer <Icon name="arrow" size={17} /></button> : <button className={primaryClass} type="button" onClick={download}><Icon name="download" size={17} /> Télécharger le CSV</button>}
                </div>
              </div>
            </div>
            <aside aria-labelledby="estimate-title" className="panel self-start overflow-hidden lg:sticky lg:top-5">
              <div className="border-b border-line bg-[#fdf6f1] p-5 sm:px-6">
                <div className="flex items-center gap-2.5"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-clay"><Icon name="wallet" size={17} /></span><h3 id="estimate-title" className="font-display text-[26px] leading-tight font-semibold">Votre estimation</h3></div>
                <output aria-live="polite" className="mt-2 block font-display text-[clamp(2.75rem,4vw,3.65rem)] leading-none font-medium tracking-[-.04em] text-clay">{money(total)}</output>
                <p className="mt-2 text-sm text-muted">Pour {count} {count === 1 ? 'invité' : 'invités'} · {money(total / count)} par personne</p>
              </div>
              <div className="p-5 sm:px-6">
                <p className="text-sm font-bold">Répartition du budget</p>
                <div aria-hidden="true" className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-blush">{categories.filter(item => item.amount > 0).map(item => <span key={item.label} className="border-r border-white last:border-0" style={{ width: `${item.amount / total * 100}%`, backgroundColor: item.color }} />)}</div>
                <dl className="mt-4 space-y-3">{categories.map(item => <div className="flex items-baseline justify-between gap-2 text-sm" key={item.label}><dt className="flex items-baseline gap-2 text-muted"><span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.color }} />{item.label}</dt><dd className="shrink-0 font-semibold tabular-nums">{money(item.amount)}</dd></div>)}</dl>
                <p className="mt-5 flex gap-2 border-t border-line pt-4 text-sm leading-relaxed text-muted"><Icon name="info" size={16} className="mt-0.5 shrink-0 text-clay" /> Estimation indicative, à affiner avec vos devis.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="questions" aria-labelledby="faq-title" className="shell scroll-mt-6 py-13 md:py-16">
        <div className="mx-auto max-w-[730px]">
          <Ornament className="mx-auto mb-2 text-clay" />
          <h2 id="faq-title" className="mb-6 text-center font-display text-[clamp(2.4rem,4vw,3.45rem)] leading-tight font-medium tracking-[-.035em]">Questions fréquentes</h2>
          <div className="grid gap-2.5">{faq.map(([question, answer]) => <details key={question} className="group rounded-xl border border-line bg-white"><summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold sm:px-5">{question}<Icon name="down" size={17} className="shrink-0 text-clay group-open:rotate-180" /></summary><p className="px-4 pt-1 pb-4 text-sm leading-relaxed text-muted sm:px-5">{answer}</p></details>)}</div>
        </div>
      </section>
    </main>
    <footer className="border-t border-line bg-[#f9f3ee]"><div className="shell flex flex-wrap items-center justify-between gap-x-4 py-4.5"><a href="#accueil" className="inline-flex min-h-11 items-center gap-2 font-display text-2xl font-semibold"><Icon name="rings" size={23} className="text-clay" /> Jour d’Union</a><p className="text-sm text-muted">Un outil gratuit pour préparer votre mariage.</p></div></footer>
  </div>
}

export default App
