import { Card, Button, StatusBadge, ProgressBar } from '../../shared'
import { AlertCircle, TrendingUp, Users, Clock, CheckCircle, Zap, FileText, Calendar } from 'lucide-react'
import { mockClients, mockAuthorizations, mockSurveys, mockStaff, mockAnalytics, WORKFLOW_STAGES } from '../../../data/mockData'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function AdminDashboard() {
  // Calculate metrics
  const totalClients = mockClients.length
  const activeClients = mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.ACTIVE_SERVICES).length
  const waitlistClients = mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.WAITLIST).length
  const preIntakeClients = mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.PRE_INTAKE).length

  // Urgent items
  const expiringAuths = mockAuthorizations.filter(a => a.daysUntilExpiration <= 7)
  const negativeSurveys = mockSurveys.filter(s => s.responseType === 'negative')
  const pendingRegistrations = mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.REGISTRATION)

  // Staff utilization
  const avgStaffUtilization = Math.round(
    mockStaff.reduce((acc, s) => acc + (s.caseload / s.maxCaseload) * 100, 0) / mockStaff.length
  )

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">
          Dashboard Overview
        </h1>
        <p className="text-slate-600">
          Monitor workflow, track critical items, and manage client services
        </p>
      </motion.div>

      {/* Urgent Alerts */}
      {(expiringAuths.length > 0 || negativeSurveys.length > 0) && (
        <motion.div variants={itemVariants}>
          <Card padding="lg" className="bg-danger-50 border-danger-200">
            <div className="flex items-start gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-danger-700 flex-shrink-0" />
              <div className="flex-1">
                <h2 className="font-display text-lg font-semibold text-danger-900 mb-1">
                  Urgent Items Requiring Attention
                </h2>
                <p className="text-sm text-danger-800">
                  {expiringAuths.length + negativeSurveys.length} critical items need immediate action
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {expiringAuths.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-danger-200">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-slate-900 text-sm">Authorizations Expiring</p>
                    <span className="text-lg font-bold text-danger-600">{expiringAuths.length}</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">Within 7 days</p>
                  <Button size="sm" variant="danger" className="w-full">View Details</Button>
                </div>
              )}
              {negativeSurveys.length > 0 && (
                <div className="bg-white rounded-lg p-3 border border-danger-200">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-slate-900 text-sm">Negative Survey Responses</p>
                    <span className="text-lg font-bold text-danger-600">{negativeSurveys.length}</span>
                  </div>
                  <p className="text-xs text-slate-600 mb-2">Requires follow-up</p>
                  <Button size="sm" variant="danger" className="w-full">Review Surveys</Button>
                </div>
              )}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Quick Stats Grid */}
      <motion.div variants={itemVariants} className="grid md:grid-cols-4 gap-4">
        {/* Total Clients */}
        <Card hover padding="md">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 mb-1">Total Clients</p>
              <p className="font-display text-3xl font-bold text-slate-900">{totalClients}</p>
              <p className="text-xs text-success-600 mt-1 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                +2 this week
              </p>
            </div>
            <div className="p-2 bg-primary-100 rounded-lg">
              <Users className="w-5 h-5 text-primary-600" />
            </div>
          </div>
        </Card>

        {/* Active Services */}
        <Card hover padding="md">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 mb-1">Active Services</p>
              <p className="font-display text-3xl font-bold text-slate-900">{activeClients}</p>
              <p className="text-xs text-slate-600 mt-1">{Math.round((activeClients / totalClients) * 100)}% of total</p>
            </div>
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-success-600" />
            </div>
          </div>
        </Card>

        {/* Waitlist */}
        <Card hover padding="md">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 mb-1">On Waitlist</p>
              <p className="font-display text-3xl font-bold text-slate-900">{waitlistClients}</p>
              <p className="text-xs text-slate-600 mt-1">Avg wait: 4-6 weeks</p>
            </div>
            <div className="p-2 bg-warning-100 rounded-lg">
              <Clock className="w-5 h-5 text-warning-600" />
            </div>
          </div>
        </Card>

        {/* Staff Utilization */}
        <Card hover padding="md">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 mb-1">Staff Utilization</p>
              <p className="font-display text-3xl font-bold text-slate-900">{avgStaffUtilization}%</p>
              <ProgressBar progress={avgStaffUtilization} max={100} size="sm" variant="auto" className="mt-2" />
            </div>
            <div className="p-2 bg-accent-100 rounded-lg">
              <Zap className="w-5 h-5 text-accent-600" />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Workflow Pipeline */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Client Pipeline
              </h2>
              <Link to="/admin/boards">
                <Button variant="ghost" size="sm">View Boards</Button>
              </Link>
            </div>
            <div className="space-y-3">
              {Object.entries(mockAnalytics.intakeMetrics.currentPipeline).map(([stage, count]) => (
                <div key={stage} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-slate-900">{stage}</span>
                      <span className="text-sm font-semibold text-slate-900">{count}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all"
                        style={{ width: `${(count / totalClients) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Recent Activity
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-success-50 rounded-lg">
                <div className="w-8 h-8 bg-success-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Authorization Approved</p>
                  <p className="text-xs text-slate-600">Noah Thompson - Cigna (AUTH-2024-003)</p>
                  <p className="text-xs text-slate-500 mt-1">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-primary-50 rounded-lg">
                <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">New Registration Completed</p>
                  <p className="text-xs text-slate-600">Aarav Patel - Ready for BH review</p>
                  <p className="text-xs text-slate-500 mt-1">5 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg">
                <div className="w-8 h-8 bg-warning-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Survey Alert</p>
                  <p className="text-xs text-slate-600">Lily Chen - Negative response (180-day survey)</p>
                  <p className="text-xs text-slate-500 mt-1">1 day ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-accent-50 rounded-lg">
                <div className="w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Staff Assignment</p>
                  <p className="text-xs text-slate-600">Emma Johnson - Michael Stevens (BCBA) assigned</p>
                  <p className="text-xs text-slate-500 mt-1">2 days ago</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            <Link to="/admin/boards/pre-intake">
              <Button variant="outline" className="w-full justify-start" icon={FileText}>
                Review Intakes
              </Button>
            </Link>
            <Link to="/admin/boards/authorization">
              <Button variant="outline" className="w-full justify-start" icon={Clock}>
                Check Authorizations
              </Button>
            </Link>
            <Link to="/admin/automation">
              <Button variant="outline" className="w-full justify-start" icon={Zap}>
                Automation Center
              </Button>
            </Link>
            <Link to="/admin/analytics">
              <Button variant="outline" className="w-full justify-start" icon={TrendingUp}>
                View Analytics
              </Button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

export default AdminDashboard
