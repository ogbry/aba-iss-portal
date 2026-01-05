import { Card, Button, StatusBadge, ProgressBar } from '../../shared'
import { Calendar, Clock, CreditCard, FileText, AlertCircle, CheckCircle, Users } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'
import { getCurrentUserClient, mockAppointments, mockAuthorizations, mockNotifications, mockStaff, getStaffById } from '../../../data/mockData'
import { motion } from 'framer-motion'

function PortalDashboard() {
  const client = getCurrentUserClient()
  const authorization = mockAuthorizations.find(auth => auth.clientId === client.id)
  const appointments = mockAppointments.filter(appt => appt.clientId === client.id).slice(0, 3)
  const notifications = mockNotifications.filter(notif => !notif.read).slice(0, 3)

  const bcba = client.assignedBCBA ? getStaffById(client.assignedBCBA) : null

  const formatAppointmentDate = (date) => {
    if (isToday(new Date(date))) return 'Today'
    if (isTomorrow(new Date(date))) return 'Tomorrow'
    return format(new Date(date), 'MMM d, yyyy')
  }

  const getStatusMessage = () => {
    switch (client.currentStage) {
      case 'active-services':
        return 'You are currently receiving ABA services'
      case 'waitlist':
        return `You are on the waitlist (Position #${client.waitlistPosition})`
      case 'pre-intake':
        return 'Please complete your intake forms'
      case 'authorization':
        return 'Awaiting authorization approval'
      default:
        return 'Processing your application'
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
      {/* Welcome Header */}
      <motion.div variants={itemVariants}>
        <h1 className="font-display text-3xl font-bold text-slate-900 mb-2">
          Welcome back, {client.parentName.split(' ')[0]}!
        </h1>
        <p className="text-slate-600">
          Managing care for {client.childName}
        </p>
      </motion.div>

      {/* Status Overview */}
      <motion.div variants={itemVariants}>
        <Card padding="lg" className="bg-gradient-to-br from-primary-50 to-white border-primary-200">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-6 h-6 text-primary-600" />
                <h2 className="font-display text-xl font-semibold text-slate-900">
                  Current Status
                </h2>
              </div>
              <p className="text-slate-700 mb-2">{getStatusMessage()}</p>
              {client.currentStage === 'active-services' && (
                <p className="text-sm text-slate-600">
                  Enrolled since {format(new Date(client.dateEnrolled), 'MMMM d, yyyy')}
                </p>
              )}
            </div>
            <StatusBadge status={client.currentStage === 'active-services' ? 'active' : client.currentStage} size="lg" />
          </div>
        </Card>
      </motion.div>

      {/* Quick Stats Grid */}
      {client.currentStage === 'active-services' && authorization && (
        <motion.div variants={itemVariants} className="grid md:grid-cols-3 gap-4">
          {/* Next Appointment */}
          {appointments.length > 0 && (
            <Card hover padding="md">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-accent-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-accent-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-600 mb-1">Next Appointment</p>
                  <p className="font-semibold text-slate-900">
                    {formatAppointmentDate(appointments[0].date)}
                  </p>
                  <p className="text-sm text-slate-600">{appointments[0].startTime} - {appointments[0].endTime}</p>
                </div>
              </div>
            </Card>
          )}

          {/* Authorization Units */}
          <Card hover padding="md">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 mb-1">Auth Units</p>
                <p className="font-semibold text-slate-900">
                  {authorization.unitsUsed} / {authorization.unitsAuthorized}
                </p>
                <ProgressBar
                  progress={authorization.unitsUsed}
                  max={authorization.unitsAuthorized}
                  size="sm"
                  variant="auto"
                  className="mt-2"
                />
              </div>
            </div>
          </Card>

          {/* Assigned BCBA */}
          {bcba && (
            <Card hover padding="md">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-success-50 rounded-lg">
                  <Users className="w-5 h-5 text-success-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-600 mb-1">Your BCBA</p>
                  <p className="font-semibold text-slate-900">{bcba.name}</p>
                  <p className="text-sm text-slate-600">{bcba.email}</p>
                </div>
              </div>
            </Card>
          )}
        </motion.div>
      )}

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Upcoming Appointments
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            {appointments.length > 0 ? (
              <div className="space-y-3">
                {appointments.map((appointment) => {
                  const staff = getStaffById(appointment.staffId)
                  return (
                    <div
                      key={appointment.id}
                      className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-primary-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{appointment.type}</p>
                        <p className="text-sm text-slate-600">
                          {formatAppointmentDate(appointment.date)} at {appointment.startTime}
                        </p>
                        <p className="text-sm text-slate-500">
                          with {staff?.name} • {appointment.location}
                        </p>
                      </div>
                      <StatusBadge status={appointment.status} size="sm" />
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <Calendar className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                <p>No upcoming appointments</p>
              </div>
            )}
          </Card>
        </motion.div>

        {/* Notifications & Alerts */}
        <motion.div variants={itemVariants}>
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Notifications
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>

            {notifications.length > 0 ? (
              <div className="space-y-3">
                {notifications.map((notification) => {
                  const Icon = notification.priority === 'high' ? AlertCircle :
                               notification.priority === 'medium' ? Clock : FileText
                  const iconColor = notification.priority === 'high' ? 'text-danger-600' :
                                   notification.priority === 'medium' ? 'text-warning-600' : 'text-slate-600'
                  const bgColor = notification.priority === 'high' ? 'bg-danger-50' :
                                 notification.priority === 'medium' ? 'bg-warning-50' : 'bg-slate-50'

                  return (
                    <div
                      key={notification.id}
                      className={`flex items-start gap-3 p-3 ${bgColor} rounded-lg`}
                    >
                      <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900 text-sm">
                          {notification.title}
                        </p>
                        <p className="text-sm text-slate-600 mt-0.5">
                          {notification.message}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          {format(new Date(notification.timestamp), 'MMM d, h:mm a')}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-2 text-slate-300" />
                <p>All caught up!</p>
              </div>
            )}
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
            <Button variant="outline" icon={Calendar} className="justify-start">
              View Schedule
            </Button>
            <Button variant="outline" icon={CreditCard} className="justify-start">
              Make Payment
            </Button>
            <Button variant="outline" icon={FileText} className="justify-start">
              Upload Documents
            </Button>
            <Button variant="outline" icon={Users} className="justify-start">
              Contact Care Team
            </Button>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  )
}

export default PortalDashboard
