export interface CompanyInfo {
  name: string
  description: string
  address: string
  phone: string
  email: string
  website: string
  foundingYear: number
  employees: number
  clientsCount: number
  projectsCompleted: number
}

export interface Partner {
  id: string
  name: string
  logo: string
  website?: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  year: number
  certificateUrl?: string
}