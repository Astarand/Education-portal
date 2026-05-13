'use client'

import Link from 'next/link'

const upcomingExams = [
  {
    id: 'EXM-004',
    title: 'Camera Operation Final Exam',
    course: 'Camera Operation Basics',
    date: '28 Jun 2024', time: '10:00 AM - 12:00 PM',
    venue: 'Exam Hall 1',
    type: 'Theory + Practical',
    maxMarks: 150,
    hallTicket: true,
    status: 'Upcoming',
  },
  {
    id: 'EXM-005',
    title: 'Sound Recording Theory Exam',
    course: 'Sound Recording Techniques',
    date: '15 Jul 2024', time: '02:00 PM - 04:00 PM',
    venue: 'Room 203',
    type: 'Theory',
    maxMarks: 100,
    hallTicket: false,
    status: 'Upcoming',
  },
]

const pastExams = [
  { id: 'EXM-001', title: 'Camera Unit 1 Exam', course: 'Camera Operation Basics', date: '25 Jan 2024', type: 'Theory', maxMarks: 50, obtainedMarks: 44, result: 'Pass', status: 'Completed' },
  { id: 'EXM-002', title: 'Lighting Practical Exam', course: 'Camera Operation Basics', date: '10 Feb 2024', type: 'Practical', maxMarks: 100, obtainedMarks: 82, result: 'Pass', status: 'Completed' },
  { id: 'EXM-003', title: 'Video Editing Mid Exam', course: 'Advanced Video Editing', date: '20 Mar 2024', type: 'Theory+Practical', maxMarks: 100, obtainedMarks: 91, result: 'Pass', status: 'Completed' },
]

export default function ExamsPage() {
  const downloadToast = (type) => {
    alert(`${type} downloaded successfully!`)
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">Exams</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Assessments & Exams</li>
              <li className="breadcrumb-item active">Exams</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-warning text-warning rounded-4"><i className="ti ti-calendar-event fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">2</h4><span className="smaller text-muted">Upcoming Exams</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-primary text-primary rounded-4"><i className="ti ti-writing fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">3</h4><span className="smaller text-muted">Appeared</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-success text-success rounded-4"><i className="ti ti-medal fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">3</h4><span className="smaller text-muted">Passed</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* UPCOMING EXAMS */}
      <div className="mb-5">
        <h5 className="fw-bold text-dark mb-3">Upcoming Exams</h5>
        <div className="alert alert-warning border-0 shadow-sm rounded-4 mb-4 d-flex align-items-center gap-3 p-3">
          <i className="ti ti-bell-ringing fs-3 text-warning"></i>
          <span className="small fw-semibold">📢 2 exams are scheduled in the next 30 days. Prepare accordingly!</span>
        </div>

        <div className="row g-4">
          {upcomingExams.map((exam) => (
            <div key={exam.id} className="col-xl-6">
              <div className="card border-0 shadow-sm rounded-4 overflow-hidden exam-card-upcoming">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div>
                      <span className="smaller fw-bold text-muted mb-1 d-block">{exam.id}</span>
                      <h5 className="fw-bold text-dark mb-0">{exam.title}</h5>
                    </div>
                    <span className="badge bg-soft-warning text-warning rounded-pill px-3">Upcoming</span>
                  </div>

                  <div className="row g-3 mb-4">
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center gap-2 small text-muted mb-2">
                        <i className="ti ti-calendar-event fs-5"></i>
                        <span>{exam.date}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2 small text-muted">
                        <i className="ti ti-clock fs-5"></i>
                        <span>{exam.time}</span>
                      </div>
                    </div>
                    <div className="col-sm-6">
                      <div className="d-flex align-items-center gap-2 small text-muted mb-2">
                        <i className="ti ti-map-pin fs-5"></i>
                        <span>{exam.venue}</span>
                      </div>
                      <div className="d-flex align-items-center gap-2 small text-muted">
                        <i className="ti ti-file-description fs-5"></i>
                        <span>{exam.type}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-light rounded-4 p-3 d-flex justify-content-between align-items-center">
                    <div>
                      <span className="smaller text-muted d-block">Max Marks</span>
                      <span className="fw-bold text-dark">{exam.maxMarks} Marks</span>
                    </div>
                    <button 
                      className={`btn btn-sm rounded-pill px-4 ${exam.hallTicket ? 'btn-primary' : 'btn-light border disabled opacity-50'}`}
                      onClick={() => exam.hallTicket && downloadToast('Hall Ticket')}
                    >
                      <i className="ti ti-download me-2"></i> Download Hall Ticket
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAST EXAMS */}
      <div>
        <h5 className="fw-bold text-dark mb-3">Past Exams</h5>
        <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="border-0 px-4 py-3 text-muted smaller text-uppercase">Exam ID</th>
                    <th className="border-0 py-3 text-muted smaller text-uppercase">Exam Name</th>
                    <th className="border-0 py-3 text-muted smaller text-uppercase">Date</th>
                    <th className="border-0 py-3 text-muted smaller text-uppercase">Type</th>
                    <th className="border-0 py-3 text-muted smaller text-uppercase text-center">Score</th>
                    <th className="border-0 py-3 text-muted smaller text-uppercase">Result</th>
                    <th className="border-0 px-4 py-3 text-muted smaller text-uppercase text-end">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pastExams.map((exam) => (
                    <tr key={exam.id}>
                      <td className="px-4 fw-bold text-primary smaller">{exam.id}</td>
                      <td>
                        <div className="fw-bold text-dark mb-0">{exam.title}</div>
                        <div className="smaller text-muted">{exam.course}</div>
                      </td>
                      <td className="small text-muted">{exam.date}</td>
                      <td className="small text-muted">{exam.type}</td>
                      <td className="text-center">
                        <span className="fw-bold text-dark">{exam.obtainedMarks}</span>
                        <span className="text-muted smaller"> / {exam.maxMarks}</span>
                      </td>
                      <td>
                        <span className={`badge ${exam.result === 'Pass' ? 'bg-soft-success text-success' : 'bg-soft-red text-red'} rounded-pill px-2 smaller`}>
                          {exam.result}
                        </span>
                      </td>
                      <td className="px-4 text-end">
                        <button className="btn btn-icon btn-sm btn-light rounded-circle border" onClick={() => downloadToast('Marksheet')}>
                          <i className="ti ti-file-download text-muted"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        
        .exam-card-upcoming { border: 1px solid #f1f1f1 !important; transition: all 0.3s ease; }
        .exam-card-upcoming:hover { transform: translateY(-5px); box-shadow: 0 10px 25px rgba(0,0,0,0.05) !important; border-color: #ffb800 !important; }
        
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
