export type ProductStatus = 'Live' | 'In Build' | 'Concept'

export type ProductCategory =
  | 'Professional'
  | 'Life Management'
  | 'Consumer · DUSK Hub'
  | 'Platform · Agents'

export interface Product {
  slug: string
  name: string
  tagline: string
  category: ProductCategory
  status: ProductStatus
  blurb: string
  who: string
  features: string[]
  live_url?: string
  badge?: string
}

export interface LeadPayload {
  name: string
  email: string
  org?: string
  product?: string
  intent: 'Demo' | 'Partner' | 'Invest' | 'Just curious'
  message?: string
}

export interface WaitlistPayload {
  email: string
  product: string
}
