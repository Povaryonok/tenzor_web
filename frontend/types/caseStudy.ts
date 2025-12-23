export interface CaseStudy {
  id: string
  slug: string
  title: string
  industry: string
  shortDescription: string
  fullDescription: string
  clientChallenge: string
  solution: string
  implementation: string
  results: string
  clientQuote?: string
  clientName?: string
  clientPosition?: string
  kpis: { label: string; value: string }[]
  featured: boolean
  createdAt: string
}