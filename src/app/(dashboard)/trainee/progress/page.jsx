'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const progressStats = [
  { label: 'Overall Progress', value: '67%', icon: 'ti-chart-line', color: 'primary' },
  { label: 'Topics Completed', value: '25/37', icon: 'ti-book', color: 'success' },
  { label: 'Hours Logged', value: '100/220', icon: 'ti-clock', color: 'warning' },
  { label: 'Assignments Done', value: '8/12', icon: 'ti-clipboard-check', color: 'info' },
]

const courseProgress = [
  { course: 'Camera Operation Basics', progress: 80, topicsCompleted: 8, totalTopics: 12, hoursLogged: 80, totalHours: 120, status: 'Ongoing' },
  { course: 'Advanced Video Editing', progress: 100, topicsCompleted: 15, totalTopics: 15, hoursLogged: 150, totalHours: 150, status: 'Completed' },
  { course: 'Sound Recording Techniques', progress: 20, topicsCompleted: 2, totalTopics: 10, hoursLogged: 20, totalHours: 100, status: 'Upcoming' },
]

const weeklyActivityData = [
  { week: 'Week 1', classes: 18, selfStudy: 5 },
  { week: 'Week 2', classes: 22, selfStudy: 8 },
  { week: 'Week 3', classes: 20, selfStudy: 6 },
  { week: 'Week 4', classes: 24, selfStudy: 10 },
]

const topicsData = [
  { no: 1, topic: 'Introduction to Camera Types', completed: true, date: '12 Jan 2024' },
  { no: 2, topic: 'Camera Settings & Controls', completed: true, date: '15 Jan 2024' },
  { no: 3, topic: 'Framing & Composition', completed: true, date: '18 Jan 2024' },
  { no: 4, topic: 'Lighting Basics', completed: true, date: '22 Jan 2024' },
  { no: 5, topic: 'White Balance & Exposure', completed: true, date: '25 Jan 2024' },
  { no: 6, topic: 'Focus Techniques', completed: true, date: '29 Jan 2024' },
  { no: 7, topic: 'Movement & Panning', completed: true, date: '02 Feb 2024' },
  { no: 8, topic: 'Recording Audio with Camera', completed: true, date: '05 Feb 2024' },
  { no: 9, topic: 'Outdoor Shooting Techniques', completed: false, date: null },
  { no: 10, topic: 'Studio Setup', completed: false, date: null },
  { no: 11, topic: 'Post-Production Basics', completed: false, date: null },
  { no: 12, topic: 'Final Project', completed: false, date: null },
]

export default function ProgressTrackingPage() {
  const [selectedCourse, setSelectedCourse] = useState('Camera Operation Basics')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const getProgressColor = (progress) => {
    if (progress <= 30) return 'bg-danger'
    if (progress <= 70) return 'bg-warning'
    if (progress < 100) return 'bg-primary'
    return 'bg-success'
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Progress Tracking</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Attendance & Progress</li>
              <li className="breadcrumb-item active">Progress Tracking</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* STATS ROW */}
      <div className="row g-3 mb-4">
        {progressStats.map((stat, i) => (
          <div key={i} className="col-sm-6 col-xl-3">
            <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
              <div className="d-flex align-items-center gap-3">
                <div className={`avatar avatar-lg bg-soft-${stat.color} text-${stat.color} rounded-4`}><i className={`ti ${stat.icon} fs-3`}></i></div>
                <div>
                  <h4 className="fw-bold mb-0 text-dark">{stat.value}</h4>
                  <span className="smaller text-muted">{stat.label}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        {/* SECTION 1: Course-wise Progress */}
        <div className="col-xl-7">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Course Progress Overview</h5>
            </div>
            <div className="card-body p-4">
              <div className="d-flex flex-column gap-3">
                {courseProgress.map((cp, i) => (
                  <div key={i} className="card border-light shadow-none rounded-4 p-3">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="fw-bold text-dark mb-0">{cp.course}</h6>
                      <span className={`badge ${cp.status === 'Completed' ? 'bg-soft-success text-success' : cp.status === 'Ongoing' ? 'bg-soft-primary text-primary' : 'bg-soft-warning text-warning'} rounded-pill px-3`}>
                        {cp.status}
                      </span>
                    </div>
                    <div className="d-flex align-items-center gap-3 mb-2">
                      <div className="progress rounded-pill flex-fill" style={{ height: '10px' }}>
                        <div className={`progress-bar rounded-pill ${getProgressColor(cp.progress)}`} style={{ width: `${cp.progress}%` }}></div>
                      </div>
                      <span className="small fw-bold text-dark">{cp.progress}%</span>
                    </div>
                    <div className="d-flex align-items-center gap-3 smaller text-muted">
                      <span><i className="ti ti-list-check me-1"></i> Topics: {cp.topicsCompleted}/{cp.totalTopics}</span>
                      <span className="border-start ps-3"><i className="ti ti-clock me-1"></i> Hours: {cp.hoursLogged}/{cp.totalHours} hrs</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: Weekly Activity Chart */}
        <div className="col-xl-5">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
              <h5 className="fw-bold text-dark mb-0">Weekly Activity</h5>
              <select className="form-select form-select-sm border-0 bg-light rounded-pill px-3" style={{ width: '120px' }}>
                <option>This Month</option>
              </select>
            </div>
            <div className="card-body p-4">
              <div style={{ width: '100%', height: 300 }}>
                {isMounted && (
                  <ResponsiveContainer>
                    <BarChart data={weeklyActivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                      <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                      <Tooltip cursor={{ fill: '#f8f9fa' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                      <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }} />
                      <Bar name="Classes Attended" dataKey="classes" fill="#3D5EE1" radius={[4, 4, 0, 0]} barSize={20} />
                      <Bar name="Self Study" dataKey="selfStudy" fill="#1ABE17" radius={[4, 4, 0, 0]} barSize={20} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: Topic Completion Checklist */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center flex-wrap gap-2">
          <h5 className="fw-bold text-dark mb-0">Topic Checklist — {selectedCourse}</h5>
          <select 
            className="form-select form-select-sm border-light bg-light rounded-pill px-3" 
            style={{ width: '220px' }}
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <option>Camera Operation Basics</option>
            <option>Advanced Video Editing</option>
            <option>Sound Recording Techniques</option>
          </select>
        </div>
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table align-middle">
              <thead>
                <tr className="table-light">
                  <th className="border-0 px-4 py-3 text-muted smaller text-uppercase" style={{ width: '80px' }}>Status</th>
                  <th className="border-0 py-3 text-muted smaller text-uppercase" style={{ width: '80px' }}>No</th>
                  <th className="border-0 py-3 text-muted smaller text-uppercase">Topic Name</th>
                  <th className="border-0 px-4 py-3 text-muted smaller text-uppercase text-end">Completion Date</th>
                </tr>
              </thead>
              <tbody>
                {topicsData.map((topic) => (
                  <tr key={topic.no} className={topic.completed ? '' : 'opacity-50'}>
                    <td className="px-4">
                      <div className={`avatar avatar-xs rounded-circle d-flex align-items-center justify-content-center ${topic.completed ? 'bg-success text-white' : 'bg-light border text-transparent'}`} style={{ width: '24px', height: '24px' }}>
                        {topic.completed && <i className="ti ti-check fs-6"></i>}
                      </div>
                    </td>
                    <td className="fw-bold text-muted smaller">{topic.no}</td>
                    <td><span className={`fw-bold ${topic.completed ? 'text-dark' : 'text-muted'}`}>{topic.topic}</span></td>
                    <td className="px-4 text-end">
                      <span className="smaller text-muted">{topic.date || 'Pending'}</span>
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
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        .bg-soft-info { background: #e0f4ff; color: #0dcaf0; }
        
        .smaller { font-size: 11px; }
        .text-transparent { color: transparent; }
      `}</style>
    </>
  )
}
