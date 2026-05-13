'use client'
import DashboardWrapper from '@/components/layout/DashboardWrapper'
import AdminSidebar from '@/components/layout/sidebars/AdminSidebar'

export default function AdminLayout({ children }) {
  return (
    <DashboardWrapper sidebar={<AdminSidebar />}>
      {children}
    </DashboardWrapper>
  )
}
