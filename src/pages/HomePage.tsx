import BookingForm from '../components/BookingForm'
import Section from '../components/section/Section'
import { Link } from 'react-router-dom'

function StatCard({
  title,
  value,
  note,
}: {
  title: string
  value: string
  note?: string
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
      <div className="text-sm font-semibold text-white/70">{title}</div>
      <div className="mt-3 text-3xl font-bold tracking-tight">{value}</div>
      {note ? <div className="mt-2 text-sm text-white/70">{note}</div> : null}
    </div>
  )
}

function FeatureCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{text}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/75">
                4 дорожки в центре Ставрополя
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.1rem]">
                Забронируйте дорожку за пару минут — подтверждение по телефону
              </h1>

              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-white/70">
                Честная цена как есть: <span className="font-semibold text-white">1500 ₽/час</span>. Бесплатная обувь для всей
                компании. В день рождения — скидка <span className="font-semibold text-white">20%</span>.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(99,102,241,0.35)] transition hover:bg-indigo-400"
                >
                  Занять дорожку на вечер
                </Link>
                <Link
                  to="/faq"
                  className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  Вопросы и ответы
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <StatCard title="Цена" value="1500 ₽/час" note="Без скрытых доплат" />
                <StatCard title="Включено" value="Бесплатная обувь" note="и комплект носков" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                <img
                  src="/hero-bowling.png"
                  alt="Боулинг-клуб"
                  className="h-56 w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Ставрополь, ТЦ «Галерея»
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">
                    4 дорожки. Честная цена. Быстрая бронь.
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="text-sm font-semibold text-white/70">Как работает бронь</div>
                <div className="mt-4 space-y-4">
                  <div className="flex gap-4">
                    <div className="mt-1 grid h-8 w-8 place-items-center rounded-xl bg-indigo-500/15 text-xs font-bold text-indigo-300">
                      1
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Вы выбираете время</div>
                      <div className="mt-1 text-sm text-white/70">Заполняете форму на сайте</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 grid h-8 w-8 place-items-center rounded-xl bg-indigo-500/15 text-xs font-bold text-indigo-300">
                      2
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Мы подтверждаем бронь</div>
                      <div className="mt-1 text-sm text-white/70">
                        Звонком или сообщением — без «сюрпризов»
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 grid h-8 w-8 place-items-center rounded-xl bg-indigo-500/15 text-xs font-bold text-indigo-300">
                      3
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Приходите в ТЦ «Галерея»</div>
                      <div className="mt-1 text-sm text-white/70">Покажите фамилию на ресепшене</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-sm font-semibold">Скидка в день рождения</div>
                  <div className="mt-1 text-sm text-white/70">
                    Отметьте «день рождения» в форме — и мы учтём <span className="font-semibold text-white">20%</span>.
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="text-sm font-semibold text-white/70">Отзывы</div>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Три отзыва гостей — как было и что понравилось.
                </p>
                <Link
                  to="/testimonials"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  Читать отзывы
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Условия"
        title="Коротко и по делу: что вы получаете"
        subtitle="В стоимость входит аренда дорожки по честной цене. Всё остальное — без лишних сценариев."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureCard
            title="4 дорожки"
            text="Удобно собрать компанию. Подбираем время и формат под ваш вечер."
          />
          <FeatureCard
            title="1500 ₽/час"
            text="Цена за час аренды дорожки. Прозрачно: никаких «потом доплатите»."
          />
          <FeatureCard
            title="Бесплатная обувь"
            text="Обувь вашего размера + комплект носков для комфорта."
          />
          <FeatureCard
            title="20% в день рождения"
            text="Отметьте день рождения в форме бронирования — скидка учтётся при подтверждении."
          />
        </div>
      </Section>

      <Section
        eyebrow="Услуги"
        title="3 повода для идеального вечера"
        subtitle="Подберём формат под вас: от семейного праздника до корпоративной встречи."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureCard
            title="Детский боулинг без слез"
            text="Бортики поднимаются для детей, а лёгкие шары помогают быстрее почувствовать победу."
          />
          <FeatureCard
            title="Корпоратив «под ключ»"
            text="Встреча по времени: без ожиданий и лишней суеты. Помогаем собрать компанию и провести вечер комфортно."
          />
          <FeatureCard
            title="Зона для профи"
            text="Дорожки обслуживаются по регламенту — чтобы накат и траектория были предсказуемыми."
          />
        </div>
      </Section>

      <section id="booking" className="border-t border-white/10 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Бронирование
              </div>
              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Ваша дорожка уже ждёт
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Заполните форму — и мы подтвердим бронь по телефону/мессенджеру. Скидка 20% в день рождения
                учитывается при отметке в заявке.
              </p>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-white/70">Цена</div>
                    <div className="mt-2 text-3xl font-bold tracking-tight">1500 ₽/час</div>
                    <div className="mt-2 text-sm text-white/70">Бесплатная обувь включена</div>
                  </div>
                  <div className="mt-1 grid h-10 w-10 place-items-center rounded-2xl bg-indigo-500/15 text-indigo-300">
                    ₽
                  </div>
                </div>
                <div className="mt-4 text-xs text-white/55">
                  Подтверждение брони — звонком/сообщением. Тарифы/акции учитываем при заявке.
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
                <BookingForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

