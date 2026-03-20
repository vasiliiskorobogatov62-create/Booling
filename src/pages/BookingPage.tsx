import BookingForm from '../components/BookingForm'
import Section from '../components/section/Section'

export default function BookingPage() {
  return (
    <div>
      <Section
        eyebrow="Бронирование"
        title="Ваша дорожка уже ждёт"
        subtitle="Выберите дату и время — мы подтвердим бронь по телефону или сообщением."
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <BookingForm />
        </div>
      </Section>
    </div>
  )
}

