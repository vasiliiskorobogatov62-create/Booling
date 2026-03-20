import type { PropsWithChildren } from 'react'

export default function Section({
  eyebrow,
  title,
  subtitle,
  children,
}: PropsWithChildren<{
  eyebrow?: string
  title: string
  subtitle?: string
}>) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          <header className="md:col-span-5">
            {eyebrow ? (
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                {eyebrow}
              </div>
            ) : null}
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-white/70">
                {subtitle}
              </p>
            ) : null}
          </header>
          <div className="md:col-span-7">{children}</div>
        </div>
      </div>
    </section>
  )
}

