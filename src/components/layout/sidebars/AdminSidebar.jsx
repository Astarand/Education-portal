'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from  'next/navigation'
import { useAuthStore } from  '@/store/authStore'
import { useSidebarStore } from  '@/store/sidebarStore'
import { useRouter } from  'next/navigation'

export default function AdminSidebar() {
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
                <span className="text-dark ms-2 fw-normal">Admin Panel</span>
              </a>
            </li>
          </ul>
          <ul>
            <li>
              <h6 className="submenu-hdr"><span>Main</span></h6>
              <ul>
                <li className={isActive('/admin/dashboard')}><Link href="/admin/dashboard"><i className="ti ti-layout-dashboard"></i><span>Dashboard</span></Link></li>
              </ul>
            </li>
            
            {/* User Management */}
            <li>
              <h6 className="submenu-hdr"><span>User Management</span></h6>
              <ul>
                <li className={isActive('/admin/training-partners')}><Link href="/admin/training-partners"><i className="ti ti-users-group"></i><span>Training Partners</span></Link></li>
                <li className={isActive('/admin/training-centres')}><Link href="/admin/training-centres"><i className="ti ti-home"></i><span>Training Centres</span></Link></li>
                <li className={isActive('/admin/trainers')}><Link href="/admin/trainers"><i className="ti ti-user-check"></i><span>Trainers</span></Link></li>
                <li className={isActive('/admin/trainees')}><Link href="/admin/trainees"><i className="ti ti-school"></i><span>Trainees</span></Link></li>
                <li className={isActive('/admin/employers')}><Link href="/admin/employers"><i className="ti ti-briefcase"></i><span>Employers</span></Link></li>
              </ul>
            </li>

            {/* Training Management */}
            <li>
              <h6 className="submenu-hdr"><span>Training Management</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-book"></i><span>Courses</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/course-master')}><Link href="/admin/course-master">Course Master</Link></li>
                    <li className={isActive('/admin/qp-nos-mapping')}><Link href="/admin/qp-nos-mapping">QP / NOS Mapping</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-layout-grid"></i><span>Batches</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/create-batch')}><Link href="/admin/create-batch">Create Batch</Link></li>
                    <li className={isActive('/admin/batch-lifecycle')}><Link href="/admin/batch-lifecycle">Batch Lifecycle</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-presentation"></i><span>Training Delivery</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/online-sessions')}><Link href="/admin/online-sessions">Online Sessions</Link></li>
                    <li className={isActive('/admin/offline-training-logs')}><Link href="/admin/offline-training-logs">Offline Training Logs</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Assessment & Exams */}
            <li>
              <h6 className="submenu-hdr"><span>Assessment & Exams</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-file-check"></i><span>Assessments</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/assessment-templates')}><Link href="/admin/assessment-templates">Assessment Templates</Link></li>
                    <li className={isActive('/admin/competency-mapping')}><Link href="/admin/competency-mapping">Competency Mapping</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-clipboard-check"></i><span>Examinations</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/exam-scheduling')}><Link href="/admin/exam-scheduling">Exam Scheduling</Link></li>
                    <li className={isActive('/admin/exam-results')}><Link href="/admin/exam-results">Exam Results</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-star"></i><span>Evaluation</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/marks-verification')}><Link href="/admin/marks-verification">Marks Verification</Link></li>
                    <li className={isActive('/admin/re-evaluation')}><Link href="/admin/re-evaluation">Re-Evaluation</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Certification & Accreditation */}
            <li>
              <h6 className="submenu-hdr"><span>Certification & Accreditation</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-certificate"></i><span>Certification</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/issue-certificates')}><Link href="/admin/issue-certificates">Issue Certificates</Link></li>
                    <li className={isActive('/admin/certificate-verification')}><Link href="/admin/certificate-verification">Certificate Verification</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-award"></i><span>Accreditation</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/centre-accreditation')}><Link href="/admin/centre-accreditation">Centre Accreditation</Link></li>
                    <li className={isActive('/admin/trainer-accreditation')}><Link href="/admin/trainer-accreditation">Trainer Accreditation</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Placement & Career */}
            <li>
              <h6 className="submenu-hdr"><span>Placement & Career</span></h6>
              <ul>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-briefcase-2"></i><span>Jobs</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/job-postings')}><Link href="/admin/job-postings">Job Postings</Link></li>
                    <li className={isActive('/admin/vacancy-approvals')}><Link href="/admin/vacancy-approvals">Vacancy Approvals</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-chart-line"></i><span>Placements</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/placement-tracking')}><Link href="/admin/placement-tracking">Placement Tracking</Link></li>
                    <li className={isActive('/admin/post-placement')}><Link href="/admin/post-placement">Post-Placement (30/90/180 Days)</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Compliance & Audit */}
            <li>
              <h6 className="submenu-hdr"><span>Compliance & Audit</span></h6>
              <ul>
                <li className={isActive('/admin/compliance-dashboard')}><Link href="/admin/compliance-dashboard"><i className="ti ti-dashboard"></i><span>Compliance Dashboard</span></Link></li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-file-search"></i><span>Inspections</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/inspection-schedule')}><Link href="/admin/inspection-schedule">Inspection Schedule</Link></li>
                    <li className={isActive('/admin/inspection-reports')}><Link href="/admin/inspection-reports">Inspection Reports</Link></li>
                  </ul>
                </li>
                <li className="submenu">
                  <a href="#!"><i className="ti ti-checkup-list"></i><span>Audits</span><span className="menu-arrow"></span></a>
                  <ul>
                    <li className={isActive('/admin/audit-checklist')}><Link href="/admin/audit-checklist">Audit Checklist</Link></li>
                    <li className={isActive('/admin/non-compliance-issues')}><Link href="/admin/non-compliance-issues">Non-Compliance Issues</Link></li>
                  </ul>
                </li>
              </ul>
            </li>

            {/* Finance */}
            <li>
              <h6 className="submenu-hdr"><span>Finance</span></h6>
              <ul>
                <li className={isActive('/admin/invoices')}><Link href="/admin/invoices"><i className="ti ti-file-invoice"></i><span>Invoices</span></Link></li>
                <li className={isActive('/admin/payments')}><Link href="/admin/payments"><i className="ti ti-currency-rupee"></i><span>Payments</span></Link></li>
                <li className={isActive('/admin/trainer-payouts')}><Link href="/admin/trainer-payouts"><i className="ti ti-cash"></i><span>Trainer Payouts</span></Link></li>
              </ul>
            </li>

            {/* Reports & Analytics */}
            <li>
              <h6 className="submenu-hdr"><span>Reports & Analytics</span></h6>
              <ul>
                <li className={isActive('/admin/mis-reports')}><Link href="/admin/mis-reports"><i className="ti ti-report"></i><span>MIS Reports</span></Link></li>
                <li className={isActive('/admin/performance-reports')}><Link href="/admin/performance-reports"><i className="ti ti-chart-bar"></i><span>Performance Reports</span></Link></li>
                <li className={isActive('/admin/compliance-reports')}><Link href="/admin/compliance-reports"><i className="ti ti-chart-dots"></i><span>Compliance Reports</span></Link></li>
              </ul>
            </li>

            {/* Document Management */}
            <li>
              <h6 className="submenu-hdr"><span>Document Management</span></h6>
              <ul>
                <li className={isActive('/admin/uploaded-documents')}><Link href="/admin/uploaded-documents"><i className="ti ti-file-upload"></i><span>Uploaded Documents</span></Link></li>
                <li className={isActive('/admin/verification-status')}><Link href="/admin/verification-status"><i className="ti ti-file-check"></i><span>Verification Status</span></Link></li>
              </ul>
            </li>

            {/* Settings */}
            <li>
              <h6 className="submenu-hdr"><span>Settings</span></h6>
              <ul>
                <li className={isActive('/admin/roles-permissions')}><Link href="/admin/roles-permissions"><i className="ti ti-shield-lock"></i><span>Roles & Permissions</span></Link></li>
                <li className={isActive('/admin/workflow-settings')}><Link href="/admin/workflow-settings"><i className="ti ti-workflow"></i><span>Workflow Settings</span></Link></li>
                <li className={isActive('/admin/notification-templates')}><Link href="/admin/notification-templates"><i className="ti ti-bell"></i><span>Notification Templates</span></Link></li>
              </ul>
            </li>

            {/* Support */}
            <li>
              <h6 className="submenu-hdr"><span>Support</span></h6>
              <ul>
                <li className={isActive('/admin/helpdesk-tickets')}><Link href="/admin/helpdesk-tickets"><i className="ti ti-ticket"></i><span>Helpdesk Tickets</span></Link></li>
                <li className={isActive('/admin/user-queries')}><Link href="/admin/user-queries"><i className="ti ti-help"></i><span>User Queries</span></Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
