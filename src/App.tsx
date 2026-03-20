import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLeadsPage from './pages/AdminLeadsPage'
import BookingConfirmPage from './pages/BookingConfirmPage'
import BookingPage from './pages/BookingPage'
import FaqPage from './pages/FaqPage'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import TestimonialsPage from './pages/TestimonialsPage'
import SiteLayout from './components/SiteLayout'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/booking-confirm" element={<BookingConfirmPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/admin/leads" element={<AdminLeadsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
