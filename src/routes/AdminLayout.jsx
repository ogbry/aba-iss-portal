import { Outlet, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Kanban, Zap, BarChart3, GitBranch, Bell, Settings, User, ArrowLeft } from 'lucide-react'

function AdminLayout() {
  const location = useLocation()

  const navItems = [
    { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/boards', icon: Kanban, label: 'Boards' },
    { path: '/admin/workflow', icon: GitBranch, label: 'Workflow' },
    { path: '/admin/automation', icon: Zap, label: 'Automation' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Demo Mode Banner */}
      <div className="bg-warning-500 text-white px-4 py-2 text-center text-sm font-medium">
        DEMO MODE - Sample Data Only
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="text-slate-600 hover:text-slate-900 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="font-display text-xl font-semibold text-primary-700">
                Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
                </span>
              </button>
              <button className="p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="flex items-center gap-2 p-2 text-slate-600 hover:text-slate-900 transition-colors">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">Admin User</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar Navigation */}
          <nav className="w-64 flex-shrink-0">
            <div className="card p-2 sticky top-6">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname.startsWith(item.path)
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

export default AdminLayout
