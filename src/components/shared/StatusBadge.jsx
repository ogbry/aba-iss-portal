import Badge from './Badge'
import { Clock, CheckCircle, AlertCircle, XCircle, Loader } from 'lucide-react'

function StatusBadge({ status, size = 'md' }) {
  const statusConfig = {
    'pending': { variant: 'warning', icon: Clock, label: 'Pending' },
    'in-progress': { variant: 'info', icon: Loader, label: 'In Progress' },
    'active': { variant: 'success', icon: CheckCircle, label: 'Active' },
    'completed': { variant: 'success', icon: CheckCircle, label: 'Completed' },
    'scheduled': { variant: 'primary', icon: Clock, label: 'Scheduled' },
    'expiring-soon': { variant: 'warning', icon: AlertCircle, label: 'Expiring Soon' },
    'expired': { variant: 'danger', icon: XCircle, label: 'Expired' },
    'cancelled': { variant: 'default', icon: XCircle, label: 'Cancelled' },
    'paid': { variant: 'success', icon: CheckCircle, label: 'Paid' },
    'sent': { variant: 'info', icon: CheckCircle, label: 'Sent' },
    'positive': { variant: 'success', icon: CheckCircle, label: 'Positive' },
    'negative': { variant: 'danger', icon: AlertCircle, label: 'Negative' },
  }

  const config = statusConfig[status] || { variant: 'default', label: status }

  return (
    <Badge variant={config.variant} size={size} icon={config.icon}>
      {config.label}
    </Badge>
  )
}

export default StatusBadge
