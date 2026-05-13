'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function TraineeDashboard() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const $ = window.$
    const ApexCharts = window.ApexCharts
    if (!$ || !ApexCharts) return

    const initChart = (id, options) => {
      const el = document.querySelector(id)
      if (el) {
        el.innerHTML = ''
        const chart = new ApexCharts(el, options)
        chart.render()
        return chart
      }
      return null
    }

    initChart("#attendance_donut", {
      chart: { height: 260, type: 'donut', toolbar: { show: false } },
      series: [25, 2, 1, 0], 
      labels: ['Present', 'Late', 'Absent', 'Half Day'],
      colors: ['#3D5EE1', '#1ABE17', '#E82646', '#E9EDF4'],
      dataLabels: { enabled: false },
      legend: { position: 'bottom' },
      plotOptions: {
        pie: {
          donut: {
            size: '70%',
            labels: {
              show: true,
              total: { show: true, label: 'Present', formatter: () => '89%' }
            }
          }
        }
      }
    })
  }, [])

  return (
    <>
      <div className="row g-3">
        {/* ROW 1 LEFT: Profile & Schedule */}
        <div className="col-xxl-4 col-lg-5">
          {/* Profile Banner */}
          <div className="card border-0 rounded-4 overflow-hidden mb-3 profile-banner-card bg-navy">
            <div className="card-body p-4 text-center">
              <div className="mb-3 position-relative d-inline-block">
                <div className="avatar avatar-xxxl bg-light rounded-circle shadow-sm" style={{ width: '120px', height: '120px' }}>
                  <img src="/assets/img/students/student-13.jpg" className="rounded-circle" alt="Profile" />
                </div>
                <span className="position-absolute bottom-0 end-0 badge bg-purple rounded-pill border border-2 border-white px-2 py-1 shadow-sm">#T1234546</span>
              </div>
              <h3 className="fw-bold text-white mb-1">Ramesh Gupta</h3>
              <p className="text-white-50 small mb-3">Enrollment: 2024-25 | Roll No: 36545</p>
              
              <div className="border-top border-white-10 my-3 dotted-line"></div>
              
              <div className="d-flex align-items-center justify-content-between">
                <span className="badge bg-soft-success text-success d-flex align-items-center rounded-pill px-3 py-2">
                  <span className="pulse-dot me-2"></span> Ongoing
                </span>
                <Link href="/trainee/profile" className="btn btn-outline-white btn-sm px-4 rounded-pill">Edit Profile</Link>
              </div>
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-dark mb-0">Today's Schedule</h5>
              <div className="d-flex align-items-center gap-2">
                <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-left"></i></button>
                <span className="small fw-bold">16 May 2024</span>
                <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-right"></i></button>
              </div>
            </div>
            <div className="card-body p-3">
              <div className="d-flex flex-column gap-3 mt-2">
                <div className="schedule-item d-flex align-items-center p-3 rounded-3 bg-light border-start border-4 border-success">
                  <div className="avatar avatar-md bg-white rounded-3 me-3"><i className="ti ti-video text-muted"></i></div>
                  <div className="flex-fill">
                    <h6 className="fw-bold mb-0 text-dark small text-decoration-line-through">Lecture</h6>
                    <span className="smaller text-muted">09:00 - 11:45 AM</span>
                  </div>
                  <span className="badge bg-soft-success text-success rounded-pill px-2 smaller">Completed</span>
                </div>
                <div className="schedule-item d-flex align-items-center p-3 rounded-3 bg-light border-start border-4 border-success">
                  <div className="avatar avatar-md bg-white rounded-3 me-3"><i className="ti ti-coffee text-muted"></i></div>
                  <div className="flex-fill">
                    <h6 className="fw-bold mb-0 text-dark small text-decoration-line-through">Break</h6>
                    <span className="smaller text-muted">11:45 - 12:30 PM</span>
                  </div>
                  <span className="badge bg-soft-success text-success rounded-pill px-2 smaller">Completed</span>
                </div>
                <div className="schedule-item d-flex align-items-center p-3 rounded-3 bg-light border-start border-4 border-warning">
                  <div className="avatar avatar-md bg-white rounded-3 me-3"><i className="ti ti-presentation text-muted"></i></div>
                  <div className="flex-fill">
                    <h6 className="fw-bold mb-0 text-dark small">Lecture</h6>
                    <span className="smaller text-muted">12:30 - 03:30 PM</span>
                  </div>
                  <span className="badge bg-soft-warning text-warning rounded-pill px-2 smaller">Inprogress</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 1 MIDDLE: Attendance */}
        <div className="col-xxl-4 col-lg-7">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-dark mb-0">Attendance</h5>
              <select className="form-select form-select-sm border-0 bg-light rounded-pill px-3" style={{ width: '120px' }}>
                <option>This Week</option>
              </select>
            </div>
            <div className="card-body">
              <p className="mb-3 text-muted small"><i className="ti ti-calendar-event me-2 text-primary"></i>No of total Attendance days <span className="fw-bold text-dark">28 Days</span></p>
              
              <div className="bg-light rounded-3 p-3 mb-4 d-flex justify-content-around text-center border">
                <div><h4 className="fw-bold mb-0 text-primary">25</h4><span className="smaller text-muted">Present</span></div>
                <div className="border-start mx-2"></div>
                <div><h4 className="fw-bold mb-0 text-danger">2</h4><span className="smaller text-muted">Absent</span></div>
                <div className="border-start mx-2"></div>
                <div><h4 className="fw-bold mb-0 text-muted">0</h4><span className="smaller text-muted">Halfday</span></div>
              </div>

              <div className="text-center my-4">
                <div id="attendance_donut" style={{ minHeight: '260px' }}></div>
              </div>

              <div className="bg-light rounded-4 p-3 border">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h6 className="fw-bold mb-0 small">Last 7 Days</h6>
                  <span className="smaller text-muted">14 May 2025 - 21 May 2025</span>
                </div>
                <div className="d-flex gap-2 justify-content-between">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                    <div key={i} className={`att-circle ${i < 4 ? 'bg-success' : i === 4 ? 'bg-danger' : 'bg-gray-300'}`}>
                      {day}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 1 RIGHT: Notice Board */}
        <div className="col-xxl-4">
          <div className="card shadow-sm border-0 rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-dark mb-0">Notice Board</h5>
              <Link href="/trainee/notices" className="small text-primary fw-semibold">View All</Link>
            </div>
            <div className="card-body">
              <div className="d-flex flex-column gap-3 mt-2">
                {[
                  { title: 'New Syllabus Instructions', date: '11 Mar 2026', color: 'blue', icon: 'ti-file-text' },
                  { title: 'World Environment Day Program', date: '21 Apr 2026', color: 'green', icon: 'ti-world' },
                  { title: 'Exam Preparation Notification', date: '13 Mar 2026', color: 'red', icon: 'ti-bell' },
                  { title: 'Online Classes Preparation', date: '24 May 2026', color: 'blue', icon: 'ti-device-laptop' },
                  { title: 'Exam Time Table Release', date: '24 May 2026', color: 'yellow', icon: 'ti-calendar-event' },
                  { title: 'English Exam Preparation', date: '23 Mar 2026', color: 'red', icon: 'ti-bell' },
                ].map((notice, i) => (
                  <Link href="/trainee/notices" key={i} className="notice-row d-flex align-items-center p-2 rounded-3 text-decoration-none">
                    <div className={`avatar avatar-md bg-soft-${notice.color} text-${notice.color === 'yellow' ? 'warning' : notice.color} rounded-circle me-3`}>
                      <i className={`ti ${notice.icon} fs-5`}></i>
                    </div>
                    <div className="flex-fill overflow-hidden">
                      <h6 className="fw-bold mb-0 text-dark small text-truncate">{notice.title}</h6>
                      <span className="smaller text-muted">Added on: {notice.date}</span>
                    </div>
                    <i className="ti ti-chevron-right text-muted ms-2"></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QUICK LINKS */}
      <div className="row g-3 mt-3 mb-4">
        <div className="col-sm-6 col-md-3">
          <Link href="/trainee/fees" className="card border-0 shadow-sm rounded-4 text-center hover-scale p-3 bg-white h-100">
            <div className="avatar avatar-lg bg-soft-primary text-primary mx-auto mb-2 rounded-circle"><i className="ti ti-credit-card fs-4"></i></div>
            <h6 className="fw-bold text-dark mb-0">Pay Fees</h6>
          </Link>
        </div>
        <div className="col-sm-6 col-md-3">
          <Link href="/trainee/results" className="card border-0 shadow-sm rounded-4 text-center hover-scale p-3 bg-white h-100">
            <div className="avatar avatar-lg bg-soft-success text-success mx-auto mb-2 rounded-circle"><i className="ti ti-chart-bar fs-4"></i></div>
            <h6 className="fw-bold text-dark mb-0">Exam Result</h6>
          </Link>
        </div>
        <div className="col-sm-6 col-md-3">
          <Link href="/trainee/calendar" className="card border-0 shadow-sm rounded-4 text-center hover-scale p-3 bg-white h-100">
            <div className="avatar avatar-lg bg-soft-warning text-warning mx-auto mb-2 rounded-circle"><i className="ti ti-calendar fs-4"></i></div>
            <h6 className="fw-bold text-dark mb-0">Calendar</h6>
          </Link>
        </div>
        <div className="col-sm-6 col-md-3">
          <Link href="/trainee/attendance" className="card border-0 shadow-sm rounded-4 text-center hover-scale p-3 bg-white h-100">
            <div className="avatar avatar-lg bg-soft-dark text-dark mx-auto mb-2 rounded-circle"><i className="ti ti-users fs-4"></i></div>
            <h6 className="fw-bold text-dark mb-0">Attendance</h6>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .bg-navy { background: #1D2144; }
        .bg-purple { background: #8E33FF; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-blue { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        .bg-soft-green { background: #e6f7e9; color: #1abe17; }
        .bg-soft-yellow { background: #fff8eb; color: #ffb800; }
        .bg-soft-dark { background: #f1f1f1; color: #333; }
        
        .btn-outline-white { border-color: rgba(255,255,255,0.4); color: #fff; }
        .btn-outline-white:hover { background: #fff; color: #1D2144; }
        
        .profile-banner-card { position: relative; }
        .profile-banner-card::before { content: ''; position: absolute; top: -50px; right: -50px; width: 150px; height: 150px; background: rgba(255,255,255,0.05); border-radius: 50%; }
        
        .pulse-dot { width: 8px; height: 8px; background: #1abe17; border-radius: 50%; display: inline-block; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(2.5); opacity: 0; } }
        
        .smaller { font-size: 11px; }
        .att-circle { width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 12px; color: #fff; font-weight: bold; }
        .bg-gray-300 { background: #dee2e6; color: #6c757d; }
        
        .notice-row:hover { background: #f8f9fa; }
        .hover-scale { transition: transform 0.2s; }
        .hover-scale:hover { transform: translateY(-5px); }
        
        .bg-white-10 { background-color: rgba(255,255,255,0.1); }
        .dotted-line { border-style: dotted !important; }
      `}</style>
    </>
  )
}
