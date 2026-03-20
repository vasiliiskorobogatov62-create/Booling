import { Link } from 'react-router-dom'

const phoneDisplay = '+7 (938) 300-07-03'
const phoneTel = '+79383000703'

const yandexUrl =
  'https://yandex.com/maps/org/bouling/104793540515/?ll=41.969659%2C45.045362&z=16'
const twoGisUrl = 'https://2gis.ru/stavropol/firm/70000001104185354'

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <div className="text-lg font-bold">Боулинг-клуб в ТЦ «Галерея»</div>
            <p className="mt-2 text-sm text-white/70">
              4 дорожки в центре Ставрополя. Честная цена 1500 ₽/час, бесплатная обувь.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                href={`tel:${phoneTel}`}
              >
                {phoneDisplay}
              </a>
              <Link
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                to="/booking"
              >
                Забронировать
              </Link>
              <Link
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
                to="/faq"
              >
                FAQ
              </Link>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold text-white/85">Карты</div>
            <div className="mt-3 flex flex-col gap-2">
              <a
                className="text-sm text-white/70 underline decoration-white/20 underline-offset-4 hover:text-white"
                href={yandexUrl}
                target="_blank"
                rel="noreferrer"
              >
                Яндекс.Карты
              </a>
              <a
                className="text-sm text-white/70 underline decoration-white/20 underline-offset-4 hover:text-white"
                href={twoGisUrl}
                target="_blank"
                rel="noreferrer"
              >
                2ГИС
              </a>
            </div>
            <div className="mt-6 text-xs text-white/50">
              Адрес: Ставрополь, ТЦ «Галерея», 6 этаж
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Боулинг-клуб. Все права защищены.</div>
          <div className="flex flex-wrap gap-4">
            <span>Политика конфиденциальности</span>
            <span>Пользовательское соглашение</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

