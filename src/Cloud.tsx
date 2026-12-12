import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createClient, type User } from '@supabase/supabase-js'
import type { Answers, Overrides } from './ozya-budget'
import type { Couple, Guest, Provider, Task } from './Espace'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const supabase = url && key ? createClient(url, key) : null

export type Snapshot = { answers: Answers; overrides: Overrides; margin: number | null; target: number | null; hasBudget: boolean; tasks: Task[]; guests: Guest[]; providers: Provider[]; couple: Couple }
type Result = { error?: string; needsConfirm?: boolean }

const toRow = (s: Snapshot) => ({ name: s.couple.name, partner: s.couple.partner, wedding_date: s.couple.date || null, answers: { answers: s.answers, hasBudget: s.hasBudget, tasks: s.tasks, guests: s.guests, providers: s.providers }, overrides: s.overrides, margin: s.margin ?? 0, target: s.target })
const friendly = (m: string) => m.includes('Invalid login') ? 'E-mail ou mot de passe incorrect.' : m.includes('already registered') ? 'Cette adresse a déjà un compte. Connectez-vous.' : m.includes('Email not confirmed') ? 'Confirmez d’abord votre adresse via l’e-mail reçu.' : m

export function useCloud(snap: Snapshot, apply: (s: Snapshot) => void) {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle')
  const projectId = useRef<string | null>(null)
  const ready = useRef(false)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null))
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !user) { ready.current = false; projectId.current = null; return }
    let cancelled = false
    ;(async () => {
      const { data, error } = await supabase.from('projects').select('*').eq('owner_id', user.id).order('created_at').limit(1).maybeSingle()
      if (cancelled) return
      if (error) { setStatus('error'); return }
      if (data) {
        projectId.current = data.id
        const a = data.answers ?? {}
        apply({ answers: a.answers ?? snap.answers, overrides: data.overrides ?? {}, margin: data.margin, target: data.target, hasBudget: a.hasBudget ?? false, tasks: a.tasks ?? snap.tasks, guests: a.guests ?? snap.guests, providers: a.providers ?? snap.providers, couple: { name: data.name ?? '', partner: data.partner ?? '', date: data.wedding_date ?? '' } })
      } else {
        const meta = user.user_metadata ?? {}
        const couple = snap.couple.name ? snap.couple : { name: meta.name ?? '', partner: meta.partner ?? '', date: meta.date ?? '' }
        const { data: row, error: insertError } = await supabase.from('projects').insert(toRow({ ...snap, couple })).select('id').single()
        if (cancelled) return
        if (insertError || !row) { setStatus('error'); return }
        projectId.current = row.id
        apply({ ...snap, couple })
      }
      ready.current = true
      setStatus('saved')
    })()
    return () => { cancelled = true }
  }, [user?.id])

  const body = JSON.stringify(toRow(snap))
  useEffect(() => {
    if (!supabase || !ready.current || !projectId.current) return
    setStatus('saving')
    const timer = window.setTimeout(async () => {
      const { error } = await supabase!.from('projects').update({ ...toRow(snap), updated_at: new Date().toISOString() }).eq('id', projectId.current!)
      setStatus(error ? 'error' : 'saved')
    }, 800)
    return () => window.clearTimeout(timer)
  }, [body])

  return {
    enabled: supabase !== null, user, status,
    async signUp(email: string, password: string, couple: Couple): Promise<Result> {
      if (!supabase) return { error: 'Supabase n’est pas configuré.' }
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: couple } })
      return error ? { error: friendly(error.message) } : { needsConfirm: !data.session }
    },
    async signIn(email: string, password: string): Promise<Result> {
      if (!supabase) return { error: 'Supabase n’est pas configuré.' }
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      return error ? { error: friendly(error.message) } : {}
    },
    async signOut() { await supabase?.auth.signOut(); window.location.hash = '#accueil'; window.location.reload() },
  }
}
export type Cloud = ReturnType<typeof useCloud>

const field = 'min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink hover:border-clay'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-salmon px-5 py-2.5 text-center text-sm font-bold text-ink hover:bg-blush'

export function LoginForm({ cloud }: { cloud: Cloud }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  if (cloud.user) return <div className="mt-5"><p className="text-sm font-bold">Vous êtes connecté·e ({cloud.user.email}).</p><a className={`${button} mt-3`} href="#espace/tableau">Ouvrir mon espace</a></div>
  async function submit(event: FormEvent) {
    event.preventDefault()
    const result = await cloud.signIn(email, password)
    if (result.error) setMessage(result.error)
    else window.location.hash = '#espace/tableau'
  }
  return <form className="mt-5 grid gap-3.5" onSubmit={submit}>
    <label className="grid gap-1.5 text-sm font-bold">Adresse e-mail<input className={field} type="email" required autoComplete="email" value={email} onChange={e => setEmail(e.currentTarget.value)} /></label>
    <label className="grid gap-1.5 text-sm font-bold">Mot de passe<input className={field} type="password" required autoComplete="current-password" value={password} onChange={e => setPassword(e.currentTarget.value)} /></label>
    {message && <p role="alert" className="rounded-xl bg-blush/40 px-4 py-3 text-sm font-bold">{message}</p>}
    <button className={button} type="submit">Se connecter</button>
    <p className="text-sm text-muted">Pas encore de compte ? <a className="font-bold text-clay-deep underline" href="#compte">Créer mon espace</a></p>
  </form>
}
