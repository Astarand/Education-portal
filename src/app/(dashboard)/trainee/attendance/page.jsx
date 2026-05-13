'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const attendanceData = [
  { date: '06 May 2026', day: 'Wed', subject: 'Camera Basics', trainer: 'Arun Sharma', time: '09:00-11:45', status: 'Present' },
  { date: '05 May 2026', day: 'Tue', subject: 'Video Editing', trainer: 'Meena Pillai', time: '12:30-03:30', status: 'Present' },
  { date: '04 May 2026', day: 'Mon', subject: 'Camera Basics', trainer: 'Arun Sharma', time: '09:00-11:45', status: 'Present' },
  { date: '03 May 2026', day: 'Sun', subject: '-', trainer: '-', time: '-', status: 'Holiday' },
  { date: '02 May 2026', day: 'Sat', subject: '-', trainer: '-', time: '-', status: 'Holiday' },
  { date: '01 May 2026', day: 'Fri', subject: 'Lighting Lab', trainer: 'Arun Sharma', time: '11:00-12:30', status: 'Absent' },
  { date: '30 Apr 2026', day: 'Thu', subject: 'Sound Recording', trainer: 'Suresh Babu', time: '02:00-03:30', status: 'Present' },
  { date: '29 Apr 2026', day: 'Wed', subject: 'Camera Basics', trainer: 'Arun Sharma', time: '09:00-11:45', status: 'Late' },
]

export default function TraineeAttendancePage() {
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

    initChart("#attendance_overview_chart", {
      chart: { height: 260, type: 'donut', toolbar: { show: false } },
      series: [25, 2, 1, 0], 
      labels: ['Present', 'Late', 'Absent', 'Half Day'],
      colors: ['#3D5EE1', '#1ABE17', '#E82646', '#E9EDF4'],
      dataLabels: { enabled: false },
      legend: { position: 'bottom' },
      plotOptions: {
        pie: {
          donut: {
            size: '75%',
            labels: {
              show: true,
              total: { show: true, label: 'Attended', formatter: () => '89.3%' }
            }
          }
        }
      }
    })
  }, [])

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Attendance Records</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Attendance & Progress</li>
              <li className="breadcrumb-item active">Attendance Records</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-sm-6 col-md-3">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-primary text-primary rounded-4"><i className="ti ti-calendar fs-3"></i></div>
              <div>
                <h4 className="fw-bold mb-0 text-dark">28</h4>
                <span className="smaller text-muted">Total Days</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-success text-success rounded-4"><i className="ti ti-calendar-check fs-3"></i></div>
              <div>
                <h4 className="fw-bold mb-0 text-dark">25</h4>
                <span className="smaller text-muted">Present</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-red text-red rounded-4"><i className="ti ti-calendar-x fs-3"></i></div>
              <div>
                <h4 className="fw-bold mb-0 text-dark">2</h4>
                <span className="smaller text-muted">Absent</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-md-3">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-gray text-muted rounded-4"><i className="ti ti-calendar-clock fs-3"></i></div>
              <div>
                <h4 className="fw-bold mb-0 text-dark">0</h4>
                <span className="smaller text-muted">Halfday</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* DONUT CHART */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Attendance Overview</h5>
            </div>
            <div className="card-body p-4 text-center">
              <div id="attendance_overview_chart" style={{ minHeight: '260px' }}></div>
              <p className="mt-3 smaller text-muted fw-bold">You have attended <span className="text-primary">89.3%</span> of total classes</p>
            </div>
          </div>
        </div>

        {/* LAST 7 DAYS PILLS */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Last 7 Days</h5>
              <p className="smaller text-muted mb-0">14 May - 21 May 2025</p>
            </div>
            <div className="card-body p-4">
              <div className="d-flex gap-2 justify-content-between mb-4">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <div key={i} className="text-center flex-fill">
                    <div className={`att-circle rounded-pill py-3 fw-bold small mb-2 mx-auto ${
                      i < 4 ? 'bg-success text-white' : i === 4 ? 'bg-danger text-white' : 'bg-gray-200 text-muted'
                    }`} style={{ width: '40px' }}>
                      {day}
                    </div>
                    <span className="smaller text-muted d-block">{14 + i} May</span>
                  </div>
                ))}
              </div>
              <div className="bg-light rounded-4 p-3 border">
                <h6 className="smaller fw-bold text-muted text-uppercase mb-3">Legend</h6>
                <div className="d-flex flex-wrap gap-3">
                  <div className="d-flex align-items-center gap-2 smaller fw-semibold"><div className="bg-success rounded-circle" style={{ width: '8px', height: '8px' }}></div> Present</div>
                  <div className="d-flex align-items-center gap-2 smaller fw-semibold"><div className="bg-danger rounded-circle" style={{ width: '8px', height: '8px' }}></div> Absent</div>
                  <div className="d-flex align-items-center gap-2 smaller fw-semibold"><div className="bg-warning rounded-circle" style={{ width: '8px', height: '8px' }}></div> Late</div>
                  <div className="d-flex align-items-center gap-2 smaller fw-semibold"><div className="bg-gray-200 rounded-circle" style={{ width: '8px', height: '8px' }}></div> Holiday</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FULL ATTENDANCE TABLE */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <h5 className="fw-bold text-dark mb-0">Detailed Attendance</h5>
          <select className="form-select form-select-sm border-light bg-light rounded-pill px-3" style={{ width: '120px' }}>
            <option>May 2024</option>
            <option>April 2024</option>
          </select>
        </div>
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light border-0">
                <tr>
                  <th className="border-0 rounded-start text-muted smaller text-uppercase px-3">#</th>
                  <th className="border-0 text-muted smaller text-uppercase">Date</th>
                  <th className="border-0 text-muted smaller text-uppercase">Day</th>
                  <th className="border-0 text-muted smaller text-uppercase">Subject</th>
                  <th className="border-0 text-muted smaller text-uppercase">Trainer</th>
                  <th className="border-0 text-muted smaller text-uppercase">Time</th>
                  <th className="border-0 rounded-end text-muted smaller text-uppercase px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((row, i) => (
                  <tr key={i}>
                    <td className="px-3 text-muted smaller">{i + 1}</td>
                    <td><span className="small fw-bold text-dark">{row.date}</span></td>
                    <td><span className="small text-muted">{row.day}</span></td>
                    <td><span className="small fw-semibold">{row.subject}</span></td>
                    <td><span className="small text-muted">{row.trainer}</span></td>
                    <td><span className="small text-muted">{row.time}</span></td>
                    <td className="px-3">
                      <span className={`badge ${
                        row.status === 'Present' ? 'bg-soft-success text-success' : 
                        row.status === 'Absent' ? 'bg-soft-red text-red' : 
                        row.status === 'Late' ? 'bg-soft-warning text-warning' : 'bg-soft-gray text-muted'
                      } rounded-pill px-2 smaller`}>
                        ● {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        .bg-soft-gray { background: #f1f1f1; color: #666; }
        .bg-gray-200 { background: #e9ecef; }
        
        .smaller { font-size: 11px; }
        
        .table thead th { font-weight: 700; padding-top: 12px; padding-bottom: 12px; }
        .table tbody td { padding-top: 15px; padding-bottom: 15px; border-bottom: 1px solid #f8f9fa; }
      `}</style>
    </>
  )
}
