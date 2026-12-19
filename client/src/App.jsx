import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AdminLayout } from './admin/AdminLayout'
import { DashboardPage } from './admin/dashboard/DashboardPage'
import { OrdersManagementPage } from './admin/orders/OrdersManagementPage'
import { MessagesManagementPage } from './admin/contact/MessagesManagementPage'
import { Footer } from './shared/components/Footer'
import { Header } from './shared/components/Header'
import { AboutPage } from './features/about/pages/AboutPage'
import { AdminLoginPage } from './features/auth/pages/AdminLoginPage'
import { ContactPage } from './features/contact/pages/ContactPage'
import { HomePage } from './features/home/pages/HomePage'
import { OrdersPage } from './features/orders/pages/OrdersPage'

function PublicLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="orders" element={<OrdersManagementPage />} />
          <Route path="inquiries" element={<MessagesManagementPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/order" element={<OrdersPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
