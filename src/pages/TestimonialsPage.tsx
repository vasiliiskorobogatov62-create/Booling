import Section from '../components/section/Section'
import { Link } from 'react-router-dom'

function ReviewCard({
  name,
  date,
  text,
}: {
  name: string
  date: string
  text: string
}) {
  return (
    <figure className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <figcaption className="flex flex-col gap-1">
        <div className="text-sm font-semibold text-white/85">{name}</div>
        <div className="text-xs text-white/60">{date}</div>
      </figcaption>
      <blockquote className="mt-4 text-sm leading-relaxed text-white/70">
        «{text}»
      </blockquote>
    </figure>
  )
}

export default function TestimonialsPage() {
  return (
    <div>
      <Section
        eyebrow="Отзывы"
        title="Что говорят гости"
        subtitle="Без маркетинга — только впечатления после игры."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ReviewCard
            name="Анастасия Г."
            date="11 января 2026"
            text="Очень порадовал визит в этот боулинг-клуб. Вежливый и внимательный персонал, хорошие дорожки, чистая обувь. Получили массу положительных эмоций, обязательно вернемся сюда снова!"
          />
          <ReviewCard
            name="Eva Svid"
            date="10 января 2026"
            text="Отличное место, чтобы провести время с друзьями. Вежливые администраторы, хорошо работающие дорожки. Спасибо большое, будем выбирать этот боулинг всегда."
          />
          <ReviewCard
            name="Оксана Иванова"
            date="7 января 2026"
            text="Недавно пришли в данный боулинг. Остались очень довольны: всё работало отлично, хороший сервис, приятная атмосфера."
          />
        </div>
      </Section>

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6">
        <div className="rounded-3xl border border-white/10 bg-black/20 p-6">
          <div className="text-sm font-semibold">Хотите так же?</div>
          <p className="mt-2 text-sm leading-relaxed text-white/70">
            Выберите время в форме бронирования — и мы подтвердим бронь по телефону/сообщению.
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

