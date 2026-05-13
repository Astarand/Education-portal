'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from  'next/navigation'
import { useAuthStore } from  '@/store/authStore'
import { useSidebarStore } from  '@/store/sidebarStore'
import { useRouter } from  'next/navigation'

export default function TrainerSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuthStore()
  const { isOpen } = useSidebarStore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isActive = (href) => {
    if (!mounted) return ''
    return pathname === href || pathname.startsWith(href + '/') ? 'active' : ''
  }

  const handleLogout = (e) => {
    e.preventDefault()
    logout()
    router.push('/login')
  }

  return (
    <div className="sidebar" id="sidebar">
      <div className="sidebar-inner slimscroll">
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>
            <li>
              <a href="#!" className="d-flex align-items-center border bg-white rounded p-2 mb-4">
                <img loading="lazy" src="/assets/img/icons/global-img.svg" className="avatar avatar-md img-fluid rounded" alt="Profile" />
                <span className="text-dark ms-2 fw-normal">Teacher / Trainer Panel</span>
              </a>
            </li>
          </ul>
          <ul>
            {/* Dashboard */}
            <li>
              <h6 className="submenu-hdr"><span>Dashboard</span></h6>
              <ul>
                <li className={isActive('/trainer/dashboard')}><Link href="/trainer/dashboard"><i className="ti ti-layout-dashboard"></i><span>Overview</span></Link></li>
                <li className={isActive('/trainer/schedule')}><Link href="/trainer/schedule"><i className="ti ti-calendar-time"></i><span>Today's Schedule</span></Link></li>
              </ul>
            </li>
            
            {/* My Teaching */}
            <li>
              <h6 className="submenu-hdr"><span>My Teaching</span></h6>
              <ul>
                <li className={isActive('/trainer/courses')}><Link href="/trainer/courses"><i className="ti ti-book"></i><span>My Courses</span></Link></li>
                <li className={isActive('/trainer/batches')}><Link href="/trainer/batches"><i className="ti ti-layout-grid"></i><span>My Batches</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-calendar-event"></i><span>Session Schedule</span></Link></li>
              </ul>
            </li>

            {/* Students */}
            <li>
              <h6 className="submenu-hdr"><span>Students</span></h6>
              <ul>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-users"></i><span>Student List</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-calendar-check"></i><span>Attendance</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-chart-line"></i><span>Progress Tracking</span></Link></li>
              </ul>
            </li>

            {/* Certification */}
            <li>
              <h6 className="submenu-hdr"><span>Certification</span></h6>
              <ul>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-certificate"></i><span>Certification Status</span></Link></li>
              </ul>
            </li>

            {/* Documents */}
            <li>
              <h6 className="submenu-hdr"><span>Documents</span></h6>
              <ul>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-folder"></i><span>My Documents</span></Link></li>
              </ul>
            </li>

            {/* Support */}
            <li>
              <h6 className="submenu-hdr"><span>Support</span></h6>
              <ul>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-help"></i><span>Helpdesk</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-ticket"></i><span>Tickets</span></Link></li>
              </ul>
            </li>

            {/* Settings */}
            <li>
              <h6 className="submenu-hdr"><span>Settings</span></h6>
              <ul>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-user"></i><span>Profile</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-calendar"></i><span>Availability</span></Link></li>
                <li className={isActive('/trainer/coming-soon')}><Link href="/trainer/coming-soon"><i className="ti ti-bell"></i><span>Notification Preferences</span></Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
