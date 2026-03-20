import { Outlet } from 'react-router-dom'
import Footer from './footer/Footer'
import Header from './header/Header'

export default function SiteLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--bg)] text-[var(--text-h)]">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

