'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from  'next/navigation'
import { useAuthStore } from  '@/store/authStore'
import { useSidebarStore } from  '@/store/sidebarStore'
import { useRouter } from  'next/navigation'

export default function TraineeSidebar() {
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
                <span className="text-dark ms-2 fw-normal">Student / Trainee Panel</span>
              </a>
            </li>
          </ul>
          <ul>
            {/* Dashboard */}
            <li>
              <h6 className="submenu-hdr"><span>Dashboard</span></h6>
              <ul>
                <li className={isActive('/trainee/dashboard')}><Link href="/trainee/dashboard"><i className="ti ti-layout-dashboard"></i><span>Overview</span></Link></li>
                <li className={isActive('/trainee/notices')}><Link href="/trainee/notices"><i className="ti ti-speakerphone"></i><span>Notice</span> <span className="badge bg-danger rounded-pill text-white fs-6">NEW</span> </Link></li>
              </ul>
            </li>
            
            {/* My Learning */}
            <li>
              <h6 className="submenu-hdr"><span>My Learning</span></h6>
              <ul>
                <li className={isActive('/trainee/courses')}><Link href="/trainee/courses"><i className="ti ti-book"></i><span>My Courses</span></Link></li>
                <li className={isActive('/trainee/batch')}><Link href="/trainee/batch"><i className="ti ti-layout-grid"></i><span>My Batch</span></Link></li>
                <li className={isActive('/trainee/training-schedule')}><Link href="/trainee/training-schedule"><i className="ti ti-calendar-time"></i><span>Training Schedule</span></Link></li>
              </ul>
            </li>

            {/* Attendance & Progress */}
            <li>
              <h6 className="submenu-hdr"><span>Attendance & Progress</span></h6>
              <ul>
                <li className={isActive('/trainee/attendance')}><Link href="/trainee/attendance"><i className="ti ti-calendar-check"></i><span>Attendance Records</span></Link></li>
                <li className={isActive('/trainee/progress')}><Link href="/trainee/progress"><i className="ti ti-chart-line"></i><span>Progress Tracking</span></Link></li>
              </ul>
            </li>

            {/* Assessments & Exams */}
            <li>
              <h6 className="submenu-hdr"><span>Assessments & Exams</span></h6>
              <ul>
                <li className={isActive('/trainee/assessments')}><Link href="/trainee/assessments"><i className="ti ti-file-check"></i><span>Assessments</span></Link></li>
                <li className={isActive('/trainee/exams')}><Link href="/trainee/exams"><i className="ti ti-clipboard-check"></i><span>Exams</span></Link></li>
                <li className={isActive('/trainee/results')}><Link href="/trainee/results"><i className="ti ti-star"></i><span>Results</span></Link></li>
              </ul>
            </li>

            {/* Certification */}
            <li>
              <h6 className="submenu-hdr"><span>Certification</span></h6>
              <ul>
                <li className={isActive('/trainee/certificates')}><Link href="/trainee/certificates"><i className="ti ti-certificate"></i><span>My Certificates</span></Link></li>
              </ul>
            </li>

            {/* Career & Placement */}
            <li>
              <h6 className="submenu-hdr"><span>Career & Placement</span></h6>
              <ul>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-briefcase-2"></i><span>Job Opportunities</span></Link></li>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-file-text"></i><span>My Applications</span></Link></li>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-chart-dots"></i><span>Placement Status</span></Link></li>
              </ul>
            </li>

            {/* Documents */}
            <li>
              <h6 className="submenu-hdr"><span>Documents</span></h6>
              <ul>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-folder"></i><span>My Documents</span></Link></li>
              </ul>
            </li>

            {/* Profile & Settings */}
            <li>
              <h6 className="submenu-hdr"><span>Profile & Settings</span></h6>
              <ul>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-user"></i><span>My Profile</span></Link></li>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-bell"></i><span>Notification Settings</span></Link></li>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-lock"></i><span>Change Password</span></Link></li>
              </ul>
            </li>

            {/* Support */}
            <li>
              <h6 className="submenu-hdr"><span>Support</span></h6>
              <ul>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-help"></i><span>Helpdesk</span></Link></li>
                <li className={isActive('/trainee/coming-soon')}><Link href="/trainee/coming-soon"><i className="ti ti-ticket"></i><span>My Tickets</span></Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
