import { useState } from 'react'
import { Icon, money } from './App'
import { estimate, type Answers, type Overrides } from './ozya-budget'
import type { Cloud } from './Cloud'

const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-salmon px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-blush'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-clay/45 bg-white px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-paper'
const field = 'min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink hover:border-clay'
const heading = 'font-display font-extrabold tracking-[-.047em] text-ink'

export type Guest = { id: number; name: string; group: string; adults: number; kids: number; status: 'attente' | 'oui' | 'non' }
export type Provider = { id: number; name: string; category: string; quote: number; deposit: number; status: string }
export type Couple = { name: string; partner: string; date: string }
export type Task = { id: number; text: string; done: boolean }

export function useExtras() {
  const [couple, setCouple] = useState<Couple>({ name: '', partner: '', date: '' })
  const [guests, setGuests] = useState<Guest[]>([
    { id: 1, name: 'Famille Martin', group: 'Famille', adults: 3, kids: 1, status: 'oui' },
    { id: 2, name: 'Camille et Léo', group: 'Amis', adults: 2, kids: 0, status: 'oui' },
    { id: 3, name: 'Sophie Durand', group: 'Collègues', adults: 1, kids: 0, status: 'attente' },
    { id: 4, name: 'Julien Petit', group: 'Amis', adults: 1, kids: 0, status: 'non' },
  ])
  const [providers, setProviders] = useState<Provider[]>([
    { id: 1, name: 'Studio Lumière (exemple)', category: 'Photo', quote: 1800, deposit: 540, status: 'réservé' },
    { id: 2, name: 'Domaine des Tilleuls (exemple)', category: 'Lieu', quote: 3200, deposit: 0, status: 'devis reçu' },
  ])
  return { couple, setCouple, guests, setGuests, providers, setProviders }
}

export function Scenarios({ answers, overrides, margin }: { answers: Answers; overrides: Overrides; margin: number }) {
  const total = (guests: number) => estimate({ ...answers, guests }, overrides, margin).total
  const now = total(answers.guests)
  const fewer = Math.max(1, answers.guests - 20)
  const rows = [60, 80, 100, 120]
  const max = Math.max(now, ...rows.map(total))
  return <section className="mt-5 rounded-2xl border border-line bg-white p-4">
    <h3 className="flex items-center gap-2 font-bold"><Icon name="users" size={18} /> Et si vous invitiez 20 personnes de moins ?</h3>
    <p className="mt-1 text-sm text-muted">Avec {fewer} invités, votre budget passerait à <strong className="text-ink">{money(total(fewer))}</strong> ({money(now - total(fewer))} d’écart).</p>
    <ul className="mt-3 grid gap-2.5 text-sm">{rows.map(g => { const t = total(g); const d = t - now
      return <li key={g}><div className="flex justify-between gap-2"><span className="font-bold">{g} invités</span><span className="tabular-nums">{money(t)} <span className="text-muted">({d === 0 ? 'identique' : `${d > 0 ? '+' : '−'}${money(Math.abs(d))}`})</span></span></div><div aria-hidden="true" className="mt-1 h-2 rounded-full bg-paper"><div className="h-2 rounded-full bg-mint" style={{ width: `${t / max * 100}%` }} /></div></li> })}</ul>
    <p className="mt-3 text-xs text-muted">Hypothèses de démonstration, modifiables dans votre espace. Ce ne sont pas des tarifs garantis.</p>
  </section>
}

export function AccountForm({ couple, onSave, cloud }: { couple: Couple; onSave: (c: Couple) => void; cloud?: Cloud }) {
  const [draft, setDraft] = useState(couple)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (cloud?.enabled && !cloud.user) {
      const result = await cloud.signUp(email, password, draft)
      if (result.error) { setMessage(result.error); return }
      if (result.needsConfirm) { setMessage('Un e-mail de confirmation vient de vous être envoyé. Cliquez sur le lien, puis connectez-vous.'); return }
    }
    onSave(draft)
    window.location.hash = '#espace/tableau'
  }
  return <form className="mt-5 grid gap-3.5" onSubmit={submit}>
    <label className="grid gap-1.5 text-sm font-bold">Votre prénom<input className={field} required value={draft.name} onChange={e => setDraft({ ...draft, name: e.currentTarget.value })} /></label>
    <label className="grid gap-1.5 text-sm font-bold">Adresse e-mail<input className={field} type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.currentTarget.value)} /></label>
    <label className="grid gap-1.5 text-sm font-bold">Mot de passe (8 caractères minimum)<input className={field} type="password" minLength={8} required autoComplete="new-password" value={password} onChange={e => setPassword(e.currentTarget.value)} /></label>
    <label className="grid gap-1.5 text-sm font-bold">Prénom de votre partenaire (facultatif)<input className={field} value={draft.partner} onChange={e => setDraft({ ...draft, partner: e.currentTarget.value })} /></label>
    <label className="grid gap-1.5 text-sm font-bold">Date du mariage (facultative)<input className={field} type="date" value={draft.date} onChange={e => setDraft({ ...draft, date: e.currentTarget.value })} /></label>
    {message && <p role="alert" className="rounded-xl bg-mint px-4 py-3 text-sm font-bold">{message}</p>}
    <p className="text-sm text-muted">{cloud?.enabled ? 'Votre projet est enregistré sur votre compte et modifiable à tout moment. Déjà un compte ? Connectez-vous depuis le menu.' : 'Mode démonstration : rien n’est enregistré sur un serveur.'}</p>
    <button className={button} type="submit">Créer mon espace gratuit <Icon name="arrow" size={17} /></button>
  </form>
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="rounded-2xl border border-line bg-paper p-4"><p className="text-sm text-muted">{label}</p><p className={`${heading} mt-1 text-2xl`}>{value}</p>{note && <p className="mt-1 text-xs text-muted">{note}</p>}</div>
}

export function Dashboard({ couple, total, target, tasks, guests, providers }: { couple: Couple; total: number; target: number | null; tasks: Task[]; guests: Guest[]; providers: Provider[] }) {
  const days = couple.date ? Math.ceil((new Date(couple.date).getTime() - Date.now()) / 864e5) : null
  const engaged = providers.filter(p => p.status === 'réservé').reduce((s, p) => s + p.quote, 0)
  const budget = target ?? total
  const yes = guests.filter(g => g.status === 'oui').reduce((s, g) => s + g.adults + g.kids, 0)
  const done = tasks.filter(t => t.done).length
  const pct = tasks.length ? Math.round(done / tasks.length * 100) : 0
  return <div className="mt-5">
    <h2 className={`${heading} text-3xl`}>Bonjour {couple.name ? `${couple.name}${couple.partner ? ` et ${couple.partner}` : ''}` : 'les futurs mariés'} !</h2>
    <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Stat label="Date du mariage" value={days === null ? 'À fixer' : days > 0 ? `J−${days}` : days === 0 ? 'C’est aujourd’hui !' : 'Passé'} note={couple.date ? new Date(couple.date).toLocaleDateString('fr-FR', { dateStyle: 'long' }) : 'Ajoutez-la à la création du compte'} />
      <Stat label="Invités confirmés" value={`${yes}`} note={`${guests.length} invitations dans la liste`} />
      <Stat label={target === null ? 'Budget prévisionnel' : 'Budget maximum'} value={money(budget)} note={`Estimation : ${money(total)}`} />
      <Stat label="Dépenses engagées" value={money(engaged)} note="Prestataires réservés" />
      <Stat label="Budget restant" value={money(budget - engaged)} />
      <Stat label="Préparatifs" value={`${pct} %`} note={`${done}/${tasks.length} tâches`} />
    </div>
    <div className="panel mt-5 p-5"><h3 className="font-bold">Prochaines tâches</h3>
      <ul className="mt-2 list-disc pl-5 text-sm text-muted">{tasks.filter(t => !t.done).slice(0, 3).map(t => <li key={t.id}>{t.text}</li>)}{tasks.every(t => t.done) && <li>Tout est à jour, bravo !</li>}</ul>
      <a className={`${secondary} mt-3`} href="#espace/preparatifs">Voir mes préparatifs</a></div>
  </div>
}

export function Guests({ guests, setGuests }: { guests: Guest[]; setGuests: (fn: (g: Guest[]) => Guest[]) => void }) {
  const [name, setName] = useState('')
  const [group, setGroup] = useState('Famille')
  const [adults, setAdults] = useState(1)
  const [kids, setKids] = useState(0)
  const count = (s: Guest['status']) => guests.filter(g => g.status === s).reduce((n, g) => n + g.adults + g.kids, 0)
  return <div className="panel mt-5 p-5 sm:p-7">
    <h2 className={`${heading} text-2xl`}>Mes invités</h2>
    <p className="mt-2 text-sm text-muted">{count('oui')} confirmés · {count('attente')} en attente · {count('non')} refus · {guests.reduce((n, g) => n + g.adults, 0)} adultes et {guests.reduce((n, g) => n + g.kids, 0)} enfants invités</p>
    <form className="mt-4 grid items-end gap-2.5 sm:grid-cols-[2fr_1fr_.7fr_.7fr_auto]" onSubmit={e => { e.preventDefault(); if (name.trim()) { setGuests(l => [...l, { id: Date.now(), name: name.trim(), group, adults, kids, status: 'attente' }]); setName('') } }}>
      <label className="grid gap-1.5 text-sm font-bold">Nom ou foyer<input className={field} required maxLength={60} value={name} onChange={e => setName(e.currentTarget.value)} /></label>
      <label className="grid gap-1.5 text-sm font-bold">Groupe<select className={field} value={group} onChange={e => setGroup(e.currentTarget.value)}>{['Famille', 'Amis', 'Collègues', 'Autres'].map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="grid gap-1.5 text-sm font-bold">Adultes<input className={field} type="number" min={1} max={20} value={adults} onChange={e => setAdults(Math.max(1, Number(e.currentTarget.value)))} /></label>
      <label className="grid gap-1.5 text-sm font-bold">Enfants<input className={field} type="number" min={0} max={20} value={kids} onChange={e => setKids(Math.max(0, Number(e.currentTarget.value)))} /></label>
      <button className={button} type="submit"><Icon name="plus" size={16} /> Ajouter</button>
    </form>
    <ul className="mt-4 divide-y divide-line">{guests.map(g => <li key={g.id} className="flex flex-wrap items-center gap-2.5 py-2 text-sm">
      <span className="min-w-0 flex-1 basis-44"><strong>{g.name}</strong><span className="block text-muted">{g.group} · {g.adults} adulte{g.adults > 1 ? 's' : ''}{g.kids ? ` · ${g.kids} enfant${g.kids > 1 ? 's' : ''}` : ''}</span></span>
      <select aria-label={`Réponse de ${g.name}`} className="min-h-11 rounded-xl border border-line bg-white px-2 font-medium" value={g.status} onChange={e => { const status = e.currentTarget.value as Guest['status']; setGuests(l => l.map(x => x.id === g.id ? { ...x, status } : x)) }}><option value="attente">En attente</option><option value="oui">Présent</option><option value="non">Absent</option></select>
      <button className="min-h-11 rounded-lg px-2 font-bold text-clay-deep hover:bg-paper" aria-label={`Supprimer ${g.name}`} onClick={() => setGuests(l => l.filter(x => x.id !== g.id))}>Supprimer</button></li>)}</ul>
  </div>
}

export function Providers({ providers, setProviders }: { providers: Provider[]; setProviders: (fn: (p: Provider[]) => Provider[]) => void }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Lieu')
  const [quote, setQuote] = useState(0)
  const [deposit, setDeposit] = useState(0)
  const cats = ['Lieu', 'Traiteur', 'Photo', 'Musique', 'Décoration', 'Tenues', 'Autre']
  return <div className="panel mt-5 p-5 sm:p-7">
    <h2 className={`${heading} text-2xl`}>Mes prestataires</h2>
    <p className="mt-2 text-sm text-muted">Devis total : {money(providers.reduce((s, p) => s + p.quote, 0))} · Acomptes versés : {money(providers.reduce((s, p) => s + p.deposit, 0))}</p>
    <form className="mt-4 grid items-end gap-2.5 sm:grid-cols-[2fr_1fr_1fr_1fr_auto]" onSubmit={e => { e.preventDefault(); if (name.trim()) { setProviders(l => [...l, { id: Date.now(), name: name.trim(), category, quote, deposit: Math.min(deposit, quote), status: 'devis reçu' }]); setName(''); setQuote(0); setDeposit(0) } }}>
      <label className="grid gap-1.5 text-sm font-bold">Prestataire<input className={field} required maxLength={60} value={name} onChange={e => setName(e.currentTarget.value)} /></label>
      <label className="grid gap-1.5 text-sm font-bold">Catégorie<select className={field} value={category} onChange={e => setCategory(e.currentTarget.value)}>{cats.map(x => <option key={x}>{x}</option>)}</select></label>
      <label className="grid gap-1.5 text-sm font-bold">Devis (€)<input className={field} type="number" min={0} value={quote} onChange={e => setQuote(Math.max(0, Number(e.currentTarget.value)))} /></label>
      <label className="grid gap-1.5 text-sm font-bold">Acompte (€)<input className={field} type="number" min={0} value={deposit} onChange={e => setDeposit(Math.max(0, Number(e.currentTarget.value)))} /></label>
      <button className={button} type="submit"><Icon name="plus" size={16} /> Ajouter</button>
    </form>
    <ul className="mt-4 divide-y divide-line">{providers.map(p => <li key={p.id} className="flex flex-wrap items-center gap-2.5 py-2 text-sm">
      <span className="min-w-0 flex-1 basis-44"><strong>{p.name}</strong><span className="block text-muted">{p.category} · devis {money(p.quote)} · acompte {money(p.deposit)} · solde {money(p.quote - p.deposit)}</span></span>
      <select aria-label={`Statut de ${p.name}`} className="min-h-11 rounded-xl border border-line bg-white px-2 font-medium" value={p.status} onChange={e => { const status = e.currentTarget.value; setProviders(l => l.map(x => x.id === p.id ? { ...x, status } : x)) }}><option>à contacter</option><option>devis reçu</option><option>réservé</option></select>
      <button className="min-h-11 rounded-lg px-2 font-bold text-clay-deep hover:bg-paper" aria-label={`Supprimer ${p.name}`} onClick={() => setProviders(l => l.filter(x => x.id !== p.id))}>Supprimer</button></li>)}</ul>
  </div>
}
