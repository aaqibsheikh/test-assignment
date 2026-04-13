import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import ContactForm from './pages/ContactForm.jsx'
import { ProductProvider } from './context/ProductContext.jsx'
import './App.css'

export default function App() {
  return (
    <ProductProvider>
      <header className="app-header">
        <div className="header-inner">
          <span className="logo">ReactAssignment</span>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Dashboard
            </NavLink>
            <NavLink to="/form" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Contact Form
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/form" element={<ContactForm />} />
        </Routes>
      </main>
    </ProductProvider>
  )
}
