'use client'

import { useState } from 'react'
import Link from 'next/link'

const batches = [
  {
    id: 'BAT-001',
    name: 'Batch A',
    course: 'Camera Operation Basics',
    startDate: '10 Jan 2024',
    endDate: '30 Jun 2024',
    totalTrainees: 28,
    present: 25,
    absent: 2,
    late: 1,
    progress: 80,
    status: 'Active',
    schedule: 'Mon-Fri, 09:10 AM - 10:50 AM',
    room: 'Room 101',
    color: '#3D5EE1'
  },
  {
    id: 'BAT-002',
    name: 'Batch B',
    course: 'Lighting for Film & TV',
    startDate: '15 Feb 2024',
    endDate: '15 Aug 2024',
    totalTrainees: 22,
    present: 18,
    absent: 3,
    late: 1,
    progress: 68,
    status: 'Active',
    schedule: 'Mon-Wed-Fri, 11:00 AM - 12:30 PM',
    room: 'Lab 2',
    color: '#ffb800'
  },
  {
    id: 'BAT-003',
    name: 'Batch C',
    course: 'Sound Recording Techniques',
    startDate: '01 Mar 2024',
    endDate: '31 Aug 2024',
    totalTrainees: 18,
    present: 10,
    absent: 6,
    late: 2,
    progress: 26,
    status: 'Active',
    schedule: 'Tue-Thu, 02:00 PM - 03:30 PM',
    room: 'Room 203',
    color: '#00d0e1'
  },
]

const students = [
  { name: 'Rohit Kumar', batch: 'Batch A', progress: 98, performer: true },
  { name: 'Anjali Singh', batch: 'Batch A', progress: 88, performer: false },
  { name: 'Prakash Yadav', batch: 'Batch B', progress: 75, performer: false },
  { name: 'Pooja Sharma', batch: 'Batch B', progress: 65, performer: false },
  { name: 'Vikram Mehta', batch: 'Batch C', progress: 60, performer: false },
]

export default function BatchesPage() {
  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">My Batches</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainer/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Teaching</li>
              <li className="breadcrumb-item active">My Batches</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <button className="btn btn-white btn-sm shadow-sm rounded-pill px-4 border-0">View All</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-3 d-flex flex-row align-items-center bg-primary text-white">
            <div className="btn btn-icon btn-lg bg-white-transparent rounded-circle me-3 text-white"><i className="ti ti-layout-grid"></i></div>
            <div>
              <h4 className="fw-bold mb-0">3</h4>
              <span className="small opacity-75">Total Batches</span>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-3 d-flex flex-row align-items-center bg-success text-white">
            <div className="btn btn-icon btn-lg bg-white-transparent rounded-circle me-3 text-white"><i className="ti ti-activity"></i></div>
            <div>
              <h4 className="fw-bold mb-0">2</h4>
              <span className="small opacity-75">Active Batches</span>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 rounded-4 p-3 d-flex flex-row align-items-center bg-info text-white">
            <div className="btn btn-icon btn-lg bg-white-transparent rounded-circle me-3 text-white"><i className="ti ti-checkup-list"></i></div>
            <div>
              <h4 className="fw-bold mb-0">1</h4>
              <span className="small opacity-75">Completed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column: Batch Status & Cards */}
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-header bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
              <h6 className="fw-bold text-dark mb-0">Batch Status</h6>
              <Link href="#!" className="small text-primary fw-semibold">View All</Link>
            </div>
            <div className="card-body">
              {batches.map(batch => (
                <div key={batch.id} className="mb-3">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="small fw-semibold text-dark">{batch.name}</span>
                    <span className="small text-muted">{batch.progress}%</span>
                  </div>
                  <div className="progress rounded-pill" style={{ height: '8px' }}>
                    <div className="progress-bar rounded-pill" style={{ width: `${batch.progress}%`, backgroundColor: batch.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="row g-3">
            {batches.map(batch => (
              <div className="col-md-6" key={batch.id}>
                <div className="card shadow-sm border-0 rounded-4 overflow-hidden h-100">
                  <div className="card-header bg-light border-0 d-flex justify-content-between align-items-center py-3">
                    <div className="d-flex align-items-center">
                      <span className="text-primary small fw-bold me-2">{batch.id}</span>
                      <h6 className="fw-bold mb-0 text-dark">{batch.name}</h6>
                    </div>
                    <span className="badge bg-soft-success text-success rounded-pill px-3">Active</span>
                  </div>
                  <div className="card-body p-4">
                    <div className="mb-3">
                      <div className="d-flex align-items-center small text-muted mb-2">
                        <i className="ti ti-book me-2 text-primary"></i> {batch.course}
                      </div>
                      <div className="progress rounded-pill" style={{ height: '6px' }}>
                        <div className="progress-bar rounded-pill" style={{ width: `${batch.progress}%`, backgroundColor: batch.color }}></div>
                      </div>
                    </div>

                    <div className="d-flex flex-column gap-2 mb-4">
                      <div className="d-flex align-items-center small text-dark"><i className="ti ti-users me-2 text-muted"></i> {batch.totalTrainees} Trainees</div>
                      <div className="d-flex align-items-center small text-dark"><i className="ti ti-calendar me-2 text-muted"></i> {batch.startDate} - {batch.endDate}</div>
                      <div className="d-flex align-items-center small text-dark"><i className="ti ti-clock me-2 text-muted"></i> {batch.schedule}</div>
                      <div className="d-flex align-items-center small text-dark"><i className="ti ti-map-pin me-2 text-muted"></i> {batch.room}</div>
                    </div>

                    <div className="bg-light rounded-3 p-3 mb-4 d-flex justify-content-between text-center">
                      <div><h6 className="fw-bold mb-0 text-success">{batch.present}</h6><span className="smaller text-muted">Present</span></div>
                      <div><h6 className="fw-bold mb-0 text-danger">{batch.absent}</h6><span className="smaller text-muted">Absent</span></div>
                      <div><h6 className="fw-bold mb-0 text-warning">{batch.late}</h6><span className="smaller text-muted">Late</span></div>
                    </div>

                    <div className="d-flex gap-2">
                      <button className="btn btn-primary flex-fill rounded-pill btn-sm py-2">View Trainees</button>
                      <button className="btn btn-outline-light border flex-fill rounded-pill btn-sm py-2 text-dark">Take Attendance</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Student Progress */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white border-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
              <h6 className="fw-bold text-dark mb-0">Student Progress</h6>
              <select className="form-select form-select-sm border-0 bg-light rounded-pill px-3" style={{ width: '120px' }}>
                <option>This Month</option>
              </select>
            </div>
            <div className="card-body">
              <div className="d-flex flex-column gap-4 mt-2">
                {students.map((stu, i) => (
                  <div key={i} className="d-flex align-items-center">
                    <div className="avatar avatar-md bg-light rounded-circle me-3 d-flex align-items-center justify-content-center text-primary fw-bold">
                      {stu.name.charAt(0)}
                    </div>
                    <div className="flex-fill">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <div>
                          <h6 className="fw-bold mb-0 text-dark small">{stu.name}</h6>
                          <span className="smaller text-muted">{stu.batch}</span>
                        </div>
                        <div className="text-end">
                          <span className="small fw-bold text-primary">{stu.progress}%</span>
                          {stu.performer && <i className="ti ti-trophy text-warning ms-1"></i>}
                        </div>
                      </div>
                      <div className="progress rounded-pill" style={{ height: '6px' }}>
                        <div className="progress-bar rounded-pill bg-primary" style={{ width: `${stu.progress}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn btn-outline-primary w-100 mt-4 rounded-pill py-2 small fw-bold">View Full Report</button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-white-transparent { background: rgba(255, 255, 255, 0.2); }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
