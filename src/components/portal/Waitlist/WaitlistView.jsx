import { Card, Button, Badge } from '../../shared'
import { Clock, Users, Calendar, AlertCircle, CheckCircle, Pause, Play } from 'lucide-react'
import { getCurrentUserClient, mockClients } from '../../../data/mockData'
import { format, addDays } from 'date-fns'
import { motion } from 'framer-motion'
import { useState } from 'react'

function WaitlistView() {
  const client = getCurrentUserClient()
  const [status, setStatus] = useState('active') // active, paused
  const [showHoldConfirmation, setShowHoldConfirmation] = useState(false)

  // For this demo, let's use a waitlist client
  const waitlistClient = mockClients.find(c => c.currentStage === 'waitlist')
  const isOnWaitlist = client.currentStage === 'waitlist'

  // Calculate waitlist metrics
  const waitlistPosition = isOnWaitlist ? client.waitlistPosition : waitlistClient?.waitlistPosition || 3
  const estimatedWaitWeeks = waitlistPosition * 2 // 2 weeks per position
  const estimatedStartDate = addDays(new Date(), estimatedWaitWeeks * 7)

  const handlePauseServices = () => {
    setStatus('paused')
    setShowHoldConfirmation(false)
  }

  const handleResumeServices = () => {
    setStatus('active')
  }

  if (!isOnWaitlist && !waitlistClient) {
    return (
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-4">
          Waitlist Status
        </h1>
        <Card padding="lg">
          <div className="text-center py-8">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 text-success-500" />
            <h2 className="font-display text-xl font-semibold text-slate-900 mb-2">
              You're Currently Receiving Services
            </h2>
            <p className="text-slate-600 mb-4">
              You are not on the waitlist. Your services are active!
            </p>
            <Button variant="primary" onClick={() => window.location.href = '/portal/services'}>
              View Services
            </Button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Waitlist Status
        </h1>
        <p className="text-slate-600">
          Track your position and estimated service start date
        </p>
      </div>

      {/* Current Status Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card padding="lg" className="bg-gradient-to-br from-primary-50 to-white border-primary-200">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-slate-900 mb-1">
                Current Waitlist Position
              </h2>
              <p className="text-sm text-slate-600">
                Updated {format(new Date(), 'MMM d, yyyy')}
              </p>
            </div>
            <Badge variant={status === 'active' ? 'success' : 'warning'} size="lg">
              {status === 'active' ? 'Active' : 'On Hold'}
            </Badge>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-display text-5xl font-bold text-primary-700">
                  #{waitlistPosition}
                </span>
                <span className="text-slate-600">in line</span>
              </div>
              <p className="text-sm text-slate-600">
                There are {waitlistPosition - 1} families ahead of you
              </p>
            </div>

            <div className="flex-1 border-l border-slate-200 pl-8">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-accent-600" />
                <span className="font-semibold text-slate-900">Estimated Start</span>
              </div>
              <p className="font-display text-2xl font-bold text-accent-600">
                {format(estimatedStartDate, 'MMM d, yyyy')}
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Approximately {estimatedWaitWeeks} weeks
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* 30-Day Hold Notification */}
      {!showHoldConfirmation && status === 'active' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card padding="md" className="bg-warning-50 border-warning-200">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-warning-700 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-warning-900 mb-1">
                  30-Day Check-In Required
                </h3>
                <p className="text-sm text-warning-800 mb-3">
                  To maintain your position on the waitlist, please confirm every 30 days that you wish to continue services. Your next confirmation is due {format(addDays(new Date(), 7), 'MMM d, yyyy')}.
                </p>
                <div className="flex gap-2">
                  <Button size="sm" variant="primary">
                    Confirm & Continue
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowHoldConfirmation(true)}
                  >
                    Request Hold
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Hold Confirmation Modal */}
      {showHoldConfirmation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card padding="lg" className="border-warning-300">
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-3">
              Request Service Hold
            </h3>
            <p className="text-slate-600 mb-4">
              You can place your waitlist position on hold if you need to pause the enrollment process. Your position will be saved, but you won't be assigned to services until you resume.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
              <p className="text-sm font-medium text-slate-900 mb-2">
                What happens when you request a hold?
              </p>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Your current position (#{waitlistPosition}) will be saved</li>
                <li>• You can resume services at any time</li>
                <li>• You'll continue to receive important updates</li>
                <li>• No action required until you're ready to resume</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Button variant="warning" icon={Pause} onClick={handlePauseServices}>
                Confirm Hold
              </Button>
              <Button variant="outline" onClick={() => setShowHoldConfirmation(false)}>
                Cancel
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Paused Status */}
      {status === 'paused' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card padding="lg" className="bg-warning-50 border-warning-200">
            <div className="flex items-start gap-3">
              <Pause className="w-6 h-6 text-warning-700 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-warning-900 mb-2">
                  Services On Hold
                </h3>
                <p className="text-slate-700 mb-4">
                  Your waitlist position is currently on hold. When you're ready to resume, click the button below and you'll be moved back to position #{waitlistPosition}.
                </p>
                <Button variant="success" icon={Play} onClick={handleResumeServices}>
                  Resume Services
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* What to Expect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-primary-600" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                What to Expect
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-xs font-bold text-primary-700">
                  1
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Weekly Updates</p>
                  <p className="text-xs text-slate-600">You'll receive email updates on your position</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-xs font-bold text-primary-700">
                  2
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Staff Matching</p>
                  <p className="text-xs text-slate-600">We'll find the best BCBA for your family</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center text-xs font-bold text-primary-700">
                  3
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Authorization Process</p>
                  <p className="text-xs text-slate-600">We'll work with your insurance for approval</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-success-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  4
                </div>
                <div>
                  <p className="font-medium text-slate-900 text-sm">Services Begin</p>
                  <p className="text-xs text-slate-600">Your child starts receiving ABA therapy</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Waitlist Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-accent-600" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Waitlist Information
              </h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600">Total on Waitlist</span>
                  <span className="font-semibold text-slate-900">8 families</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-primary-500 rounded-full" style={{ width: '60%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600">Average Wait Time</span>
                  <span className="font-semibold text-slate-900">4-6 weeks</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600">Recently Placed</span>
                  <span className="font-semibold text-slate-900">3 this month</span>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-200">
                <p className="text-xs text-slate-600">
                  <strong>Note:</strong> Wait times vary based on staff availability and service type. We'll notify you as soon as a spot becomes available.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Contact & Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6"
      >
        <Card padding="lg" className="bg-slate-50">
          <h3 className="font-display text-lg font-semibold text-slate-900 mb-3">
            Questions About Your Waitlist Status?
          </h3>
          <p className="text-slate-600 mb-4">
            Our team is here to help. Contact us if you have questions or need to update your information.
          </p>
          <div className="flex gap-3">
            <Button variant="primary">Contact Us</Button>
            <Button variant="outline">Update Information</Button>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default WaitlistView
