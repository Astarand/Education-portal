'use client'

import { useState } from 'react'
import Link from 'next/link'

const assessmentsData = [
  {
    id: 'ASS-001', title: 'Camera Operation - Unit 1 Test',
    course: 'Camera Operation Basics', type: 'Written Test',
    dueDate: '20 Jan 2024', submittedDate: '19 Jan 2024',
    maxMarks: 50, obtainedMarks: 44,
    status: 'Graded',
  },
  {
    id: 'ASS-002', title: 'Practical Assessment - Lighting',
    course: 'Camera Operation Basics', type: 'Practical',
    dueDate: '05 Feb 2024', submittedDate: '05 Feb 2024',
    maxMarks: 100, obtainedMarks: 82,
    status: 'Graded',
  },
  {
    id: 'ASS-003', title: 'Video Editing Mid-Term',
    course: 'Advanced Video Editing', type: 'Project',
    dueDate: '15 Mar 2024', submittedDate: '14 Mar 2024',
    maxMarks: 100, obtainedMarks: 91,
    status: 'Graded',
  },
  {
    id: 'ASS-004', title: 'Sound Theory Test',
    course: 'Sound Recording Techniques', type: 'Written Test',
    dueDate: '10 Apr 2024', submittedDate: '10 Apr 2024',
    maxMarks: 50, obtainedMarks: null,
    status: 'Submitted',
  },
  {
    id: 'ASS-005', title: 'Camera Final Practical',
    course: 'Camera Operation Basics', type: 'Practical',
    dueDate: '30 Jun 2024', submittedDate: null,
    maxMarks: 100, obtainedMarks: null,
    status: 'Pending',
  },
  {
    id: 'ASS-006', title: 'Video Editing Final Project',
    course: 'Advanced Video Editing', type: 'Project',
    dueDate: '25 Jun 2024', submittedDate: null,
    maxMarks: 100, obtainedMarks: null,
    status: 'Pending',
  },
]

export default function AssessmentsPage() {
  const [filter, setFilter] = useState('All')

  const filteredData = assessmentsData.filter(item => filter === 'All' || item.status === filter)

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Assessments</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Assessments & Exams</li>
              <li className="breadcrumb-item active">Assessments</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <div className="btn-group p-1 bg-white shadow-sm rounded-pill">
            {['All', 'Pending', 'Submitted', 'Graded'].map(f => (
              <button 
                key={f} 
                className={`btn btn-sm rounded-pill px-3 border-0 ${filter === f ? 'btn-primary shadow-sm' : 'text-muted'}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-primary text-primary rounded-4"><i className="ti ti-clipboard-list fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">6</h4><span className="smaller text-muted">Total Assessments</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-red text-red rounded-4"><i className="ti ti-clock-pause fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">2</h4><span className="smaller text-muted">Pending</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-success text-success rounded-4"><i className="ti ti-circle-check fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">4</h4><span className="smaller text-muted">Submitted</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="row g-4">
        {filteredData.map((item) => (
          <div key={item.id} className="col-xl-6">
            <div className="card border-0 shadow-sm rounded-4 h-100 assessment-card">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <span className="smaller fw-bold text-primary mb-1 d-block">{item.id}</span>
                    <h5 className="fw-bold text-dark mb-1">{item.title}</h5>
                  </div>
                  <span className={`badge ${
                    item.status === 'Graded' ? 'bg-soft-success text-success' : 
                    item.status === 'Submitted' ? 'bg-soft-primary text-primary' : 'bg-soft-red text-red'
                  } rounded-pill px-3`}>
                    {item.status} {item.status === 'Graded' && <i className="ti ti-check ms-1"></i>}
                  </span>
                </div>

                <div className="d-flex flex-wrap gap-3 mb-4">
                  <div className="d-flex align-items-center gap-2 smaller text-muted">
                    <i className="ti ti-book fs-5"></i>
                    <span>{item.course}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 smaller text-muted">
                    <i className="ti ti-category fs-5"></i>
                    <span>{item.type}</span>
                  </div>
                </div>

                <div className="border-top pt-4 mt-2">
                  <div className="row g-3">
                    <div className="col-6">
                      <span className="smaller text-muted d-block mb-1">Due Date</span>
                      <span className="small fw-bold text-dark"><i className="ti ti-calendar me-1"></i> {item.dueDate}</span>
                    </div>
                    <div className="col-6">
                      <span className="smaller text-muted d-block mb-1">Submitted Date</span>
                      <span className="small fw-bold text-dark">
                        {item.submittedDate ? <><i className="ti ti-calendar-check me-1"></i> {item.submittedDate}</> : <span className="text-muted italic">Not yet</span>}
                      </span>
                    </div>
                  </div>
                </div>

                {item.status === 'Graded' ? (
                  <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="small fw-bold">Score: {item.obtainedMarks} / {item.maxMarks}</span>
                      <span className="smaller fw-bold text-success">{Math.round((item.obtainedMarks / item.maxMarks) * 100)}%</span>
                    </div>
                    <div className="progress rounded-pill" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-success rounded-pill" 
                        role="progressbar" 
                        style={{ width: `${(item.obtainedMarks / item.maxMarks) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ) : item.status === 'Submitted' ? (
                  <div className="mt-4 p-3 bg-light rounded-3 text-center">
                    <span className="smaller text-muted"><i className="ti ti-hourglass-low me-2"></i>Waiting for instructor evaluation...</span>
                  </div>
                ) : (
                  <div className="mt-4">
                    <button className="btn btn-outline-primary w-100 rounded-pill py-2 fw-bold">
                      <i className="ti ti-upload me-2"></i> Submit Assignment
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        
        .assessment-card { transition: all 0.3s ease; border: 1px solid #f1f1f1 !important; }
        .assessment-card:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important; border-color: #3D5EE1 !important; }
        
        .smaller { font-size: 11px; }
        .italic { font-style: italic; }
      `}</style>
    </>
  )
}
