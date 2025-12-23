export interface SubscriptionPlan {
  id: string
  name: string
  price: number
  currency: string
  period: 'month' | 'year'
  features: string[]
  maxUsers: number
  supportLevel: 'email' | 'priority' | 'dedicated'
  apiAccess: boolean
}

export interface UserSubscription {
  id: string
  plan: SubscriptionPlan
  status: 'active' | 'expired' | 'trial' | 'canceled'
  startDate: string
  endDate: string
  autoRenew: boolean
  paymentMethod?: string
}