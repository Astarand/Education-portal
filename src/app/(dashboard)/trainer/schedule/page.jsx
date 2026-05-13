'use client'

import { useState } from 'react'
import Link from 'next/link'

const classes = [
  {
    time: '09:10 AM - 10:50 AM',
    subject: 'Camera Operation Basics',
    batch: 'Batch A',
    room: 'Room 101',
    trainees: 28,
    type: 'Theory',
    status: 'Ongoing',
  },
  {
    time: '11:00 AM - 12:30 PM',
    subject: 'Lighting Techniques',
    batch: 'Batch B',
    room: 'Lab 2',
    trainees: 22,
    type: 'Practical',
    status: 'Upcoming',
  },
  {
    time: '02:00 PM - 03:30 PM',
    subject: 'Video Editing Fundamentals',
    batch: 'Batch A',
    room: 'Computer Lab',
    trainees: 28,
    type: 'Practical',
    status: 'Upcoming',
  },
]

const events = [
  { time: '09:10 AM - 10:50 PM', title: 'Parents, Teacher Meet', date: '15 July 2024', color: 'blue' },
  { time: '09:10 AM - 10:50 PM', title: 'Staff Meeting', date: '10 July 2024', color: 'red' },
  { time: '10:00 AM - 11:00 AM', title: 'Trainer Assessment', date: '20 July 2024', color: 'yellow' },
]

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState('16 May 2024')

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Today's Schedule</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainer/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Teaching</li>
              <li className="breadcrumb-item active">Today's Schedule</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <button className="btn btn-primary d-flex align-items-center px-4 rounded-pill shadow-sm">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Schedule
          </button>
        </div>
      </div>

      {/* Date Navigation */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body p-3">
          <div className="d-flex align-items-center justify-content-center gap-4 mb-3">
            <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-left"></i></button>
            <h5 className="mb-0 fw-bold text-primary">{currentDate}</h5>
            <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-right"></i></button>
          </div>
          <div className="d-flex justify-content-center gap-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={i} className={`day-pill ${i === 3 ? 'active' : ''}`}>
                <span className="small fw-bold">{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row">
        {/* Section 1: Today's Classes */}
        <div className="col-lg-8">
          <h5 className="fw-bold mb-3 d-flex align-items-center">
            <i className="ti ti-clock-play me-2 text-primary"></i>Today's Classes
          </h5>
          <div className="row g-3 mb-4">
            {classes.map((cls, idx) => (
              <div className="col-12" key={idx}>
                <div className="card shadow-sm border-0 rounded-4 class-card overflow-hidden">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <span className="text-muted small fw-medium d-flex align-items-center mb-1">
                          <i className="ti ti-clock me-1"></i> {cls.time}
                        </span>
                        <h5 className="fw-bold text-dark mb-1">{cls.subject}</h5>
                        <div className="d-flex align-items-center gap-3 text-muted small">
                          <span><i className="ti ti-users me-1"></i> {cls.batch}</span>
                          <span><i className="ti ti-map-pin me-1"></i> {cls.room}</span>
                          <span><i className="ti ti-user-group me-1"></i> {cls.trainees} Trainees</span>
                        </div>
                      </div>
                      <div className="text-end">
                        <span className={`badge mb-2 rounded-pill px-3 py-2 ${
                          cls.status === 'Ongoing' ? 'badge-ongoing' : 'badge-upcoming'
                        }`}>
                          {cls.status === 'Ongoing' && <span className="pulse-dot me-2"></span>}
                          {cls.status}
                        </span>
                        <div className="small text-primary fw-semibold">{cls.type}</div>
                      </div>
                    </div>
                    <div className="d-flex gap-2">
                      <button className="btn btn-primary btn-sm px-4 rounded-pill">Mark Attendance</button>
                      <button className="btn btn-outline-light border btn-sm px-4 rounded-pill text-dark">View Details</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section 3: Attendance Summary */}
          <div className="card shadow-sm border-0 rounded-4 mb-4 overflow-hidden">
            <div className="card-header bg-white border-0 pt-4 pb-0">
              <h6 className="fw-bold text-dark mb-0">Attendance Summary (Last 7 Days)</h6>
            </div>
            <div className="card-body">
              <div className="d-flex gap-2 mb-4">
                {['G', 'G', 'G', 'R', 'G', 'Y', 'Gr'].map((c, i) => (
                  <div key={i} className={`att-pill att-${c.toLowerCase()}`}></div>
                ))}
              </div>
              <div className="row g-3">
                <div className="col-md-3 col-6">
                  <div className="p-3 bg-light rounded-3 text-center">
                    <h5 className="fw-bold text-success mb-0">25</h5>
                    <span className="text-muted smaller">Present</span>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="p-3 bg-light rounded-3 text-center">
                    <h5 className="fw-bold text-danger mb-0">2</h5>
                    <span className="text-muted smaller">Absent</span>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="p-3 bg-light rounded-3 text-center">
                    <h5 className="fw-bold text-warning mb-0">0</h5>
                    <span className="text-muted smaller">Halfday</span>
                  </div>
                </div>
                <div className="col-md-3 col-6">
                  <div className="p-3 bg-light rounded-3 text-center">
                    <h5 className="fw-bold text-info mb-0">1</h5>
                    <span className="text-muted smaller">Late</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Upcoming Events */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 rounded-4">
            <div className="card-header bg-white border-0 pt-4 pb-0">
              <h6 className="fw-bold text-dark mb-0">Upcoming Events</h6>
            </div>
            <div className="card-body">
              <div className="d-flex flex-column gap-3">
                {events.map((ev, i) => (
                  <div key={i} className={`event-item event-${ev.color}`}>
                    <h6 className="fw-bold text-dark mb-1">{ev.title}</h6>
                    <div className="d-flex justify-content-between small text-muted">
                      <span>{ev.date}</span>
                      <span>{ev.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .day-pill { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 1px solid #ddd; color: #666; cursor: pointer; transition: all 0.2s; }
        .day-pill.active { background: #3D5EE1; border-color: #3D5EE1; color: #fff; box-shadow: 0 4px 8px rgba(61, 94, 225, 0.3); }
        
        .class-card { border-left: 5px solid #3D5EE1; }
        .badge-ongoing { background: #e6f7e9; color: #1abe17; }
        .badge-upcoming { background: #eef1fd; color: #3D5EE1; }
        
        .pulse-dot { width: 8px; height: 8px; background: #1abe17; border-radius: 50%; display: inline-block; animation: pulse 1.5s infinite; }
        @keyframes pulse { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(2.5); opacity: 0; } }
        
        .event-item { padding: 12px 15px; border-left: 4px solid #ddd; background: #f8f9fa; border-radius: 4px; }
        .event-blue { border-left-color: #3D5EE1; }
        .event-red { border-left-color: #e82646; }
        .event-yellow { border-left-color: #ffb800; }
        
        .att-pill { width: 100%; height: 30px; border-radius: 4px; }
        .att-g { background: #1abe17; }
        .att-r { background: #e82646; }
        .att-y { background: #ffb800; }
        .att-gr { background: #ddd; }
        
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
