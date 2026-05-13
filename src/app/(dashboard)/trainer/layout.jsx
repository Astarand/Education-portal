'use client'
import DashboardWrapper from '@/components/layout/DashboardWrapper'
import TrainerSidebar from '@/components/layout/sidebars/TrainerSidebar'

export default function TrainerLayout({ children }) {
  return (
    <DashboardWrapper sidebar={<TrainerSidebar />}>
      {children}
    </DashboardWrapper>
  )
}
