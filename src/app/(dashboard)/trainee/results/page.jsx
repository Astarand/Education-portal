'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const subjectResults = [
  {
    course: 'Camera Operation Basics',
    shortName: 'Camera',
    assessment: 88,
    exam: 62,
    practical: 82,
    total: '188/250 (75.2%)',
    grade: 'B+',
    result: 'Pass',
  },
  {
    course: 'Advanced Video Editing',
    shortName: 'Editing',
    assessment: 91,
    exam: 87,
    practical: 95,
    total: '273/300 (91%)',
    grade: 'A+',
    result: 'Pass',
  },
  {
    course: 'Sound Recording Techniques',
    shortName: 'Sound',
    assessment: 0,
    exam: 0,
    practical: 0,
    total: 'Pending',
    grade: '-',
    result: 'Pending',
  },
]

const leaderboard = [
  { rank: 1, name: 'Rohit Kumar', score: '91%', badge: '🥇' },
  { rank: 2, name: 'Anjali Singh', score: '88%', badge: '🥈' },
  { rank: 3, name: 'Ramesh Gupta', score: '84%', badge: '🥉', isMe: true },
  { rank: 4, name: 'Prakash Yadav', score: '78%', badge: '' },
  { rank: 5, name: 'Pooja Sharma', score: '72%', badge: '' },
]

export default function ResultsPage() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const getGradeColor = (grade) => {
    if (grade === 'A+') return 'text-success-dark fw-bold'
    if (grade === 'A') return 'text-success fw-bold'
    if (grade === 'B+') return 'text-primary fw-bold'
    if (grade === 'B') return 'text-info fw-bold'
    if (grade === 'C') return 'text-warning fw-bold'
    if (grade === 'F') return 'text-danger fw-bold'
    return 'text-muted'
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Results</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Assessments & Exams</li>
              <li className="breadcrumb-item active">Results</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* TOP PERFORMANCE CARD */}
      <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden performance-banner">
        <div className="card-body p-4 text-white d-flex justify-content-between align-items-center flex-wrap gap-4">
          <div className="d-flex align-items-center gap-4">
            <div className="avatar avatar-xxl bg-white rounded-circle p-1">
              <img src="/assets/img/students/student-13.jpg" className="rounded-circle img-fluid" alt="Ramesh" />
            </div>
            <div>
              <h3 className="fw-bold mb-1">Ramesh Gupta</h3>
              <p className="mb-0 opacity-75 small text-white">Roll No: 36545 | Batch A</p>
              <div className="mt-2 d-flex gap-2">
                <span className="badge bg-white-20 rounded-pill px-3">Overall: 84.3%</span>
                <span className="badge bg-white-20 rounded-pill px-3">Grade: A</span>
              </div>
            </div>
          </div>
          <div className="text-end text-sm-start">
            <h6 className="fw-bold mb-1">Performance: Above Average 🌟</h6>
            <p className="smaller opacity-75 mb-3 text-white">You've cleared all subjects appeared so far.</p>
            <button className="btn btn-white rounded-pill px-4 fw-bold shadow-sm">
              <i className="ti ti-download me-2"></i> Download Report Card
            </button>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* SECTION 1: Subject-wise Result Table */}
        <div className="col-xl-8">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Subject-wise Performance</h5>
            </div>
            <div className="card-body p-4">
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr className="table-light">
                      <th className="border-0 px-3 py-3 text-muted smaller text-uppercase">Course</th>
                      <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Assessments</th>
                      <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Theory Exam</th>
                      <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Practical</th>
                      <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Total</th>
                      <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Grade</th>
                      <th className="border-0 px-3 py-3 text-muted smaller text-uppercase text-end">Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subjectResults.map((sub, i) => (
                      <tr key={i}>
                        <td className="px-3 fw-bold text-dark small">{sub.course}</td>
                        <td className="text-center small">{typeof sub.assessment === 'number' ? `${sub.assessment}%` : sub.assessment}</td>
                        <td className="text-center small">{typeof sub.exam === 'number' ? `${sub.exam}%` : sub.exam}</td>
                        <td className="text-center small">{typeof sub.practical === 'number' ? `${sub.practical}%` : sub.practical}</td>
                        <td className="text-center small fw-bold text-dark">{sub.total}</td>
                        <td className={`text-center ${getGradeColor(sub.grade)}`}>{sub.grade}</td>
                        <td className="px-3 text-end">
                          <span className={`badge ${sub.result === 'Pass' ? 'bg-soft-success text-success' : 'bg-soft-warning text-warning'} rounded-pill px-2 smaller`}>
                            {sub.result}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Rank in Batch */}
        <div className="col-xl-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
              <h5 className="fw-bold text-dark mb-0">Batch Ranking</h5>
            </div>
            <div className="card-body p-4">
              <div className="bg-soft-primary rounded-4 p-3 mb-4 text-center border-dashed border-primary">
                <h6 className="fw-bold text-primary mb-1">Your Rank: 3rd</h6>
                <p className="smaller text-muted mb-0 text-dark">out of 28 trainees 🏅</p>
              </div>

              <h6 className="fw-bold text-dark mb-3 smaller text-uppercase text-muted">Top 5 Leaderboard</h6>
              <div className="d-flex flex-column gap-2">
                {leaderboard.map((user) => (
                  <div key={user.rank} className={`d-flex align-items-center justify-content-between p-2 rounded-3 ${user.isMe ? 'bg-soft-primary border border-primary-light' : 'bg-light'}`}>
                    <div className="d-flex align-items-center gap-3">
                      <span className="fw-bold text-muted small">{user.rank}</span>
                      <span className={`small fw-bold ${user.isMe ? 'text-primary' : 'text-dark'}`}>{user.name} {user.isMe && '(You)'}</span>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <span className="small fw-bold text-dark">{user.score}</span>
                      <span className="fs-5">{user.badge}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: Performance Bar Chart */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-0 pt-4 px-4 pb-0">
          <h5 className="fw-bold text-dark mb-0">Performance Comparison</h5>
        </div>
        <div className="card-body p-4">
          <div style={{ width: '100%', height: 350 }}>
            {isMounted && (
              <ResponsiveContainer>
                <BarChart data={subjectResults.filter(s => s.result === 'Pass')} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis dataKey="shortName" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6c757d' }} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                  <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }} />
                  <Bar name="Assessment %" dataKey="assessment" fill="#8E33FF" radius={[4, 4, 0, 0]} barSize={30} />
                  <Bar name="Exam %" dataKey="exam" fill="#3D5EE1" radius={[4, 4, 0, 0]} barSize={30} />
                  <Bar name="Practical %" dataKey="practical" fill="#1ABE17" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .performance-banner { background: linear-gradient(135deg, #3D5EE1 0%, #1D2144 100%); }
        .bg-white-20 { background-color: rgba(255,255,255,0.2); }
        .btn-white { background: #fff; color: #1D2144; border: 0; }
        .btn-white:hover { background: #f8f9fa; }
        
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        
        .border-dashed { border: 1px dashed !important; }
        .border-primary-light { border-color: rgba(61, 94, 225, 0.2) !important; }
        
        .text-success-dark { color: #0a58ca; }
        
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
