import { Card, Button, StatusBadge, ProgressBar } from '../../shared'
import { Calendar, Clock, User, MapPin, Phone, Mail, AlertCircle, FileText } from 'lucide-react'
import { getCurrentUserClient, mockAppointments, mockAuthorizations, getStaffById } from '../../../data/mockData'
import { format, isToday, isTomorrow, isPast, isFuture } from 'date-fns'
import { motion } from 'framer-motion'
import { useState } from 'react'

function ServicesView() {
  const client = getCurrentUserClient()
  const authorization = mockAuthorizations.find(auth => auth.clientId === client.id)
  const appointments = mockAppointments.filter(appt => appt.clientId === client.id)
  const [selectedView, setSelectedView] = useState('calendar') // calendar, team, authorization

  const bcba = client.assignedBCBA ? getStaffById(client.assignedBCBA) : null
  const directCareStaff = client.assignedDirectCare.map(id => getStaffById(id)).filter(Boolean)

  const formatAppointmentDate = (date) => {
    if (isToday(new Date(date))) return 'Today'
    if (isTomorrow(new Date(date))) return 'Tomorrow'
    return format(new Date(date), 'EEEE, MMM d')
  }

  const getAuthorizationStatus = (auth) => {
    if (!auth) return null
    if (auth.daysUntilExpiration <= 3) return 'critical'
    if (auth.daysUntilExpiration <= 7) return 'warning'
    if (auth.daysUntilExpiration <= 14) return 'attention'
    return 'good'
  }

  const authStatus = authorization ? getAuthorizationStatus(authorization) : null

  return (
    <div className="max-w-6xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Services & Schedule
        </h1>
        <p className="text-slate-600">
          View your appointments, care team, and authorization details
        </p>
      </div>

      {/* View Tabs */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={selectedView === 'calendar' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedView('calendar')}
        >
          Calendar
        </Button>
        <Button
          variant={selectedView === 'team' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedView('team')}
        >
          Care Team
        </Button>
        <Button
          variant={selectedView === 'authorization' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setSelectedView('authorization')}
        >
          Authorization
        </Button>
      </div>

      {/* Calendar View */}
      {selectedView === 'calendar' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Upcoming Appointments */}
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Upcoming Appointments
            </h2>
            <div className="space-y-3">
              {appointments.map((appointment) => {
                const staff = getStaffById(appointment.staffId)
                const appointmentDate = new Date(appointment.date)
                const isUpcoming = isFuture(appointmentDate) || isToday(appointmentDate)

                return isUpcoming ? (
                  <div
                    key={appointment.id}
                    className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex-shrink-0">
                      <div className={`w-16 h-16 rounded-lg flex flex-col items-center justify-center ${
                        isToday(appointmentDate) ? 'bg-accent-500 text-white' : 'bg-primary-100 text-primary-700'
                      }`}>
                        <span className="text-xs font-medium">
                          {format(appointmentDate, 'MMM')}
                        </span>
                        <span className="text-xl font-bold">
                          {format(appointmentDate, 'd')}
                        </span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="font-semibold text-slate-900">{appointment.type}</h3>
                          <p className="text-sm text-slate-600">
                            {formatAppointmentDate(appointment.date)}
                          </p>
                        </div>
                        <StatusBadge status={appointment.status} size="sm" />
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-slate-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{appointment.startTime} - {appointment.endTime}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{staff?.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Reschedule</Button>
                      <Button size="sm" variant="ghost">Cancel</Button>
                    </div>
                  </div>
                ) : null
              })}
            </div>
          </Card>

          {/* Session History */}
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg font-semibold text-slate-900">
                Recent Sessions
              </h2>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
            <div className="space-y-2">
              {appointments.filter(appt => isPast(new Date(appt.date))).slice(0, 3).map((appointment) => {
                const staff = getStaffById(appointment.staffId)
                return (
                  <div
                    key={appointment.id}
                    className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-slate-900 text-sm">{appointment.type}</p>
                        <p className="text-xs text-slate-600">
                          {format(new Date(appointment.date), 'MMM d, yyyy')} • {staff?.name}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost" icon={FileText}>
                      View Notes
                    </Button>
                  </div>
                )
              })}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Care Team View */}
      {selectedView === 'team' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* BCBA */}
          {bcba && (
            <Card padding="lg">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-primary-600" />
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Board Certified Behavior Analyst (BCBA)
                </h2>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center text-2xl font-bold text-primary-700">
                  {bcba.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-xl text-slate-900 mb-1">{bcba.name}</h3>
                  <p className="text-slate-600 mb-4">{bcba.specialization} • {bcba.role}</p>
                  <div className="grid md:grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Mail className="w-4 h-4" />
                      <a href={`mailto:${bcba.email}`} className="hover:text-primary-600">
                        {bcba.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone className="w-4 h-4" />
                      <a href={`tel:${bcba.phone}`} className="hover:text-primary-600">
                        {bcba.phone}
                      </a>
                    </div>
                  </div>
                  <div className="mt-4">
                    <Button variant="primary" size="sm">Send Message</Button>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Direct Care Staff */}
          {directCareStaff.length > 0 && (
            <Card padding="lg">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-accent-600" />
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  Direct Care Staff
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {directCareStaff.map((staff) => (
                  <div key={staff.id} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                    <div className="w-16 h-16 bg-gradient-to-br from-accent-100 to-accent-200 rounded-full flex items-center justify-center text-lg font-bold text-accent-700">
                      {staff.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{staff.name}</h3>
                      <p className="text-sm text-slate-600 mb-2">{staff.specialization}</p>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <Mail className="w-3 h-3" />
                          <span>{staff.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <Phone className="w-3 h-3" />
                          <span>{staff.phone}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </motion.div>
      )}

      {/* Authorization View */}
      {selectedView === 'authorization' && authorization && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          {/* Authorization Status Alert */}
          {authStatus === 'critical' && (
            <Card padding="md" className="bg-danger-50 border-danger-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-danger-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-danger-900 mb-1">
                    Authorization Expiring in {authorization.daysUntilExpiration} Days
                  </h3>
                  <p className="text-sm text-danger-800">
                    Your authorization expires on {format(new Date(authorization.endDate), 'MMMM d, yyyy')}. Our team is working on renewal.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {authStatus === 'warning' && (
            <Card padding="md" className="bg-warning-50 border-warning-200">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-warning-700 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-warning-900 mb-1">
                    Authorization Renewal in Progress
                  </h3>
                  <p className="text-sm text-warning-800">
                    Your authorization expires on {format(new Date(authorization.endDate), 'MMMM d, yyyy')}. We've started the renewal process.
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Authorization Details */}
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Current Authorization
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Authorization Number</p>
                <p className="text-lg font-semibold text-slate-900">{authorization.authNumber}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Insurance Carrier</p>
                <p className="text-lg font-semibold text-slate-900">{authorization.mco}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Start Date</p>
                <p className="text-lg font-semibold text-slate-900">
                  {format(new Date(authorization.startDate), 'MMM d, yyyy')}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">End Date</p>
                <p className="text-lg font-semibold text-slate-900">
                  {format(new Date(authorization.endDate), 'MMM d, yyyy')}
                </p>
              </div>
            </div>

            {/* Units Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-900">Authorized Units</h3>
                <span className="text-sm font-medium text-slate-600">
                  {authorization.unitsUsed} of {authorization.unitsAuthorized} used
                </span>
              </div>
              <ProgressBar
                progress={authorization.unitsUsed}
                max={authorization.unitsAuthorized}
                size="lg"
                variant="auto"
                showLabel
              />
              <div className="flex items-center justify-between mt-2 text-sm text-slate-600">
                <span>{authorization.unitsAuthorized - authorization.unitsUsed} units remaining</span>
                <span>{Math.round((authorization.unitsUsed / authorization.unitsAuthorized) * 100)}% utilized</span>
              </div>
            </div>
          </Card>

          {/* Authorization History */}
          <Card padding="lg">
            <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
              Authorization History
            </h2>
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-3 bg-success-50 rounded-lg">
                <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 text-sm">Current Authorization Approved</p>
                  <p className="text-xs text-slate-600">
                    {format(new Date(authorization.startDate), 'MMM d, yyyy')}
                  </p>
                </div>
                <StatusBadge status="active" size="sm" />
              </div>
              <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <div className="flex-1">
                  <p className="font-medium text-slate-900 text-sm">Previous Authorization</p>
                  <p className="text-xs text-slate-600">
                    Completed • 100 of 100 units used
                  </p>
                </div>
                <StatusBadge status="completed" size="sm" />
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export default ServicesView
