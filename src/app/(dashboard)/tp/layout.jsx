'use client'
import DashboardWrapper from '@/components/layout/DashboardWrapper'
import TPSidebar from '@/components/layout/sidebars/TPSidebar'

export default function TPLayout({ children }) {
  return (
    <DashboardWrapper sidebar={<TPSidebar />}>
      {children}
    </DashboardWrapper>
  )
}
