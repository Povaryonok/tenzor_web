import { Card } from '@/components/common/Card'
import Link from 'next/link'

interface SupportTicket {
  id: string
  subject: string
  status: 'open' | 'in_progress' | 'closed'
  createdAt: string
}

interface SupportTicketListProps {
  tickets: SupportTicket[]
}

const statusMap = {
  open: { label: 'Новый', color: 'bg-blue-100 text-blue-800' },
  in_progress: { label: 'В работе', color: 'bg-yellow-100 text-yellow-800' },
  closed: { label: 'Закрыт', color: 'bg-green-100 text-green-800' },
}

export default function SupportTicketList({ tickets }: SupportTicketListProps) {
  if (tickets.length === 0) {
    return (
      <Card>
        <p className="text-gray-600 text-center py-8">У вас пока нет обращений в поддержку.</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {tickets.map((ticket) => (
        <Card key={ticket.id}>
          <div className="flex justify-between">
            <Link href={`/dashboard/support/${ticket.id}`} className="font-medium hover:underline">
              {ticket.subject}
            </Link>
            <span className={`px-2 py-1 rounded-full text-xs ${statusMap[ticket.status].color}`}>
              {statusMap[ticket.status].label}
            </span>
          </div>
          <div className="text-sm text-gray-500 mt-2">
            Создано: {new Date(ticket.createdAt).toLocaleDateString()}
          </div>
        </Card>
      ))}
    </div>
  )
}