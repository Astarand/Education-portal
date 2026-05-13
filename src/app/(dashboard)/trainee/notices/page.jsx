'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const noticesData = [
  { id: 1, title: 'New Syllabus Instructions', category: 'Academic', date: '11 Mar 2026', priority: 'High', description: 'The updated syllabus for Camera Operation has been released. All trainees must download and review the new study material from the portal. It contains updated modules for 4K workflows and HDR production.', icon: 'ti-file-text', color: 'blue' },
  { id: 2, title: 'World Environment Day Program', category: 'Event', date: '21 Apr 2026', priority: 'Medium', description: 'A special program will be held on World Environment Day. All trainees are requested to participate actively in the tree plantation drive and campus cleaning activity.', icon: 'ti-world', color: 'green' },
  { id: 3, title: 'Exam Preparation Notification', category: 'Exam', date: '13 Mar 2026', priority: 'High', description: 'Final assessments are scheduled for next month. Trainees must complete all pending assignments before appearing for the exam. Ensure you have your hall tickets ready.', icon: 'ti-bell', color: 'red' },
  { id: 4, title: 'Online Classes Preparation', category: 'Academic', date: '24 May 2026', priority: 'Medium', description: 'Online classes will begin from next week. Ensure your system meets the minimum requirements: High-speed internet, working webcam, and necessary editing software.', icon: 'ti-device-laptop', color: 'blue' },
  { id: 5, title: 'Exam Time Table Release', category: 'Exam', date: '24 May 2026', priority: 'High', description: 'The exam timetable has been released. Check your schedule and prepare accordingly. Exams will be held in two shifts: 09:00 AM and 02:00 PM.', icon: 'ti-calendar-event', color: 'yellow' },
  { id: 6, title: 'English Exam Preparation', category: 'Exam', date: '23 Mar 2026', priority: 'Medium', description: 'English communication exam preparation sessions will be held every Saturday from 10 AM. Attendance is mandatory for all Batch A students.', icon: 'ti-bell', color: 'red' },
  { id: 7, title: 'Holiday Notice', category: 'Event', date: '01 May 2026', priority: 'Low', description: 'Centre will remain closed on 1st May on account of Labour Day. Classes will resume normally from 2nd May.', icon: 'ti-info-circle', color: 'gray' },
  { id: 8, title: 'Fee Payment Reminder', category: 'Academic', date: '15 Apr 2026', priority: 'High', description: 'Last date for fee payment is 30 April 2026. Kindly pay on time to avoid penalty. Payment can be made online or at the centre cash counter.', icon: 'ti-credit-card', color: 'orange' },
]

export default function NoticesPage() {
  const [expandedId, setExpandedId] = useState(null)
  const [filter, setFilter] = useState('All')

  const filteredNotices = noticesData.filter(n => filter === 'All' || n.category === filter)

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Notice Board</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item active">Notice</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <select 
            className="form-select form-select-sm border-0 shadow-sm rounded-pill px-4" 
            style={{ width: '150px' }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Academic</option>
            <option>Exam</option>
            <option>Event</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="d-flex flex-column gap-3">
            {filteredNotices.map((notice) => (
              <div 
                key={notice.id} 
                className={`card border-0 shadow-sm rounded-4 overflow-hidden notice-card ${expandedId === notice.id ? 'active' : ''}`}
                onClick={() => setExpandedId(expandedId === notice.id ? null : notice.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-body p-4">
                  <div className="d-flex align-items-center flex-wrap gap-3">
                    <div className={`avatar avatar-lg bg-soft-${notice.color} text-${notice.color === 'yellow' ? 'warning' : notice.color} rounded-circle`}>
                      <i className={`ti ${notice.icon} fs-4`}></i>
                    </div>
                    <div className="flex-fill">
                      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
                        <div>
                          <h5 className="fw-bold mb-1 text-dark">{notice.title}</h5>
                          <div className="d-flex align-items-center gap-2">
                            <span className="badge bg-light text-muted border rounded-pill px-2 py-1 small">{notice.category}</span>
                            <span className="smaller text-muted"><i className="ti ti-calendar me-1"></i> {notice.date}</span>
                          </div>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <span className={`badge ${
                            notice.priority === 'High' ? 'bg-danger' : 
                            notice.priority === 'Medium' ? 'bg-warning' : 'bg-secondary'
                          } rounded-pill px-3 py-1 smaller`}>
                            {notice.priority} Priority
                          </span>
                          <i className={`ti ti-chevron-${expandedId === notice.id ? 'up' : 'down'} text-muted`}></i>
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedId === notice.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-top mt-4">
                          <p className="text-muted mb-0 lh-lg">{notice.description}</p>
                          <div className="mt-4 d-flex gap-2">
                            <button className="btn btn-soft-primary btn-sm rounded-pill px-4">Download Attachment</button>
                            <button className="btn btn-outline-light btn-sm rounded-pill px-4 text-dark border">Mark as Read</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-soft-blue { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-green { background: #e6f7e9; color: #1abe17; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        .bg-soft-yellow { background: #fff8eb; color: #ffb800; }
        .bg-soft-gray { background: #f1f1f1; color: #666; }
        .bg-soft-orange { background: #fff5e9; color: #fd7e14; }
        
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .btn-soft-primary { background: #eef1fd; color: #3D5EE1; border: 0; }
        .btn-soft-primary:hover { background: #3D5EE1; color: #fff; }
        
        .notice-card { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); border: 1px solid transparent !important; }
        .notice-card:hover { transform: translateX(5px); box-shadow: 0 10px 20px rgba(0,0,0,0.05) !important; border-color: #eef1fd !important; }
        .notice-card.active { border-color: #3D5EE1 !important; box-shadow: 0 10px 30px rgba(61, 94, 225, 0.1) !important; }
        
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
