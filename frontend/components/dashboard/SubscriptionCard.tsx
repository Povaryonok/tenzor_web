import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'

interface SubscriptionCardProps {
  name: string
  price: string
  period: string
  status: 'active' | 'expired' | 'trial'
  features: string[]
}

export default function SubscriptionCard({
  name,
  price,
  period,
  status,
  features,
}: SubscriptionCardProps) {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    expired: 'bg-red-100 text-red-800',
    trial: 'bg-yellow-100 text-yellow-800',
  }

  return (
    <Card>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="text-gray-600">{price} / {period}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
          {status === 'active' && 'Активна'}
          {status === 'expired' && 'Истекла'}
          {status === 'trial' && 'Пробный период'}
        </span>
      </div>

      <ul className="mb-6 space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center text-sm">
            <svg className="w-4 h-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <div className="flex space-x-3">
        <Button size="sm">Управление</Button>
        <Button variant="outline" size="sm">Скачать счёт</Button>
      </div>
    </Card>
  )
}