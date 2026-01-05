# ABA/ISS Workflow Automation - Interactive Prototype

A full-featured interactive web prototype demonstrating an ABA/ISS (Applied Behavior Analysis / Intensive Support Services) workflow automation system for behavioral health organizations.

## Features

### Family Portal
- **Dashboard**: Status overview, upcoming appointments, notifications, quick actions
- **Multi-Step Intake Form**: 5-step registration with progress tracking, validation, and save-as-draft
- **Waitlist Management**: Real-time position, estimated wait time, 30-day hold confirmation
- **Services & Schedule**: Calendar view, care team information, authorization tracking
- **Payment Center**: Payment management, history, automatic payments
- **Quality Assurance**: Survey completion, feedback history, milestone tracking

### Admin Dashboard
- **Overview Dashboard**: Urgent alerts, quick stats, client pipeline, recent activity
- **Board Views**: Monday.com-style kanban boards (Coming: Pre-intake, Waitlist, Authorization, etc.)
- **Automation Center**: Track automation triggers and notifications (Coming)
- **Analytics**: Charts and metrics for workflow performance (Coming)
- **Workflow Visualization**: Interactive workflow diagram (Coming)

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React Context (demo data)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts (ready for analytics)
- **Date Handling**: date-fns
- **Forms**: React Hook Form with validation

## Design System

### Color Palette
- **Primary** (Teal): Trust, healthcare - `#007d9b`
- **Accent** (Coral): Approachable, action - `#ff914b`
- **Success** (Green): Completed tasks, approvals - `#10b981`
- **Warning** (Amber): Approaching deadlines - `#f59e0b`
- **Danger** (Red): Expired, critical - `#ef4444`

### Typography
- **Body**: Inter
- **Display**: Plus Jakarta Sans

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Demo Access

### Landing Page
Navigate to `/` to choose between:
- **Family Portal** (`/portal`) - View as Sarah Johnson with active ABA services
- **Admin Dashboard** (`/admin`) - View as staff managing workflow

### Sample Data
The prototype includes 5 fictitious clients at different workflow stages:
- Emma Johnson - Active services
- Lucas Martinez - On waitlist
- Lily Chen - Active services
- Noah Thompson - Authorization pending
- Aarav Patel - Pre-intake

## Project Structure

```
/src
  /components
    /portal           # Family portal components
      /Dashboard
      /Intake
      /Waitlist
      /Services
      /Payments
      /QualityAssurance
    /admin            # Admin dashboard components
      /Dashboard
      /Boards
      /Automation
      /Analytics
    /workflow         # Workflow visualization
    /shared           # Reusable UI components
  /data
    /mockData.js      # Sample data
  /routes             # Page layouts and routing
  /hooks              # Custom React hooks
  /utils              # Utility functions
  /styles             # Global styles
```

## Key Features Demonstrated

### Automation Workflows
- Authorization expiration alerts (14, 7, 3 days)
- Quality assurance survey distribution (5, 30, 60, 180, 365 days)
- Waitlist 30-day hold reminders
- Registration packet follow-ups

### Family Experience
- Clear status tracking throughout the workflow
- Transparent waitlist position and estimated times
- Easy access to care team information
- Automated payment management
- Simple survey completion

### Admin Capabilities
- Real-time workflow monitoring
- Urgent alert system for critical items
- Pipeline visualization
- Staff utilization tracking
- Activity feed

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Performance

- Fast initial load with code splitting
- Smooth animations (60fps)
- Responsive design (mobile, tablet, desktop)
- Optimized for demo purposes

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast meeting WCAG AA standards
- Screen reader friendly

## Development Notes

This is a **prototype** focused on demonstrating the user experience and automation value. It uses:
- Mock data (no backend)
- Simulated state changes
- Client-side routing only
- No authentication (demo mode)

## Future Enhancements

If moving to production, consider:
- Backend API integration
- Real authentication/authorization
- Database for persistence
- Drag-and-drop board functionality
- Real-time notifications via WebSockets
- PDF generation for forms/invoices
- Electronic signature integration
- HIPAA-compliant file uploads

## License

This is a demonstration prototype.

## Contact

For questions about this prototype, please contact the development team.
