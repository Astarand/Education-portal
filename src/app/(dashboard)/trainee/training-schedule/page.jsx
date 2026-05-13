'use client'

import { useState } from 'react'
import Link from 'next/link'

const scheduleData = [
  { time: '09:00 AM', duration: '09:00 - 11:45 AM', type: 'Lecture', subject: 'Camera Operation Basics', room: 'Room 101', trainer: 'Arun Sharma', status: 'Completed', icon: 'ti-video' },
  { time: '11:45 AM', duration: '11:45 - 12:30 PM', type: 'Break', subject: 'Lunch Break', room: '', trainer: '', status: 'Completed', icon: 'ti-coffee' },
  { time: '12:30 PM', duration: '12:30 - 03:30 PM', type: 'Practical', subject: 'Video Editing Lab', room: 'Computer Lab', trainer: 'Meena Pillai', status: 'Inprogress', icon: 'ti-device-laptop' },
  { time: '04:00 PM', duration: '04:00 - 05:30 PM', type: 'Lecture', subject: 'Lighting Techniques', room: 'Studio 2', trainer: 'Arun Sharma', status: 'Upcoming', icon: 'ti-bulb' },
]

const days = [
  { short: 'Mon', full: 'Monday' },
  { short: 'Tue', full: 'Tuesday' },
  { short: 'Wed', full: 'Wednesday' },
  { short: 'Thu', full: 'Thursday' },
  { short: 'Fri', full: 'Friday' },
  { short: 'Sat', full: 'Saturday' },
  { short: 'Sun', full: 'Sunday' },
]

export default function TrainingSchedulePage() {
  const [activeDay, setActiveDay] = useState('Mon')

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Training Schedule</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Learning</li>
              <li className="breadcrumb-item active">Training Schedule</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* WEEK NAVIGATOR */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-3">
          <div className="d-flex align-items-center justify-content-between mb-3 px-2">
            <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-left"></i></button>
            <h6 className="fw-bold mb-0">14 May 2025 - 21 May 2025</h6>
            <button className="btn btn-icon btn-sm btn-light rounded-circle"><i className="ti ti-chevron-right"></i></button>
          </div>
          <div className="d-flex gap-2 justify-content-between">
            {days.map((day) => (
              <button 
                key={day.short} 
                className={`flex-fill btn rounded-pill py-2 border-0 fw-bold small ${activeDay === day.short ? 'btn-primary shadow' : 'btn-light text-muted'}`}
                onClick={() => setActiveDay(day.short)}
              >
                {day.short}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* SCHEDULE TIMELINE */}
        <div className="col-xl-8">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">{activeDay}'s Timeline</h5>
            </div>
            <div className="card-body p-4">
              <div className="timeline-container">
                {scheduleData.map((item, i) => (
                  <div key={i} className="timeline-item d-flex gap-4 mb-4">
                    <div className="time-col text-end" style={{ minWidth: '80px' }}>
                      <span className="fw-bold text-dark small">{item.time}</span>
                    </div>
                    <div className="marker-col position-relative d-flex flex-column align-items-center">
                      <div className={`marker rounded-circle shadow-sm d-flex align-items-center justify-content-center ${
                        item.status === 'Completed' ? 'bg-success' : 
                        item.status === 'Inprogress' ? 'bg-warning' : 'bg-primary'
                      }`} style={{ width: '12px', height: '12px', zIndex: 2 }}></div>
                      {i < scheduleData.length - 1 && <div className="line bg-light flex-fill" style={{ width: '2px', marginTop: '5px' }}></div>}
                    </div>
                    <div className="content-col flex-fill">
                      <div className={`card border-0 rounded-4 p-3 ${
                        item.status === 'Inprogress' ? 'bg-soft-warning border-start border-4 border-warning' : 'bg-light border-0'
                      }`}>
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <div className="d-flex align-items-center gap-2">
                            <i className={`ti ${item.icon} fs-5 text-muted`}></i>
                            <h6 className="fw-bold mb-0 text-dark small">{item.type} - {item.subject}</h6>
                          </div>
                          <span className={`badge ${
                            item.status === 'Completed' ? 'bg-soft-success text-success' : 
                            item.status === 'Inprogress' ? 'bg-soft-warning text-warning' : 'bg-soft-primary text-primary'
                          } rounded-pill px-2 smaller`}>
                            ● {item.status}
                          </span>
                        </div>
                        <div className="d-flex align-items-center gap-4 smaller text-muted">
                          {item.room && <span><i className="ti ti-map-pin me-1"></i>{item.room}</span>}
                          {item.trainer && <span><i className="ti ti-user me-1"></i>{item.trainer}</span>}
                          <span><i className="ti ti-clock me-1"></i>{item.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="timeline-item d-flex gap-4">
                  <div className="time-col text-end" style={{ minWidth: '80px' }}>
                    <span className="fw-bold text-muted small">05:30 PM</span>
                  </div>
                  <div className="marker-col">
                    <div className="marker rounded-circle bg-light" style={{ width: '12px', height: '12px' }}></div>
                  </div>
                  <div className="content-col flex-fill">
                    <span className="smaller text-muted fw-bold text-uppercase">End of Classes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MONTHLY CALENDAR SIDEBAR */}
        <div className="col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Monthly Overview</h5>
              <p className="smaller text-muted mb-0">May 2024</p>
            </div>
            <div className="card-body p-4">
              <div className="calendar-grid text-center">
                <div className="row g-0 mb-2">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i} className="col fw-bold smaller text-muted">{d}</div>)}
                </div>
                {[...Array(5)].map((_, r) => (
                  <div key={r} className="row g-0 mb-1">
                    {[...Array(7)].map((_, c) => {
                      const dayNum = r * 7 + c - 2; 
                      const isToday = dayNum === 16;
                      const hasClass = [1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 20, 22, 23, 25, 26, 27].includes(dayNum);
                      return (
                        <div key={c} className="col p-1">
                          <div className={`cal-day smaller fw-bold d-flex align-items-center justify-content-center rounded-circle mx-auto ${
                            dayNum <= 0 || dayNum > 31 ? 'text-transparent' : 
                            isToday ? 'bg-primary text-white shadow' : 
                            hasClass ? 'bg-soft-primary text-primary' : 'text-dark'
                          }`} style={{ width: '28px', height: '28px', cursor: 'pointer' }}>
                            {dayNum > 0 && dayNum <= 31 ? dayNum : ''}
                            {hasClass && !isToday && <div className="dot position-absolute" style={{ width: '4px', height: '4px', background: '#3D5EE1', borderRadius: '50%', bottom: '2px' }}></div>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-top">
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="bg-primary rounded-circle" style={{ width: '10px', height: '10px' }}></div>
                  <span className="smaller text-dark fw-semibold">Class Scheduled</span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-soft-primary rounded-circle" style={{ width: '10px', height: '10px' }}></div>
                  <span className="smaller text-muted">No Classes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        
        .smaller { font-size: 11px; }
        .text-transparent { color: transparent; }
        
        .timeline-container { position: relative; }
        .marker-col::after { content: ''; position: absolute; top: 0; bottom: 0; left: 50%; transform: translateX(-50%); width: 1px; background: #eee; z-index: 1; }
        
        .cal-day:hover { background: #f1f1f1; }
        .bg-primary.cal-day:hover { background: #3D5EE1; }
      `}</style>
    </>
  )
}
