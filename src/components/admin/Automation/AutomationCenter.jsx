import { Card, Button, Badge, StatusBadge } from '../../shared'
import { Zap, Play, Pause, Settings, TrendingUp, Bell, Mail, MessageSquare, Calendar } from 'lucide-react'
import { mockAutomations } from '../../../data/mockData'
import { format } from 'date-fns'
import { motion } from 'framer-motion'
import { useState } from 'react'

function AutomationCenter() {
  const [filter, setFilter] = useState('all') // all, active, inactive

  const filteredAutomations = filter === 'all'
    ? mockAutomations
    : mockAutomations.filter(a => a.status === filter)

  const totalTriggers = mockAutomations.reduce((acc, auto) => acc + auto.triggerCount, 0)
  const activeAutomations = mockAutomations.filter(a => a.status === 'active').length

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Automation Center
        </h1>
        <p className="text-slate-600">
          Monitor and configure automated workflows and notifications
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Active Automations</p>
                <p className="font-display text-3xl font-bold text-slate-900">{activeAutomations}</p>
              </div>
              <div className="p-2 bg-success-100 rounded-lg">
                <Zap className="w-5 h-5 text-success-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Total Triggers</p>
                <p className="font-display text-3xl font-bold text-slate-900">{totalTriggers}</p>
              </div>
              <div className="p-2 bg-primary-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-primary-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">This Month</p>
                <p className="font-display text-3xl font-bold text-slate-900">142</p>
              </div>
              <div className="p-2 bg-accent-100 rounded-lg">
                <Bell className="w-5 h-5 text-accent-600" />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Card padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Success Rate</p>
                <p className="font-display text-3xl font-bold text-slate-900">98%</p>
              </div>
              <div className="p-2 bg-success-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-success-600" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All Automations
          </Button>
          <Button
            variant={filter === 'active' ? 'success' : 'outline'}
            size="sm"
            onClick={() => setFilter('active')}
          >
            Active
          </Button>
          <Button
            variant={filter === 'inactive' ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setFilter('inactive')}
          >
            Inactive
          </Button>
        </div>
        <Button variant="outline" size="sm" icon={Settings}>
          Configure
        </Button>
      </div>

      {/* Automation List */}
      <div className="space-y-4">
        {filteredAutomations.map((automation, idx) => (
          <motion.div
            key={automation.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card padding="lg" hover>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  automation.status === 'active' ? 'bg-success-100' : 'bg-slate-100'
                }`}>
                  <Zap className={`w-6 h-6 ${
                    automation.status === 'active' ? 'text-success-600' : 'text-slate-400'
                  }`} />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg text-slate-900 mb-1">
                        {automation.name}
                      </h3>
                      <p className="text-sm text-slate-600">{automation.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={automation.status} size="sm" />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={automation.status === 'active' ? Pause : Play}
                      >
                        {automation.status === 'active' ? 'Pause' : 'Activate'}
                      </Button>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-primary-50 rounded">
                        <TrendingUp className="w-4 h-4 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Total Triggers</p>
                        <p className="font-semibold text-slate-900">{automation.triggerCount}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-accent-50 rounded">
                        <Calendar className="w-4 h-4 text-accent-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Last Triggered</p>
                        <p className="font-semibold text-slate-900">
                          {format(new Date(automation.lastTriggered), 'MMM d, yyyy')}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-success-50 rounded">
                        <Bell className="w-4 h-4 text-success-600" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-600">Trigger Type</p>
                        <p className="font-semibold text-slate-900 capitalize">
                          {automation.trigger.replace('-', ' ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <Card padding="lg">
          <h2 className="font-display text-lg font-semibold text-slate-900 mb-4">
            Recent Automation Activity
          </h2>
          <div className="space-y-3">
            {[
              { type: 'email', title: 'Authorization Expiration Alert', recipient: 'Lily Chen (Family)', time: '2 hours ago', status: 'sent' },
              { type: 'sms', title: '60-Day Survey Reminder', recipient: 'Sarah Johnson', time: '5 hours ago', status: 'sent' },
              { type: 'email', title: 'Registration Packet Follow-up', recipient: 'Aarav Patel (Family)', time: '1 day ago', status: 'sent' },
              { type: 'notification', title: 'Staff Assignment Notification', recipient: 'Michael Stevens (Staff)', time: '1 day ago', status: 'sent' },
              { type: 'email', title: 'Waitlist Position Update', recipient: 'Lucas Martinez', time: '2 days ago', status: 'sent' },
            ].map((activity, idx) => {
              const Icon = activity.type === 'email' ? Mail :
                          activity.type === 'sms' ? MessageSquare : Bell

              return (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <Icon className="w-4 h-4 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-slate-600">To: {activity.recipient}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">{activity.time}</p>
                    <Badge variant="success" size="sm">Sent</Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default AutomationCenter
