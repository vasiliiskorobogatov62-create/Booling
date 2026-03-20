export default function BookingForm() {
  return (
    <form
      name="bowling-booking"
      method="POST"
      action="https://formspree.io/f/xvzwyzqg"
      className="space-y-5"
    >
      <input
        type="hidden"
        name="_next"
        value="https://vasiliiskorobogatov62-create.github.io/Booling/#/booking-confirm"
      />
      <input type="text" name="_gotcha" style={{ display: 'none' }} />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="text-sm font-semibold text-white/85">Дата</div>
          <input
            required
            name="date"
            type="date"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </label>

        <label className="block">
          <div className="text-sm font-semibold text-white/85">Время</div>
          <input
            required
            name="time"
            type="time"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <div className="text-sm font-semibold text-white/85">Количество игроков</div>
          <input
            required
            name="players"
            type="number"
            min={1}
            max={10}
            inputMode="numeric"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="Например, 4"
          />
        </label>

        <label className="block">
          <div className="text-sm font-semibold text-white/85">Телефон для подтверждения</div>
          <input
            required
            name="phone"
            type="tel"
            inputMode="tel"
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
            placeholder="+7 (___) ___-__-__"
          />
        </label>
      </div>

      <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input type="checkbox" name="birthday" className="mt-1 h-5 w-5 accent-indigo-500" />
        <div className="text-sm text-white/80">
          У меня день рождения — хочу применить скидку <span className="font-bold text-white">20%</span>
          <div className="mt-1 text-xs text-white/55">
            Скидка учитывается при подтверждении брони.
          </div>
        </div>
      </label>

      <label className="block">
        <div className="text-sm font-semibold text-white/85">Комментарий (необязательно)</div>
        <textarea
          name="message"
          rows={3}
          className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/20"
          placeholder="Например, нужен вариант для детей / корпоратив и т.п."
        />
      </label>

      <label className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <input
          required
          type="checkbox"
          name="consent"
          className="mt-1 h-5 w-5 accent-indigo-500"
        />
        <div className="text-sm text-white/80">
          Я согласен(на) обработку персональных данных для связи по заявке
        </div>
      </label>

      <button
        type="submit"
        className="w-full rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-black shadow-[0_0_0_1px_rgba(99,102,241,0.35)] transition hover:bg-indigo-400"
      >
        Занять дорожку на вечер
      </button>

      <p className="text-xs text-white/55">
        Мы подтвердим бронь по телефону/мессенджеру и подскажем детали перед приходом.
      </p>
    </form>
  )
}

