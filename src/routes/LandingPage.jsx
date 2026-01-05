import { Link } from 'react-router-dom'
import { Users, Shield, Activity } from 'lucide-react'

function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Demo Mode Banner */}
      <div className="bg-warning-500 text-white px-4 py-2 text-center text-sm font-medium">
        DEMO MODE - This is a prototype with sample data only
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl font-bold text-primary-700 mb-4">
            ABA/ISS Workflow Management
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Streamlined workflow automation for behavioral health services - from intake to quality assurance
          </p>
        </div>

        {/* View Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Family Portal */}
          <Link
            to="/portal/dashboard"
            className="card card-hover p-8 group cursor-pointer"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6 group-hover:bg-primary-200 transition-colors">
              <Users className="w-8 h-8 text-primary-600" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 mb-3">
              Family Portal
            </h2>
            <p className="text-slate-600 mb-4">
              Access your dashboard, manage appointments, view service information, and communicate with your care team.
            </p>
            <div className="text-primary-600 font-medium group-hover:text-primary-700">
              Enter Portal →
            </div>
          </Link>

          {/* Admin Dashboard */}
          <Link
            to="/admin/dashboard"
            className="card card-hover p-8 group cursor-pointer"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-accent-100 rounded-full mb-6 group-hover:bg-accent-200 transition-colors">
              <Shield className="w-8 h-8 text-accent-600" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 mb-3">
              Admin Dashboard
            </h2>
            <p className="text-slate-600 mb-4">
              Manage workflow boards, track authorizations, monitor quality assurance, and view analytics.
            </p>
            <div className="text-accent-600 font-medium group-hover:text-accent-700">
              Enter Dashboard →
            </div>
          </Link>
        </div>

        {/* Features Highlight */}
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="w-6 h-6 text-primary-600" />
            <h3 className="font-display text-xl font-semibold text-slate-900">
              Key Features
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Automated Workflows</h4>
              <p className="text-sm text-slate-600">
                Streamline intake, authorization tracking, and quality assurance with smart automation
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Real-time Updates</h4>
              <p className="text-sm text-slate-600">
                Stay informed with automated notifications and status updates throughout the process
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Comprehensive Tracking</h4>
              <p className="text-sm text-slate-600">
                Monitor every step from pre-intake through service delivery and follow-up
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
