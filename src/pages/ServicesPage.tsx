import Section from '../components/section/Section'
import { Link } from 'react-router-dom'

function ServiceCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
    </div>
  )
}

export default function ServicesPage() {
  return (
    <div>
      <Section
        eyebrow="Услуги"
        title="3 повода для идеального вечера"
        subtitle="Подберём формат под вас: от семейного праздника до корпоративной встречи."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Детский боулинг без слез"
            text="Бортики поднимаются для детей, а лёгкие шары помогают быстрее почувствовать победу."
          />
          <ServiceCard
            title="Корпоратив «под ключ»"
            text="Встреча по времени: без ожиданий и лишней суеты. Помогаем собрать компанию и провести вечер комфортно."
          />
          <ServiceCard
            title="Зона для профи"
            text="Дорожки обслуживаются по регламенту — чтобы накат и траектория были предсказуемыми."
          />
        </div>
      </Section>

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
          <div className="text-sm font-semibold">Нужна бронь на конкретное время?</div>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Выберите дату и время — мы подтвердим бронь по телефону или сообщением.
          </p>
          <Link
            to="/booking"
            className="mt-4 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-indigo-400"
          >
            Забронировать дорожку
          </Link>
        </div>
      </div>
    </div>
  )
}

