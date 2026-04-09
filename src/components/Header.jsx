import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="w-full">
      {/* Top bar */}
      <div className="bg-primary text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-3">
            <span>📞 +880 1700-000000</span>
            <span>✉️ info@scholarshipcenter.com.bd</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="border border-white px-2 py-0.5 rounded text-xs hover:bg-white hover:text-primary transition">বাংলা</button>
            <button className="border border-white px-2 py-0.5 rounded text-xs hover:bg-white hover:text-primary transition">EN</button>
            <Link to="/login" className="bg-accent text-white px-3 py-1 rounded text-xs hover:bg-yellow-500 transition">লগইন</Link>
            <Link to="/login" className="bg-white text-primary px-3 py-1 rounded text-xs hover:bg-gray-100 transition">রেজিস্ট্রেশন</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">বৃ</div>
            <div>
              <div className="text-primary font-bold text-lg leading-tight">বৃত্তি কেন্দ্র</div>
              <div className="text-gray-500 text-xs">Scholarship Center</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-6 text-sm font-medium">
            {[
              { label: 'হোম', to: '/' },
              { label: 'বৃত্তি সমূহ', to: '/scholarships' },
              { label: 'আবেদন করুন', to: '/scholarships' },
              { label: 'ফলাফল', to: '/scholarships' },
              { label: 'যোগাযোগ', to: '/' },
            ].map((item) => (
              <li key={item.label}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-700 hover:text-primary transition'
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-2">
            {[
              { label: 'হোম', to: '/' },
              { label: 'বৃত্তি সমূহ', to: '/scholarships' },
              { label: 'আবেদন করুন', to: '/scholarships' },
              { label: 'ফলাফল', to: '/scholarships' },
              { label: 'যোগাযোগ', to: '/' },
            ].map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                className="block py-2 text-gray-700 hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
