import { Button } from '@/components/common/Button'
import Link from 'next/link'

export default function CallToAction() {
  return (
    <section id="contact" className="py-16 bg-blue-600 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Готовы начать?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Оставьте заявку, и наш специалист свяжется с вами в течение часа.
        </p>
        <Link href="/(auth)/register">
          <Button size="lg">Зарегистрироваться</Button>
        </Link>
      </div>
    </section>
  )
}