import { Card, Button, StatusBadge } from '../../shared'
import { ClipboardCheck, Star, Send, CheckCircle, Clock } from 'lucide-react'
import { getCurrentUserClient, mockSurveys } from '../../../data/mockData'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { useState } from 'react'

function QualityAssuranceView() {
  const client = getCurrentUserClient()
  const surveys = mockSurveys.filter(s => s.clientId === client.id)
  const pendingSurveys = surveys.filter(s => s.status === 'sent')
  const completedSurveys = surveys.filter(s => s.status === 'completed')
  const [selectedSurvey, setSelectedSurvey] = useState(null)

  const renderStars = (score) => {
    return (
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= score
                ? 'fill-warning-500 text-warning-500'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Quality Assurance
        </h1>
        <p className="text-slate-600">
          Complete surveys and provide feedback about your experience
        </p>
      </div>

      {/* Pending Surveys */}
      {pendingSurveys.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card padding="lg" className="border-accent-200 bg-accent-50">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <ClipboardCheck className="w-6 h-6 text-accent-700" />
                <div>
                  <h2 className="font-display text-lg font-semibold text-slate-900 mb-1">
                    Survey Pending
                  </h2>
                  <p className="text-sm text-slate-600">
                    Sent {format(new Date(pendingSurveys[0].sentDate), 'MMMM d, yyyy')} • {pendingSurveys[0].dayTrigger}-day survey
                  </p>
                </div>
              </div>
              <StatusBadge variant="warning" size="lg">
                <Clock className="w-3.5 h-3.5" />
                Awaiting Response
              </StatusBadge>
            </div>
            <p className="text-slate-700 mb-4">
              We'd love to hear about your experience! Your feedback helps us improve our services and ensure we're meeting your family's needs.
            </p>
            <Button variant="accent" icon={Send} onClick={() => setSelectedSurvey(pendingSurveys[0])}>
              Complete Survey
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Survey Milestones */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
            Survey Schedule
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            We'll send surveys at key milestones to ensure quality care throughout your journey with us.
          </p>
          <div className="space-y-2">
            {[5, 30, 60, 180, 365].map((days, index) => {
              const survey = surveys.find(s => s.dayTrigger === days)
              const isCompleted = survey?.status === 'completed'
              const isPending = survey?.status === 'sent'

              return (
                <div
                  key={days}
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    isCompleted ? 'bg-success-50' :
                    isPending ? 'bg-warning-50' :
                    'bg-slate-50'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-success-500' :
                    isPending ? 'bg-warning-500' :
                    'bg-slate-300'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-5 h-5 text-white" />
                    ) : isPending ? (
                      <Clock className="w-4 h-4 text-white" />
                    ) : (
                      <span className="text-sm font-bold text-white">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">{days}-Day Survey</p>
                    {survey && (
                      <p className="text-xs text-slate-600">
                        {isCompleted ? `Completed ${format(new Date(survey.completedDate), 'MMM d, yyyy')}` :
                         isPending ? `Sent ${format(new Date(survey.sentDate), 'MMM d, yyyy')}` : ''}
                      </p>
                    )}
                  </div>
                  {isCompleted && survey.score && (
                    <div className="text-right">
                      <p className="text-sm font-semibold text-slate-900">Score: {survey.score}/10</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>

      {/* Completed Surveys */}
      {completedSurveys.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Your Feedback History
            </h2>
            <div className="space-y-4">
              {completedSurveys.map((survey) => (
                <div key={survey.id} className="p-4 bg-slate-50 rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-slate-900">{survey.dayTrigger}-Day Survey</h3>
                      <p className="text-sm text-slate-600">
                        Completed on {format(new Date(survey.completedDate), 'MMMM d, yyyy')}
                      </p>
                    </div>
                    <StatusBadge variant={survey.responseType === 'positive' ? 'success' : 'danger'} size="sm">
                      {survey.responseType}
                    </StatusBadge>
                  </div>
                  <div className="mb-2">
                    <p className="text-xs font-medium text-slate-600 mb-1">Overall Satisfaction</p>
                    {renderStars(survey.score)}
                    <p className="text-sm font-semibold text-slate-900 mt-1">{survey.score}/10</p>
                  </div>
                  {survey.comments && (
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <p className="text-xs font-medium text-slate-600 mb-1">Your Comments</p>
                      <p className="text-sm text-slate-700 italic">"{survey.comments}"</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <Card padding="lg" className="bg-slate-50">
          <h3 className="font-display text-lg font-semibold text-slate-900 mb-3">
            Your Feedback Matters
          </h3>
          <p className="text-slate-600 mb-4">
            Your responses help us continually improve our services. All feedback is reviewed by our quality assurance team, and any concerns are addressed promptly.
          </p>
          <Button variant="outline">Contact Quality Assurance Team</Button>
        </Card>
      </motion.div>
    </div>
  )
}

export default QualityAssuranceView
