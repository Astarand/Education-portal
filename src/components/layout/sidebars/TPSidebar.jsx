'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from  'next/navigation'
import { useAuthStore } from  '@/store/authStore'
import { useSidebarStore } from  '@/store/sidebarStore'
import { useRouter } from  'next/navigation'

export default function TPSidebar() {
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
                <span className="text-dark ms-2 fw-normal">Training Partner Panel</span>
              </a>
            </li>
          </ul>
          <ul>
            <li>
              <h6 className="submenu-hdr"><span>Main</span></h6>
              <ul>
                <li className={isActive('/tp/dashboard')}><Link href="/tp/dashboard"><i className="ti ti-layout-dashboard"></i><span>Dashboard</span></Link></li>
              </ul>
            </li>
            
            {/* Training Centres */}
            <li>
              <h6 className="submenu-hdr"><span>Training Centres</span></h6>
              <ul>
                <li className={isActive('/tp/my-centres')}><Link href="/tp/my-centres"><i className="ti ti-home"></i><span>My Centres</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-award"></i><span>Accreditation Status</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-text"></i><span>Infrastructure Documents</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-calendar-event"></i><span>Inspection Schedule</span></Link></li>
              </ul>
            </li>

            {/* Trainees & Batches */}
            <li>
              <h6 className="submenu-hdr"><span>Trainees & Batches</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-school"></i><span>Trainees</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Enrollment List</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Attendance Records</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Dropout Tracking</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-layout-grid"></i><span>Batches</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Create Batch</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Batch Lifecycle</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Batch Performance</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Trainers */}
            <li>
              <h6 className="submenu-hdr"><span>Trainers</span></h6>
              <ul>
                <li className={isActive('/tp/trainers')}><Link href="/tp/trainers"><i className="ti ti-users"></i><span>Trainer List</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-user-check"></i><span>Trainer Allocation</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-calendar"></i><span>Availability Calendar</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-certificate"></i><span>Trainer Documents</span></Link></li>
              </ul>
            </li>

            {/* Courses & Training */}
            <li>
              <h6 className="submenu-hdr"><span>Courses & Training</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-book"></i><span>Courses</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Course Catalog</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">QP / NOS Mapping</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-notebook"></i><span>Curriculum</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Lesson Plans</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Learning Materials</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-presentation"></i><span>Training Delivery</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Online Sessions</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Offline Training Logs</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Assessments & Exams */}
            <li>
              <h6 className="submenu-hdr"><span>Assessments & Exams</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-refresh"></i><span>Re-Assessment</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Re-Assessment Requests</Link></li>
                    <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon">Re-Assessment Results</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Certification */}
            <li>
              <h6 className="submenu-hdr"><span>Certification</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-certificate"></i><span>Certificate Status</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-plus"></i><span>Re-Issue Requests</span></Link></li>
              </ul>
            </li>

            {/* Placement & Career */}
            <li>
              <h6 className="submenu-hdr"><span>Placement & Career</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-briefcase-2"></i><span>Job Opportunities</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-text"></i><span>Candidate Applications</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-chart-line"></i><span>Placement Tracking</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-message-dots"></i><span>Employer Feedback</span></Link></li>
              </ul>
            </li>

            {/* Finance */}
            <li>
              <h6 className="submenu-hdr"><span>Finance</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-invoice"></i><span>Invoices</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-currency-rupee"></i><span>Payments</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-cash"></i><span>Trainer Payouts</span></Link></li>
              </ul>
            </li>

            {/* Reports */}
            <li>
              <h6 className="submenu-hdr"><span>Reports</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-report"></i><span>Training Reports</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-chart-bar"></i><span>Assessment Reports</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-chart-dots"></i><span>Placement Reports</span></Link></li>
              </ul>
            </li>

            {/* Documents */}
            <li>
              <h6 className="submenu-hdr"><span>Documents</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-upload"></i><span>Uploaded Documents</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-file-check"></i><span>Verification Status</span></Link></li>
              </ul>
            </li>

            {/* Settings */}
            <li>
              <h6 className="submenu-hdr"><span>Settings</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-building"></i><span>TP Profile</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-users"></i><span>User Management</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-bell"></i><span>Notification Preferences</span></Link></li>
              </ul>
            </li>

            {/* Support */}
            <li>
              <h6 className="submenu-hdr"><span>Support</span></h6>
              <ul>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-help"></i><span>Helpdesk</span></Link></li>
                <li className={isActive('/tp/coming-soon')}><Link href="/tp/coming-soon"><i className="ti ti-ticket"></i><span>Tickets</span></Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
