'use client'
import DashboardWrapper from '@/components/layout/DashboardWrapper'
import TCSidebar from '@/components/layout/sidebars/TCSidebar'

export default function TCLayout({ children }) {
  return (
    <DashboardWrapper sidebar={<TCSidebar />}>
      {children}
    </DashboardWrapper>
  )
}
