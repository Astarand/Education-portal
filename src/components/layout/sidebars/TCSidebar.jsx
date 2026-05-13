'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from  'next/navigation'
import { useAuthStore } from  '@/store/authStore'
import { useSidebarStore } from  '@/store/sidebarStore'
import { useRouter } from  'next/navigation'

export default function TCSidebar() {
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
                <span className="text-dark ms-2 fw-normal">Training Centre Panel</span>
              </a>
            </li>
          </ul>
          <ul>
            {/* Dashboard */}
            <li>
              <h6 className="submenu-hdr"><span>Main</span></h6>
              <ul>
                <li className={isActive('/tc/dashboard')}><Link href="/tc/dashboard"><i className="ti ti-layout-dashboard"></i><span>Dashboard</span></Link></li>
              </ul>
            </li>
            
            {/* Centre Management */}
            <li>
              <h6 className="submenu-hdr"><span>🏫 Centre Management</span></h6>
              <ul>
                <li className={isActive('/tc/centre-profile')}><Link href="/tc/centre-profile"><i className="ti ti-building"></i><span>Centre Profile</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-home-cog"></i><span>Infrastructure</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-award"></i><span>Accreditation Status</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-calendar-event"></i><span>Inspection Schedule</span></Link></li>
              </ul>
            </li>

            {/* Batches & Training */}
            <li>
              <h6 className="submenu-hdr"><span>📚 Batches & Training</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-layout-grid"></i><span>Batches</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Batch List</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Create Batch</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Batch Schedule</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Batch Performance</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-book"></i><span>Courses</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Course Catalog</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Curriculum</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-presentation"></i><span>Training Delivery</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Online Sessions</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Offline Sessions</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Training Logs</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Trainees */}
            <li>
              <h6 className="submenu-hdr"><span>👨‍🎓 Trainees</span></h6>
              <ul>
                <li className={isActive('/tc/trainees')}><Link href="/tc/trainees"><i className="ti ti-users"></i><span>Trainee List</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-user-plus"></i><span>Enrollment</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-calendar-check"></i><span>Attendance Marking</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-report"></i><span>Attendance Reports</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-user-minus"></i><span>Dropout Tracking</span></Link></li>
              </ul>
            </li>

            {/* Trainers */}
            <li>
              <h6 className="submenu-hdr"><span>👩‍🏫 Trainers</span></h6>
              <ul>
                <li className={isActive('/tc/trainers')}><Link href="/tc/trainers"><i className="ti ti-user-check"></i><span>Trainer List</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-user-cog"></i><span>Trainer Allocation</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-calendar-time"></i><span>Trainer Schedule</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-certificate"></i><span>Trainer Documents</span></Link></li>
              </ul>
            </li>

            {/* Assessments & Exams */}
            <li>
              <h6 className="submenu-hdr"><span>📝 Assessments & Exams</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-file-check"></i><span>Assessments</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Assessment Schedule</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Assessment Tracking</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-clipboard-check"></i><span>Examinations</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Exam Schedule</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Exam Coordination</Link></li>
                    <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon">Exam Results</Link></li>
                  </ul>
                </li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-star"></i><span>Marks Submission</span></Link></li>
              </ul>
            </li>

            {/* Certification */}
            <li>
              <h6 className="submenu-hdr"><span>🎓 Certification</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-plus"></i><span>Certificate Requests</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-certificate"></i><span>Certificate Status</span></Link></li>
              </ul>
            </li>

            {/* Placement */}
            <li>
              <h6 className="submenu-hdr"><span>💼 Placement</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-briefcase-2"></i><span>Placement Activities</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-building-community"></i><span>Employer Connections</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-chart-line"></i><span>Placement Tracking</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-report"></i><span>Placement Reports</span></Link></li>
              </ul>
            </li>

            {/* Compliance & Audit */}
            <li>
              <h6 className="submenu-hdr"><span>📂 Compliance & Audit</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-dashboard"></i><span>Compliance Dashboard</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-search"></i><span>Inspections</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-checkup-list"></i><span>Audit Reports</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-upload"></i><span>Document Submissions</span></Link></li>
              </ul>
            </li>

            {/* Finance */}
            <li>
              <h6 className="submenu-hdr"><span>💰 Finance</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-invoice"></i><span>Invoices</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-currency-rupee"></i><span>Payments</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-cash"></i><span>Trainer Payouts</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-wallet"></i><span>Expenses</span></Link></li>
              </ul>
            </li>

            {/* Resources & Facilities */}
            <li>
              <h6 className="submenu-hdr"><span>🏢 Resources & Facilities</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-door"></i><span>Classrooms</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-devices"></i><span>Equipment</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-books"></i><span>Learning Materials</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-tool"></i><span>Facility Maintenance</span></Link></li>
              </ul>
            </li>

            {/* Reports */}
            <li>
              <h6 className="submenu-hdr"><span>📊 Reports</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-report"></i><span>Training Reports</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-calendar-stats"></i><span>Attendance Summary</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-chart-bar"></i><span>Assessment Reports</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-chart-dots"></i><span>Performance Reports</span></Link></li>
              </ul>
            </li>

            {/* Documents */}
            <li>
              <h6 className="submenu-hdr"><span>📁 Documents</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-folder"></i><span>Centre Documents</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-text"></i><span>Trainee Documents</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-file-certificate"></i><span>Trainer Records</span></Link></li>
              </ul>
            </li>

            {/* Settings */}
            <li>
              <h6 className="submenu-hdr"><span>⚙️ Settings</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-settings"></i><span>Centre Settings</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-users"></i><span>User Management</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-bell"></i><span>Notification Preferences</span></Link></li>
              </ul>
            </li>

            {/* Support */}
            <li>
              <h6 className="submenu-hdr"><span>🛠 Support</span></h6>
              <ul>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-help"></i><span>Helpdesk</span></Link></li>
                <li className={isActive('/tc/coming-soon')}><Link href="/tc/coming-soon"><i className="ti ti-ticket"></i><span>Support Tickets</span></Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
