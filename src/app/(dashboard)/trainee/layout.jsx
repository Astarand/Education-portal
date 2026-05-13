'use client'
import DashboardWrapper from '@/components/layout/DashboardWrapper'
import TraineeSidebar from '@/components/layout/sidebars/TraineeSidebar'

export default function TraineeLayout({ children }) {
  return (
    <DashboardWrapper sidebar={<TraineeSidebar />}>
      {children}
    </DashboardWrapper>
  )
}
