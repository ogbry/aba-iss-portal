import { useState } from 'react'
import { Card, Button, Badge, StatusBadge } from '../../shared'
import { Kanban, AlertCircle, Clock, CheckCircle, Users, FileText, ClipboardList, UserCheck, DollarSign, Construction } from 'lucide-react'
import { mockClients, mockAuthorizations, mockSurveys, getClientById, WORKFLOW_STAGES } from '../../../data/mockData'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { useParams } from 'react-router-dom'

function BoardsView() {
  const { boardId } = useParams()
  const [selectedBoard, setSelectedBoard] = useState(boardId || 'authorization')

  const boards = [
    { id: 'authorization', name: 'Authorization Tracking', icon: Clock, color: 'primary', status: 'active' },
    { id: 'pre-intake', name: 'Pre-Intake & Registration', icon: FileText, color: 'accent', status: 'active' },
    { id: 'waitlist', name: 'Waitlist Management', icon: Users, color: 'warning', status: 'active' },
    { id: 'qa', name: 'Quality Assurance', icon: CheckCircle, color: 'success', status: 'active' },
    { id: 'clinical-docs', name: 'Clinical Documentation', icon: ClipboardList, color: 'primary', status: 'wip' },
    { id: 'staff-assignment', name: 'Staff Assignment', icon: UserCheck, color: 'accent', status: 'wip' },
    { id: 'payment-tracking', name: 'Payment Tracking', icon: DollarSign, color: 'success', status: 'wip' },
  ]

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Workflow Boards
        </h1>
        <p className="text-slate-600">
          Monitor and manage clients across different workflow stages
        </p>
      </div>

      {/* Board Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {boards.map((board) => {
          const Icon = board.icon
          const isWIP = board.status === 'wip'
          return (
            <div key={board.id} className="relative">
              <Button
                variant={selectedBoard === board.id ? 'primary' : 'outline'}
                size="sm"
                onClick={() => !isWIP && setSelectedBoard(board.id)}
                icon={Icon}
                disabled={isWIP}
                className={isWIP ? 'opacity-60 cursor-not-allowed' : ''}
              >
                {board.name}
              </Button>
              {isWIP && (
                <Badge variant="warning" size="sm" className="absolute -top-2 -right-2">
                  WIP
                </Badge>
              )}
            </div>
          )
        })}
      </div>

      {/* Board Content */}
      {selectedBoard === 'authorization' && <AuthorizationBoard />}
      {selectedBoard === 'pre-intake' && <PreIntakeBoard />}
      {selectedBoard === 'waitlist' && <WaitlistBoard />}
      {selectedBoard === 'qa' && <QualityAssuranceBoard />}
      {(selectedBoard === 'clinical-docs' || selectedBoard === 'staff-assignment' || selectedBoard === 'payment-tracking') && <WorkInProgressBoard boardName={boards.find(b => b.id === selectedBoard)?.name} />}
    </div>
  )
}

// Authorization Tracking Board
function AuthorizationBoard() {
  const columns = [
    { id: 'active', name: 'Active', color: 'success', filter: (a) => a.daysUntilExpiration > 14 },
    { id: 'expiring-14', name: 'Expiring (14 days)', color: 'warning', filter: (a) => a.daysUntilExpiration <= 14 && a.daysUntilExpiration > 7 },
    { id: 'expiring-7', name: 'Expiring (7 days)', color: 'warning', filter: (a) => a.daysUntilExpiration <= 7 && a.daysUntilExpiration > 3 },
    { id: 'critical', name: 'Critical (3 days)', color: 'danger', filter: (a) => a.daysUntilExpiration <= 3 && a.daysUntilExpiration > 0 },
    { id: 'expired', name: 'Expired', color: 'danger', filter: (a) => a.daysUntilExpiration <= 0 },
  ]

  return (
    <div className="space-y-4">
      {/* Alert Banner */}
      <Card padding="md" className="bg-warning-50 border-warning-200">
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-warning-700" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-warning-900">
              Automated Alert System Active
            </p>
            <p className="text-xs text-warning-800">
              Families and staff receive automatic notifications at 14, 7, and 3 days before expiration
            </p>
          </div>
        </div>
      </Card>

      {/* Board Columns */}
      <div className="grid grid-cols-5 gap-4">
        {columns.map((column) => {
          const authorizations = mockAuthorizations.filter(column.filter)

          return (
            <div key={column.id} className="space-y-3">
              {/* Column Header */}
              <div className={`bg-${column.color}-100 border border-${column.color}-200 rounded-lg p-3`}>
                <div className="flex items-center justify-between">
                  <h3 className={`font-semibold text-${column.color}-900 text-sm`}>
                    {column.name}
                  </h3>
                  <span className={`text-xs font-bold text-${column.color}-700 bg-${column.color}-200 px-2 py-0.5 rounded-full`}>
                    {authorizations.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="space-y-2">
                {authorizations.map((auth) => {
                  const client = getClientById(auth.clientId)
                  return (
                    <motion.div
                      key={auth.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.02, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      className="bg-white border border-slate-200 rounded-lg p-3 cursor-pointer hover:border-primary-300 transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-slate-900 text-sm">{client?.childName}</h4>
                        {auth.daysUntilExpiration <= 7 && (
                          <AlertCircle className={`w-4 h-4 ${
                            auth.daysUntilExpiration <= 3 ? 'text-danger-600' : 'text-warning-600'
                          }`} />
                        )}
                      </div>
                      <div className="space-y-1 text-xs text-slate-600">
                        <p><strong>MCO:</strong> {auth.mco}</p>
                        <p><strong>Auth #:</strong> {auth.authNumber}</p>
                        <p><strong>Expires:</strong> {format(new Date(auth.endDate), 'MMM d, yyyy')}</p>
                        <p><strong>Units:</strong> {auth.unitsUsed}/{auth.unitsAuthorized}</p>
                      </div>
                      <div className="mt-2 pt-2 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-700">
                            {auth.daysUntilExpiration > 0 ? `${auth.daysUntilExpiration} days left` : 'Expired'}
                          </span>
                          <StatusBadge status={auth.status} size="sm" />
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
                {authorizations.length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No items</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Pre-Intake & Registration Board
function PreIntakeBoard() {
  const columns = [
    { id: 'new', name: 'New Submissions', clients: mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.PRE_INTAKE) },
    { id: 'bh-review', name: 'BH Review', clients: mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.BH_REVIEW) },
    { id: 'insurance', name: 'Insurance Verification', clients: mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.INSURANCE_VERIFICATION) },
    { id: 'eob', name: 'EOB Sent', clients: mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.EOB_SENT) },
    { id: 'registration', name: 'Registration', clients: mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.REGISTRATION) },
  ]

  return (
    <div className="space-y-4">
      <Card padding="md" className="bg-primary-50 border-primary-200">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-primary-700" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-primary-900">
              Automated Intake Processing
            </p>
            <p className="text-xs text-primary-800">
              Families receive automatic EOB letters and registration reminders after 3 days
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-5 gap-4">
        {columns.map((column, idx) => (
          <div key={column.id} className="space-y-3">
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 text-sm">{column.name}</h3>
                <span className="text-xs font-bold text-slate-700 bg-slate-200 px-2 py-0.5 rounded-full">
                  {column.clients.length}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              {column.clients.map((client) => (
                <motion.div
                  key={client.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white border border-slate-200 rounded-lg p-3 cursor-pointer hover:border-primary-300"
                >
                  <h4 className="font-semibold text-slate-900 text-sm mb-2">{client.childName}</h4>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p><strong>Family:</strong> {client.familyName}</p>
                    <p><strong>Insurance:</strong> {client.insurance.carrier}</p>
                    <p><strong>Submitted:</strong> {format(new Date(client.dateEnrolled), 'MMM d')}</p>
                  </div>
                </motion.div>
              ))}
              {column.clients.length === 0 && (
                <div className="text-center py-8 text-slate-400 text-sm">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No items</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Waitlist Management Board
function WaitlistBoard() {
  const waitlistClients = mockClients.filter(c => c.currentStage === WORKFLOW_STAGES.WAITLIST)
  const onHoldClients = [] // Could add mock data for this
  const readyToAssignClients = []

  return (
    <div className="space-y-4">
      <Card padding="md" className="bg-warning-50 border-warning-200">
        <div className="flex items-center gap-3">
          <Users className="w-5 h-5 text-warning-700" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-warning-900">
              Automated Waitlist Management
            </p>
            <p className="text-xs text-warning-800">
              Families receive position updates weekly and 30-day hold confirmations automatically
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        <div className="space-y-3">
          <div className="bg-warning-100 border border-warning-200 rounded-lg p-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-warning-900 text-sm">Active Waitlist</h3>
              <span className="text-xs font-bold text-warning-700 bg-warning-200 px-2 py-0.5 rounded-full">
                {waitlistClients.length}
              </span>
            </div>
          </div>
          <div className="space-y-2">
            {waitlistClients.map((client, idx) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white border border-slate-200 rounded-lg p-3 cursor-pointer hover:border-warning-300"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-slate-900 text-sm">{client.childName}</h4>
                  <Badge variant="warning" size="sm">#{client.waitlistPosition}</Badge>
                </div>
                <div className="space-y-1 text-xs text-slate-600">
                  <p><strong>Added:</strong> {format(new Date(client.dateEnrolled), 'MMM d, yyyy')}</p>
                  <p><strong>Service:</strong> ABA Therapy</p>
                  <p><strong>Est. Wait:</strong> {client.waitlistPosition * 2} weeks</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {['Staff Available', 'Ready to Assign', 'On Hold'].map((columnName) => (
          <div key={columnName} className="space-y-3">
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 text-sm">{columnName}</h3>
                <span className="text-xs font-bold text-slate-700 bg-slate-200 px-2 py-0.5 rounded-full">
                  0
                </span>
              </div>
            </div>
            <div className="text-center py-8 text-slate-400 text-sm">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No items</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Quality Assurance Board
function QualityAssuranceBoard() {
  const columns = [
    { id: 'scheduled', name: 'Scheduled', surveys: mockSurveys.filter(s => s.status === 'scheduled') },
    { id: 'sent', name: 'Sent', surveys: mockSurveys.filter(s => s.status === 'sent') },
    { id: 'completed', name: 'Completed', surveys: mockSurveys.filter(s => s.status === 'completed' && s.responseType === 'positive') },
    { id: 'negative', name: 'Negative Response', surveys: mockSurveys.filter(s => s.responseType === 'negative') },
  ]

  return (
    <div className="space-y-4">
      <Card padding="md" className="bg-success-50 border-success-200">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-success-700" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-success-900">
              Automated Survey Distribution
            </p>
            <p className="text-xs text-success-800">
              Surveys sent automatically at 5, 30, 60, 180, 365 days with 2-day reminders
            </p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-4 gap-4">
        {columns.map((column) => {
          const colorMap = {
            'scheduled': 'slate',
            'sent': 'primary',
            'completed': 'success',
            'negative': 'danger'
          }
          const color = colorMap[column.id]

          return (
            <div key={column.id} className="space-y-3">
              <div className={`bg-${color}-100 border border-${color}-200 rounded-lg p-3`}>
                <div className="flex items-center justify-between">
                  <h3 className={`font-semibold text-${color}-900 text-sm`}>{column.name}</h3>
                  <span className={`text-xs font-bold text-${color}-700 bg-${color}-200 px-2 py-0.5 rounded-full`}>
                    {column.surveys.length}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {column.surveys.map((survey) => {
                  const client = getClientById(survey.clientId)
                  return (
                    <motion.div
                      key={survey.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.02 }}
                      className={`bg-white border border-slate-200 rounded-lg p-3 cursor-pointer hover:border-${color}-300`}
                    >
                      <h4 className="font-semibold text-slate-900 text-sm mb-2">{client?.childName}</h4>
                      <div className="space-y-1 text-xs text-slate-600">
                        <p><strong>Type:</strong> {survey.dayTrigger}-day survey</p>
                        {survey.sentDate && (
                          <p><strong>Sent:</strong> {format(new Date(survey.sentDate), 'MMM d')}</p>
                        )}
                        {survey.score && (
                          <p><strong>Score:</strong> {survey.score}/10</p>
                        )}
                      </div>
                      {survey.responseType === 'negative' && (
                        <div className="mt-2 pt-2 border-t border-danger-100">
                          <Badge variant="danger" size="sm">
                            <AlertCircle className="w-3 h-3" />
                            Requires Follow-up
                          </Badge>
                        </div>
                      )}
                    </motion.div>
                  )
                })}
                {column.surveys.length === 0 && (
                  <div className="text-center py-8 text-slate-400 text-sm">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No items</p>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Work In Progress Board Placeholder
function WorkInProgressBoard({ boardName }) {
  return (
    <div className="space-y-4">
      <Card padding="xl" className="bg-gradient-to-br from-warning-50 to-accent-50 border-warning-200">
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Construction className="w-10 h-10 text-warning-600" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900 mb-3">
            🚧 Work in Progress
          </h2>
          <p className="text-lg text-slate-700 mb-2">
            <strong>{boardName}</strong> is currently under development
          </p>
          <p className="text-slate-600 max-w-2xl mx-auto mb-6">
            This board will include advanced workflow management features based on your process diagram.
            It's being built to perfectly match your ABA/ISS workflow requirements.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-warning-300 rounded-lg">
            <Badge variant="warning">Coming Soon</Badge>
            <span className="text-sm text-slate-600">Expected in next release</span>
          </div>

          {/* Preview Features */}
          <div className="mt-8 max-w-3xl mx-auto">
            <h3 className="font-semibold text-slate-900 mb-4">Planned Features:</h3>
            <div className="grid md:grid-cols-3 gap-4 text-left">
              {boardName === 'Clinical Documentation' && (
                <>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <ClipboardList className="w-5 h-5 text-primary-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Plan Approval Workflow</p>
                    <p className="text-xs text-slate-600 mt-1">BCBA plan submission and supervisor approval</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <FileText className="w-5 h-5 text-primary-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">MCO Submission Tracking</p>
                    <p className="text-xs text-slate-600 mt-1">Track plan submissions to MCO</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <AlertCircle className="w-5 h-5 text-primary-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Automated Reminders</p>
                    <p className="text-xs text-slate-600 mt-1">Every 2 days for pending submissions</p>
                  </div>
                </>
              )}
              {boardName === 'Staff Assignment' && (
                <>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <Users className="w-5 h-5 text-accent-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Availability Tracking</p>
                    <p className="text-xs text-slate-600 mt-1">Monitor staff capacity and caseloads</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <UserCheck className="w-5 h-5 text-accent-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Accept/Decline Workflow</p>
                    <p className="text-xs text-slate-600 mt-1">Staff acceptance tracking and reassignment</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <Clock className="w-5 h-5 text-accent-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Scheduler Integration</p>
                    <p className="text-xs text-slate-600 mt-1">Direct care staff session scheduling</p>
                  </div>
                </>
              )}
              {boardName === 'Payment Tracking' && (
                <>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <DollarSign className="w-5 h-5 text-success-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Private Pay Decision</p>
                    <p className="text-xs text-slate-600 mt-1">Payment method determination workflow</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <CheckCircle className="w-5 h-5 text-success-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Payment Reconciliation</p>
                    <p className="text-xs text-slate-600 mt-1">Automatic payment tracking and reconciliation</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-slate-200">
                    <AlertCircle className="w-5 h-5 text-success-600 mb-2" />
                    <p className="text-sm font-medium text-slate-900">Due Date Reminders</p>
                    <p className="text-xs text-slate-600 mt-1">Automated payment reminders</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default BoardsView
