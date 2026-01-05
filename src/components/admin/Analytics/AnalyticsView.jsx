import { Card } from '../../shared'
import { TrendingUp, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { mockAnalytics } from '../../../data/mockData'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

function AnalyticsView() {
  const COLORS = {
    primary: '#007d9b',
    accent: '#ff914b',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Analytics & Reporting
        </h1>
        <p className="text-slate-600">
          Track workflow performance and service delivery metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Avg Days to Service</p>
                <p className="font-display text-3xl font-bold text-slate-900">
                  {mockAnalytics.intakeMetrics.averageDaysToService}
                </p>
                <p className="text-xs text-success-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  12% improvement
                </p>
              </div>
              <div className="p-2 bg-primary-100 rounded-lg">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Auth Compliance</p>
                <p className="font-display text-3xl font-bold text-slate-900">
                  {mockAnalytics.authorizationCompliance.caughtBeforeExpiration}%
                </p>
                <p className="text-xs text-success-600 mt-1">Caught before expiry</p>
              </div>
              <div className="p-2 bg-success-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-success-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">QA Response Rate</p>
                <p className="font-display text-3xl font-bold text-slate-900">
                  {mockAnalytics.qualityAssuranceMetrics.responseRate}%
                </p>
                <p className="text-xs text-slate-600 mt-1">Family surveys</p>
              </div>
              <div className="p-2 bg-accent-100 rounded-lg">
                <Users className="w-5 h-5 text-accent-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Avg QA Score</p>
                <p className="font-display text-3xl font-bold text-slate-900">
                  {mockAnalytics.qualityAssuranceMetrics.averageScore}
                </p>
                <p className="text-xs text-success-600 mt-1">Out of 10</p>
              </div>
              <div className="p-2 bg-warning-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-warning-600" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Intake Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Intake to Service Timeline
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={mockAnalytics.intakeMetrics.preIntakeToActive}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" label={{ value: 'Days', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="days"
                  stroke={COLORS.primary}
                  strokeWidth={2}
                  dot={{ fill: COLORS.primary, r: 4 }}
                  name="Days to Service"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Authorization Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Authorization Expiration Alerts
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockAnalytics.authorizationCompliance.expirationAlerts}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="range" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="count" fill={COLORS.primary} name="Clients" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Survey Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Quality Assurance Scores
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockAnalytics.qualityAssuranceMetrics.surveyDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ score, percent }) => `${score} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  nameKey="score"
                >
                  {mockAnalytics.qualityAssuranceMetrics.surveyDistribution.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={[COLORS.success, COLORS.primary, COLORS.warning, COLORS.danger][index]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Staff Caseload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Staff Caseload Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockAnalytics.staffCaseload} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" stroke="#64748b" width={100} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                  formatter={(value) => `${value}%`}
                />
                <Legend />
                <Bar dataKey="percentage" fill={COLORS.accent} name="Utilization %" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
            Key Insights
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-success-50 border border-success-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-success-600" />
                <h3 className="font-semibold text-success-900">Authorization Management</h3>
              </div>
              <p className="text-sm text-success-800">
                94% of authorizations are renewed before expiration thanks to automated alerts
              </p>
            </div>

            <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <h3 className="font-semibold text-primary-900">Improved Efficiency</h3>
              </div>
              <p className="text-sm text-primary-800">
                Average intake-to-service time decreased by 12% with automated workflow
              </p>
            </div>

            <div className="p-4 bg-warning-50 border border-warning-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-5 h-5 text-warning-600" />
                <h3 className="font-semibold text-warning-900">Action Needed</h3>
              </div>
              <p className="text-sm text-warning-800">
                22% survey non-response rate - consider adjusting reminder schedule
              </p>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default AnalyticsView
