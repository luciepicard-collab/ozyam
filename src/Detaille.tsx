import { useState } from 'react'
import { Icon, money } from './App'
import { choices, posts, type Overrides } from './ozya-budget'

const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-salmon px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-blush'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-clay/45 bg-white px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-paper'
const field = 'min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink hover:border-clay'
const heading = 'font-display font-extrabold tracking-[-.047em] text-ink'
type Opt = { label: string; note?: string; value: number }

const O: Record<string, Opt[]> = {
  heb: [{ label: 'Aucun', value: 0 }, { label: 'Logement des mariés (1 nuit)', value: 180 }, { label: 'Mariés et proches (quelques chambres)', value: 900 }],
  vinWho: [{ label: 'Tous les convives du repas', note: 'Même effectif que le repas', value: 0 }, { label: 'Plus de monde que le repas', note: 'Des invités viennent seulement au vin d’honneur', value: 1 }, { label: 'Seulement une partie', note: 'Certains invités rejoignent au repas ou à la soirée', value: 2 }],
  vinFormule: [{ label: 'Simple', note: 'Boissons et quelques bouchées', value: 9 }, { label: 'Classique', note: 'Cocktail salé et sucré', value: 16 }, { label: 'Complet', note: 'Ateliers ou food truck, service soigné', value: 28 }],
  vinBoisson: [{ label: 'Softs et vin', value: 4 }, { label: 'Vin, pétillant et softs', value: 9 }, { label: 'Champagne et cocktails', value: 16 }],
  vinDuree: [{ label: '1 heure', value: 1 }, { label: '2 heures', value: 1.25 }, { label: '3 heures ou plus', value: 1.5 }],
  vinDiy: [{ label: 'Tout par un prestataire', value: 0 }, { label: 'En partie fait maison', note: 'Gâteaux ou boissons apportés par les proches', value: 0.25 }, { label: 'Surtout fait maison', value: 0.45 }],
  gateau: [{ label: 'Pas de gâteau', value: 0 }, { label: 'Gâteau simple', value: 3 }, { label: 'Pièce montée', value: 7 }],
  dj: [{ label: 'Playlist ou proche aux platines', value: 0 }, { label: 'DJ', value: 900 }, { label: 'Groupe live', value: 2200 }],
  nuit: [{ label: 'Non', value: 0 }, { label: 'Buffet de nuit', value: 6 }],
  photo: [{ label: 'Aucun', value: 0 }, { label: 'Photographe', value: 1500 }, { label: 'Photo et vidéo', value: 2800 }],
  fleurs: [{ label: 'Peu ou pas de fleurs', value: 0 }, { label: 'Quelques compositions', value: 350 }, { label: 'Décor fleuri complet', value: 1200 }],
  officiant: [{ label: 'Mairie uniquement', value: 0 }, { label: 'Cérémonie laïque ou religieuse', value: 350 }],
  tenues: [{ label: 'Économiques', value: 700 }, { label: 'Classiques', value: 1500 }, { label: 'Haut de gamme', value: 3000 }],
  transport: [{ label: 'Aucun', value: 0 }, { label: 'Voiture ou navette simple', value: 300 }, { label: 'Navettes pour les invités', value: 800 }],
  voyage: [{ label: 'Plus tard', value: 0 }, { label: 'Quelques jours', value: 1500 }, { label: 'Voyage de noces', value: 3500 }],
}
const initial = { guests: 80, format: 1, region: 0, venue: 1, heb: 0, vin: true, vinWho: 0, vinCount: 80, vinDuree: 1, vinFormule: 1, vinBoisson: 1, vinDiy: 0, mealCount: 80, kids: 5, meal: 1, drinks: 1, gateau: 1, partyCount: 80, dj: 1, nuit: 0, photo: 1, fleurs: 1, officiant: 0, tenues: 1, diy: 0, transport: 0, voyage: 0, margin: 8 }
type D = typeof initial
const steps = ['Le projet', 'Le lieu', 'Vin d’honneur', 'Le repas', 'La soirée', 'Prestataires et tenues', 'Fait-maison et divers']

export function computeDetailed(d: D) {
  const region = choices.region[d.region].value, format = choices.format[d.format].value, diy = choices.diy[d.diy].value
  const mealPrice = choices.meal[d.meal].value + (d.venue === 2 ? 12 : 0)
  const amounts: Overrides = {
    lieu: choices.venue[d.venue].value * region * format + O.heb[d.heb].value,
    vin: d.vin ? (d.vinCount * (O.vinFormule[d.vinFormule].value + O.vinBoisson[d.vinBoisson].value) * O.vinDuree[d.vinDuree].value * region * (1 - O.vinDiy[d.vinDiy].value) + 120) : 0,
    repas: ((d.mealCount - d.kids) * mealPrice + d.kids * mealPrice * 0.5 + d.mealCount * O.gateau[d.gateau].value + d.partyCount * O.nuit[d.nuit].value) * region * format,
    boissons: d.mealCount * choices.drinks[d.drinks].value * format,
    photo: O.photo[d.photo].value + O.dj[d.dj].value + O.officiant[d.officiant].value,
    deco: (450 + 6 * d.guests + O.fleurs[d.fleurs].value) * (1 - diy) * format,
    tenues: O.tenues[d.tenues].value,
    autres: O.transport[d.transport].value + O.voyage[d.voyage].value,
  }
  for (const key of Object.keys(amounts) as (keyof Overrides)[]) amounts[key] = Math.round(amounts[key] ?? 0)
  const subtotal = Object.values(amounts).reduce((s, v) => s + (v ?? 0), 0)
  return { amounts, subtotal, total: Math.round(subtotal * (1 + d.margin / 100)) }
}

function Choice({ id, title, opts, value, onPick }: { id: string; title: string; opts: readonly { label: string; note?: string }[]; value: number; onPick: (i: number) => void }) {
  return <fieldset><legend className="mb-2.5 text-base font-bold">{title}</legend>
    <div className="grid gap-2.5 sm:grid-cols-3">{opts.map((o, i) => <label key={o.label} className="cursor-pointer"><input type="radio" name={id} checked={value === i} onChange={() => onPick(i)} className="peer sr-only" />
      <span className="flex h-full min-h-15 gap-2.5 rounded-2xl border border-line bg-white p-3 text-sm hover:border-clay peer-checked:border-clay peer-checked:bg-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-clay"><span aria-hidden="true" className={`mt-0.5 size-4 shrink-0 rounded-full border border-clay ${value === i ? 'bg-clay shadow-[inset_0_0_0_3px_#fff7f8]' : 'bg-white'}`} /><span><strong className="block">{o.label}</strong>{o.note && <span className="mt-1 block text-muted">{o.note}</span>}</span></span></label>)}</div></fieldset>
}
function Num({ label, note, value, max = 1000, onChange }: { label: string; note?: string; value: number; max?: number; onChange: (n: number) => void }) {
  return <label className="grid gap-1.5 text-sm font-bold">{label}{note && <span className="font-normal text-muted">{note}</span>}<input className={`${field} font-medium`} type="number" inputMode="numeric" min={0} max={max} value={value} onChange={e => onChange(Math.min(max, Math.max(0, Math.round(e.currentTarget.valueAsNumber || 0))))} /></label>
}

export function Detaille({ titleRef, onApply }: { titleRef: React.RefObject<HTMLHeadingElement | null>; onApply: (guests: number, overrides: Overrides, margin: number) => void }) {
  const [d, setD] = useState<D>(initial)
  const [step, setStep] = useState(0)
  const set = (patch: Partial<D>) => setD(c => ({ ...c, ...patch }))
  const pick = (key: keyof D) => (i: number) => set({ [key]: i } as Partial<D>)
  const finished = step === steps.length
  const r = computeDetailed(d)
  const go = (n: number) => { setStep(n); window.scrollTo(0, 0) }
  return <section className="shell min-h-[70vh] py-9 sm:py-12">
    <h1 ref={titleRef} tabIndex={-1} className={`${heading} text-[clamp(2.2rem,5vw,3.8rem)] leading-tight`}>Simulateur détaillé</h1>
    <p className="mt-2 max-w-2xl text-base text-muted">Environ 10 minutes pour un budget précis, moment par moment. Les montants sont des hypothèses de démonstration, que vous pourrez remplacer par vos devis. <a className="font-bold text-clay-deep underline" href="#simulateur">Revenir au simulateur rapide</a></p>
    <div className="panel mt-6 p-4 sm:p-7">
      <progress aria-label="Progression" className="oz-progress block" value={Math.min(step + 1, steps.length + 1)} max={steps.length + 1} />
      {!finished ? <>
        <p className="mt-4 text-xs font-extrabold tracking-widest text-clay uppercase">Étape {step + 1} sur {steps.length}</p>
        <h2 className={`${heading} mt-1 text-2xl sm:text-3xl`}>{steps[step]}</h2>
        <div className="mt-5 grid gap-5">
          {step === 0 && <><Num label="Nombre total d’invités" note="Tous moments confondus, enfants compris." value={d.guests} onChange={n => set({ guests: n, mealCount: n, partyCount: n, vinCount: n })} /><Choice id="format" title="Format" opts={choices.format} value={d.format} onPick={pick('format')} /><label className="grid gap-2 text-sm font-bold">Région<select className={field} value={d.region} onChange={e => set({ region: Number(e.currentTarget.value) })}>{choices.region.map((o, i) => <option key={o.label} value={i}>{o.label}</option>)}</select></label></>}
          {step === 1 && <><Choice id="venue" title="Type de lieu" opts={choices.venue} value={d.venue} onPick={pick('venue')} /><Choice id="heb" title="Hébergement" opts={O.heb} value={d.heb} onPick={pick('heb')} /><Choice id="off" title="Cérémonie" opts={O.officiant} value={d.officiant} onPick={pick('officiant')} /></>}
          {step === 2 && <><Choice id="vin" title="Prévoyez-vous un vin d’honneur ?" opts={[{ label: 'Oui' }, { label: 'Non' }]} value={d.vin ? 0 : 1} onPick={i => set({ vin: i === 0 })} />
            {d.vin && <><Choice id="vinWho" title="Qui y assiste ?" opts={O.vinWho} value={d.vinWho} onPick={i => set({ vinWho: i, vinCount: i === 0 ? d.mealCount : i === 1 ? Math.round(d.mealCount * 1.3) : Math.round(d.mealCount * 0.6) })} />
              <Num label="Nombre de personnes au vin d’honneur" note="Vous pouvez ajuster le chiffre calculé." value={d.vinCount} onChange={n => set({ vinCount: n })} />
              <Choice id="vf" title="Formule" opts={O.vinFormule} value={d.vinFormule} onPick={pick('vinFormule')} /><Choice id="vb" title="Boissons" opts={O.vinBoisson} value={d.vinBoisson} onPick={pick('vinBoisson')} /><Choice id="vd" title="Durée" opts={O.vinDuree} value={d.vinDuree} onPick={pick('vinDuree')} /><Choice id="vdiy" title="Qui prépare ?" opts={O.vinDiy} value={d.vinDiy} onPick={pick('vinDiy')} /></>}</>}
          {step === 3 && <><Num label="Convives au repas" value={d.mealCount} onChange={n => set({ mealCount: n, kids: Math.min(d.kids, n) })} /><Num label="Dont enfants (menu enfant à moitié prix)" value={d.kids} max={d.mealCount} onChange={n => set({ kids: n })} /><Choice id="meal" title="Formule de repas" opts={choices.meal} value={d.meal} onPick={pick('meal')} /><Choice id="drinks" title="Boissons du repas" opts={choices.drinks} value={d.drinks} onPick={pick('drinks')} /><Choice id="gateau" title="Dessert de mariage" opts={O.gateau} value={d.gateau} onPick={pick('gateau')} /></>}
          {step === 4 && <><Num label="Personnes à la soirée" value={d.partyCount} onChange={n => set({ partyCount: n })} /><Choice id="dj" title="Musique" opts={O.dj} value={d.dj} onPick={pick('dj')} /><Choice id="nuit" title="Restauration de nuit" opts={O.nuit} value={d.nuit} onPick={pick('nuit')} /></>}
          {step === 5 && <><Choice id="photo" title="Photo et vidéo" opts={O.photo} value={d.photo} onPick={pick('photo')} /><Choice id="fleurs" title="Fleurs et décoration" opts={O.fleurs} value={d.fleurs} onPick={pick('fleurs')} /><Choice id="tenues" title="Tenues et accessoires" opts={O.tenues} value={d.tenues} onPick={pick('tenues')} /></>}
          {step === 6 && <><Choice id="diy" title="Place du fait-maison (décoration, papeterie)" opts={choices.diy} value={d.diy} onPick={pick('diy')} /><Choice id="tr" title="Transport" opts={O.transport} value={d.transport} onPick={pick('transport')} /><Choice id="vo" title="Voyage de noces" opts={O.voyage} value={d.voyage} onPick={pick('voyage')} /><Num label="Marge pour imprévus (%)" value={d.margin} max={100} onChange={n => set({ margin: n })} /></>}
        </div>
      </> : <div className="mt-4">
        <h2 ref={titleRef as never} className={`${heading} text-3xl`}>Votre budget détaillé</h2>
        <p className="mt-2 text-base text-muted">Environ <strong className="text-ink">{money(r.total)}</strong>, marge de {d.margin} % comprise. Ce n’est pas un prix garanti.</p>
        <dl className="mt-4 grid gap-2.5 text-sm">{posts.filter(p => (r.amounts[p.id] ?? 0) > 0).map(p => <div key={p.id} className="flex justify-between gap-2"><dt className="flex items-baseline gap-2 text-muted"><span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: p.color }} />{p.label}</dt><dd className="font-bold tabular-nums">{money(r.amounts[p.id] ?? 0)}</dd></div>)}</dl>
        <p className="mt-4 rounded-2xl bg-paper p-4 text-sm text-muted">Par moment : {d.guests} invités au total · {d.vin ? `${d.vinCount} au vin d’honneur` : 'pas de vin d’honneur'} · {d.mealCount} au repas · {d.partyCount} à la soirée.</p>
        <button type="button" className={`${button} mt-5`} onClick={() => onApply(d.guests, r.amounts, d.margin)}>Utiliser pour mon budget <Icon name="arrow" size={16} /></button>
      </div>}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        {step > 0 ? <button type="button" className={secondary} onClick={() => go(step - 1)}><Icon name="back" size={16} /> Précédent</button> : <a className={secondary} href="#simulateur"><Icon name="back" size={16} /> Simulateur rapide</a>}
        {!finished && <button type="button" className={button} onClick={() => go(step + 1)}>{step === steps.length - 1 ? 'Voir mon budget' : 'Continuer'} <Icon name="arrow" size={16} /></button>}
      </div>
    </div>
  </section>
}
