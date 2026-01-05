import { Routes, Route, Navigate } from 'react-router-dom'
import PortalLayout from './routes/PortalLayout'
import AdminLayout from './routes/AdminLayout'
import PortalDashboard from './components/portal/Dashboard/PortalDashboard'
import IntakeForm from './components/portal/Intake/IntakeForm'
import WaitlistView from './components/portal/Waitlist/WaitlistView'
import ServicesView from './components/portal/Services/ServicesView'
import PaymentCenter from './components/portal/Payments/PaymentCenter'
import QualityAssuranceView from './components/portal/QualityAssurance/QualityAssuranceView'
import AdminDashboard from './components/admin/Dashboard/AdminDashboard'
import BoardsView from './components/admin/Boards/BoardsView'
import AutomationCenter from './components/admin/Automation/AutomationCenter'
import AnalyticsView from './components/admin/Analytics/AnalyticsView'
import WorkflowVisualization from './components/workflow/WorkflowVisualization'
import LandingPage from './routes/LandingPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Family Portal Routes */}
      <Route path="/portal" element={<PortalLayout />}>
        <Route index element={<Navigate to="/portal/dashboard" replace />} />
        <Route path="dashboard" element={<PortalDashboard />} />
        <Route path="intake" element={<IntakeForm />} />
        <Route path="waitlist" element={<WaitlistView />} />
        <Route path="services" element={<ServicesView />} />
        <Route path="payments" element={<PaymentCenter />} />
        <Route path="quality-assurance" element={<QualityAssuranceView />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="boards" element={<BoardsView />} />
        <Route path="boards/:boardId" element={<BoardsView />} />
        <Route path="automation" element={<AutomationCenter />} />
        <Route path="analytics" element={<AnalyticsView />} />
        <Route path="workflow" element={<WorkflowVisualization />} />
      </Route>
    </Routes>
  )
}

export default App
