import { HeroSection } from "@/components/marketing/HeroSection";
import { FeaturesGrid } from "@/components/marketing/FeaturesGrid";
import { ContactForm } from "@/components/forms/ContactForm";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesGrid />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="mb-4 text-2xl font-semibold">
          Оставьте заявку — покажем платформу в действии
        </h2>
        <p className="mb-6 text-slate-300">
          Заполните форму, и менеджер подготовит персональную демонстрацию с
          учётом ваших бизнес-процессов.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
