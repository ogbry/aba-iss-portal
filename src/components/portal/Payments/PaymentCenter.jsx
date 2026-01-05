import { Card, Button, StatusBadge } from '../../shared'
import { CreditCard, DollarSign, Download, Calendar, CheckCircle } from 'lucide-react'
import { getCurrentUserClient, mockPayments } from '../../../data/mockData'
import { format } from 'date-fns'
import { motion } from 'framer-motion'

function PaymentCenter() {
  const client = getCurrentUserClient()
  const payments = mockPayments.filter(p => p.clientId === client.id)
  const pendingPayments = payments.filter(p => p.status === 'pending')
  const paidPayments = payments.filter(p => p.status === 'paid')

  return (
    <div className="max-w-4xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
          Payment Center
        </h1>
        <p className="text-slate-600">
          Manage payments, view history, and update payment methods
        </p>
      </div>

      {/* Pending Payments */}
      {pendingPayments.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Card padding="lg" className="border-warning-200 bg-warning-50">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 mb-1">
                  Payment Due
                </h2>
                <p className="text-sm text-slate-600">
                  Due {format(new Date(pendingPayments[0].dueDate), 'MMMM d, yyyy')}
                </p>
              </div>
              <StatusBadge variant="warning" size="lg">Pending</StatusBadge>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">{pendingPayments[0].description}</p>
                <p className="font-display text-3xl font-bold text-slate-900">
                  ${pendingPayments[0].amount.toFixed(2)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="accent" icon={DollarSign}>
                  Pay Now
                </Button>
                <Button variant="outline">View Invoice</Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Payment Method */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <Card padding="lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Payment Method
            </h2>
            <Button variant="outline" size="sm">Update</Button>
          </div>
          <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Visa ending in 1234</p>
              <p className="text-sm text-slate-600">Expires 12/2026</p>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success-500" />
              <span className="text-sm font-medium text-success-700">Active</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-primary-50 border border-primary-200 rounded-lg">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-primary-700 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-primary-800">
                <strong>Automatic Payments:</strong> Enabled • Your copay will be automatically charged on the 1st of each month
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Payment History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card padding="lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Payment History
            </h2>
            <Button variant="ghost" size="sm">View All</Button>
          </div>
          <div className="space-y-3">
            {paidPayments.map((payment) => (
              <div
                key={payment.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-success-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-success-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{payment.description}</p>
                    <p className="text-sm text-slate-600">
                      {format(new Date(payment.date), 'MMMM d, yyyy')} • {payment.method}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">${payment.amount.toFixed(2)}</p>
                    <StatusBadge variant="success" size="sm">Paid</StatusBadge>
                  </div>
                  <Button variant="ghost" size="sm" icon={Download}>
                    Receipt
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Help & Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <Card padding="lg" className="bg-slate-50">
          <h3 className="font-display text-lg font-semibold text-slate-900 mb-3">
            Questions About Billing?
          </h3>
          <p className="text-slate-600 mb-4">
            Our billing team is here to help with any questions about copays, invoices, or insurance coverage.
          </p>
          <div className="flex gap-3">
            <Button variant="primary">Contact Billing</Button>
            <Button variant="outline">View Insurance Benefits</Button>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default PaymentCenter
