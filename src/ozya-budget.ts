export const choices = {
  format: [
    { label: 'En petit comité', note: 'Une journée simple avec vos proches', value: 0.88 },
    { label: 'Journée classique', note: 'Cérémonie, dîner et soirée', value: 1 },
    { label: 'Week-end de mariage', note: 'Plus de temps ensemble, sur deux jours', value: 1.28 },
  ],
  venue: [
    { label: 'À domicile ou en plein air', note: 'Mobilier et installation à prévoir', value: 950 },
    { label: 'Salle de réception', note: 'Un espace à aménager à votre goût', value: 2450 },
    { label: 'Restaurant', note: 'Salle incluse dans le repas', value: 0 },
    { label: 'Domaine ou château', note: 'Un lieu dédié avec du caractère', value: 4900 },
  ],
  region: [
    { label: 'France métropolitaine hors Île-de-France', value: 1 },
    { label: 'Île-de-France', value: 1.2 },
    { label: 'Outre-mer', value: 1.1 },
    { label: 'Autre destination (tarif de base)', value: 1 },
  ],
  meal: [
    { label: 'Buffet convivial', note: 'Un repas en libre service', value: 45 },
    { label: 'Repas servi à table', note: 'Un dîner assis avec service', value: 72 },
    { label: 'Menu gastronomique', note: 'Un menu plus élaboré', value: 115 },
  ],
  drinks: [
    { label: 'Sans alcool', note: 'Eaux, jus et boissons sans alcool', value: 8 },
    { label: 'Vin et toast', note: 'De quoi accompagner le repas', value: 17 },
    { label: 'Bar et cocktails', note: 'Un choix plus large pour la soirée', value: 32 },
  ],
  service: [
    { label: 'L’essentiel', note: 'Quelques prestataires clés', value: 0.65 },
    { label: 'Équilibré', note: 'Photo, musique et décoration', value: 1 },
    { label: 'Plus complet', note: 'Des prestations plus poussées', value: 1.6 },
  ],
  vin: [
    { label: 'Pas de vin d’honneur', note: 'On passe directement au repas', value: 0 },
    { label: 'Vin d’honneur simple', note: 'Boissons et quelques bouchées', value: 9 },
    { label: 'Vin d’honneur complet', note: 'Cocktail salé et sucré, boissons variées', value: 22 },
  ],
  diy: [
    { label: 'Très peu', note: 'Nous déléguons l’essentiel', value: 0 },
    { label: 'Quelques éléments', note: 'Papeterie et quelques décors', value: 0.22 },
    { label: 'Une grande partie', note: 'Nous aimons créer de nos mains', value: 0.45 },
  ],
}

export const initialAnswers = { guests: 80, format: 1, venue: 1, region: 0, meal: 1, drinks: 1, service: 1, diy: 0, vin: 1 }
export type Answers = typeof initialAnswers
export const stages = ['Votre mariage', 'Le lieu', 'Repas et boissons', 'Les prestations']
export const posts = [
  { id: 'lieu', label: 'Lieu et installation', icon: 'venue', color: '#8C5E58' },
  { id: 'repas', label: 'Repas', icon: 'users', color: '#FF7E6B' },
  { id: 'boissons', label: 'Boissons', icon: 'spark', color: '#FFA69E' },
  { id: 'photo', label: 'Photo et musique', icon: 'calendar', color: '#A9F0D1' },
  { id: 'deco', label: 'Décoration et papeterie', icon: 'spark', color: '#FFA69E' },
  { id: 'tenues', label: 'Tenues et accessoires', icon: 'wallet', color: '#8C5E58' },
  { id: 'vin', label: 'Vin d’honneur', icon: 'spark', color: '#FFA69E' },
  { id: 'autres', label: 'Transport, voyage et divers', icon: 'calendar', color: '#8C5E58' },
] as const
export type Overrides = Partial<Record<(typeof posts)[number]['id'], number>>

export function estimate(a: Answers, overrides: Overrides, margin: number) {
  const format = choices.format[a.format].value
  const region = choices.region[a.region].value
  const service = choices.service[a.service].value
  const diy = choices.diy[a.diy].value
  const base = {
    lieu: choices.venue[a.venue].value * region * format,
    repas: a.guests * (choices.meal[a.meal].value + (a.venue === 2 ? 12 : 0)) * region * format,
    boissons: a.guests * choices.drinks[a.drinks].value * format,
    photo: 2300 * service * format,
    deco: (450 + 6 * a.guests) * service * (1 - diy) * format,
    tenues: 1100 * service,
    vin: a.guests * choices.vin[a.vin].value * region,
    autres: 0,
  }
  const lines = posts.map(post => ({ ...post, amount: overrides[post.id] ?? Math.round(base[post.id]) }))
  const fixed = lines.reduce((sum, line) => sum + (overrides[line.id] === undefined ? 0 : line.amount), 0)
  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0)
  const contingency = Math.round(subtotal * margin / 100)
  const total = subtotal + contingency
  const gap = Math.round((subtotal - fixed) * (1 + margin / 100) * 0.15)
  return { lines, subtotal, contingency, total, min: total - gap, max: total + gap }
}

export function exportBudget(a: Answers, result: ReturnType<typeof estimate>, target: number | null) {
  const rows = [['Poste', 'Valeur'], ['Nombre d’invités', a.guests], ...result.lines.map(line => [line.label, line.amount]), ['Marge pour imprévus', result.contingency], ['Total estimé', result.total], ...(target === null ? [] : [['Budget maximum', target]])]
  const url = URL.createObjectURL(new Blob(['\ufeff', rows.map(row => row.join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'ozya-budget-mariage.csv'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
