"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const roleMenu = [
  { href: "/super-admin", label: "Super Admin" },
  { href: "/employee", label: "Employee" },
  { href: "/training-partner", label: "Training Partner" },
  { href: "/training-center", label: "Training Center" },
  { href: "/trainer", label: "Trainer" },
  { href: "/trainee", label: "Trainee" },
];

const superAdminSidebarHtml = `
  <div class="sidebar" id="sidebar">
    <div class="sidebar-inner slimscroll">
      <div id="sidebar-menu" class="sidebar-menu">
        <ul>
          <li>
            <a href="javascript:void(0);" class="d-flex align-items-center border bg-white rounded p-2 mb-4">
              <img src="/assets/img/icons/global-img.svg" class="avatar avatar-md img-fluid rounded" alt="Profile">
              <span class="text-dark ms-2 fw-normal">Admin Panel</span>
            </a>
          </li>
        </ul>
        <ul>
          <li>
            <h6 class="submenu-hdr"><span>Main</span></h6>
            <ul>
              <li class="active"><a href="/super-admin"><i class="ti ti-layout-dashboard"></i><span>Dashboard</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>User Management</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-building"></i><span>Training Partners</span></a></li>
              <li><a href="#"><i class="ti ti-home"></i><span>Training Centres</span></a></li>
              <li><a href="#"><i class="ti ti-user-check"></i><span>Trainers</span></a></li>
              <li><a href="#"><i class="ti ti-school"></i><span>Trainees</span></a></li>
              <li><a href="#"><i class="ti ti-briefcase"></i><span>Employers</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Training Management</span></h6>
            <ul>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-book"></i><span>Courses</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Course Master</a></li>
                  <li><a href="#">QP / NOS Mapping</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-layout-grid"></i><span>Batches</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Create Batch</a></li>
                  <li><a href="#">Batch Lifecycle</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-presentation"></i><span>Training Delivery</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Online Sessions</a></li>
                  <li><a href="#">Offline Training Logs</a></li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Assessment & Exams</span></h6>
            <ul>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-file-check"></i><span>Assessments</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Assessment Templates</a></li>
                  <li><a href="#">Competency Mapping</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-clipboard-check"></i><span>Examinations</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Exam Scheduling</a></li>
                  <li><a href="#">Exam Results</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-star"></i><span>Evaluation</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Marks Verification</a></li>
                  <li><a href="#">Re-Evaluation</a></li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Certification & Accreditation</span></h6>
            <ul>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-certificate"></i><span>Certification</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Issue Certificates</a></li>
                  <li><a href="#">Certificate Verification</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-award"></i><span>Accreditation</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Centre Accreditation</a></li>
                  <li><a href="#">Trainer Accreditation</a></li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Placement & Career</span></h6>
            <ul>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-briefcase-2"></i><span>Jobs</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Job Postings</a></li>
                  <li><a href="#">Vacancy Approvals</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-chart-line"></i><span>Placements</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Placement Tracking</a></li>
                  <li><a href="#">Post-Placement (30/90/180 Days)</a></li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Compliance & Audit</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-dashboard"></i><span>Compliance Dashboard</span></a></li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-file-search"></i><span>Inspections</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Inspection Schedule</a></li>
                  <li><a href="#">Inspection Reports</a></li>
                </ul>
              </li>
              <li class="submenu">
                <a href="javascript:void(0);"><i class="ti ti-checkup-list"></i><span>Audits</span><span class="menu-arrow"></span></a>
                <ul>
                  <li><a href="#">Audit Checklist</a></li>
                  <li><a href="#">Non-Compliance Issues</a></li>
                </ul>
              </li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Finance</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-file-invoice"></i><span>Invoices</span></a></li>
              <li><a href="#"><i class="ti ti-currency-rupee"></i><span>Payments</span></a></li>
              <li><a href="#"><i class="ti ti-cash"></i><span>Trainer Payouts</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Reports & Analytics</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-report"></i><span>MIS Reports</span></a></li>
              <li><a href="#"><i class="ti ti-chart-bar"></i><span>Performance Reports</span></a></li>
              <li><a href="#"><i class="ti ti-chart-dots"></i><span>Compliance Reports</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Document Management</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-file-upload"></i><span>Uploaded Documents</span></a></li>
              <li><a href="#"><i class="ti ti-file-check"></i><span>Verification Status</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Settings</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-shield-lock"></i><span>Roles & Permissions</span></a></li>
              <li><a href="#"><i class="ti ti-workflow"></i><span>Workflow Settings</span></a></li>
              <li><a href="#"><i class="ti ti-bell"></i><span>Notification Templates</span></a></li>
            </ul>
          </li>

          <li>
            <h6 class="submenu-hdr"><span>Support</span></h6>
            <ul>
              <li><a href="#"><i class="ti ti-ticket"></i><span>Helpdesk Tickets</span></a></li>
              <li><a href="#"><i class="ti ti-help"></i><span>User Queries</span></a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </div>
`;

export default function AppSidebar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/super-admin")) {
    return <div dangerouslySetInnerHTML={{ __html: superAdminSidebarHtml }} />;
  }

  return (
    <aside className="platform-sidebar">
      <div className="platform-sidebar__brand">MEPSC</div>
      <nav>
        <ul className="platform-sidebar__menu">
          {roleMenu.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
