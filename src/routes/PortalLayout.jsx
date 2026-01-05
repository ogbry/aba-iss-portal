import { Outlet, Link, useLocation } from 'react-router-dom'
import { Home, FileText, Clock, Calendar, CreditCard, ClipboardCheck, MessageSquare, Bell, User, ArrowLeft } from 'lucide-react'

function PortalLayout() {
  const location = useLocation()

  const navItems = [
    { path: '/portal/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/portal/intake', icon: FileText, label: 'Intake' },
    { path: '/portal/waitlist', icon: Clock, label: 'Waitlist' },
    { path: '/portal/services', icon: Calendar, label: 'Services' },
    { path: '/portal/payments', icon: CreditCard, label: 'Payments' },
    { path: '/portal/quality-assurance', icon: ClipboardCheck, label: 'Quality Assurance' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Demo Mode Banner */}
      <div className="bg-warning-500 text-white px-4 py-2 text-center text-sm font-medium">
        DEMO MODE - Sample Data Only
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-slate-600 hover:text-slate-900 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-xl font-semibold text-primary-700">
                Family Portal
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full"></span>
              </button>
              <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Sarah Johnson</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <nav className="w-64 flex-shrink-0">
            <div className="card p-2 sticky top-6">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-700 font-medium'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default PortalLayout
