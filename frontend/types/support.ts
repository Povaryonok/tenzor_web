export interface SupportTicket {
  id: string
  subject: string
  message: string
  status: 'open' | 'in_progress' | 'closed'
  priority: 'low' | 'medium' | 'high'
  category: 'technical' | 'billing' | 'feature' | 'other'
  createdAt: string
  updatedAt: string
  replies: SupportReply[]
}

export interface SupportReply {
  id: string
  author: 'user' | 'agent'
  name: string
  message: string
  createdAt: string
}