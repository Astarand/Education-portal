'use client'

import Link from 'next/link'

const batchmates = [
  { rank: 1, name: 'Rohit Kumar', rollNo: '36541', attendance: '92%', progress: 98, status: 'Active', image: '/assets/img/students/student-01.jpg' },
  { rank: 2, name: 'Anjali Singh', rollNo: '36542', attendance: '88%', progress: 85, status: 'Active', image: '/assets/img/students/student-02.jpg' },
  { rank: 3, name: 'Ramesh Gupta', rollNo: '36545', attendance: '89%', progress: 80, status: 'Active', isMe: true, image: '/assets/img/students/student-13.jpg' },
  { rank: 4, name: 'Prakash Yadav', rollNo: '36543', attendance: '75%', progress: 72, status: 'Active', image: '/assets/img/students/student-03.jpg' },
  { rank: 5, name: 'Pooja Sharma', rollNo: '36544', attendance: '70%', progress: 65, status: 'Active', image: '/assets/img/students/student-04.jpg' },
]

export default function TraineeBatchPage() {
  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">My Batch</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Learning</li>
              <li className="breadcrumb-item active">My Batch</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* TOP BATCH INFO CARD */}
      <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
        <div className="card-body p-0">
          <div className="row g-0">
            <div className="col-lg-8 p-4">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="avatar avatar-xxl bg-soft-primary text-primary rounded-4">
                  <i className="ti ti-layout-grid fs-1"></i>
                </div>
                <div>
                  <h3 className="fw-bold text-dark mb-0">Batch A</h3>
                  <span className="badge bg-soft-success text-success rounded-pill px-3">Active Batch</span>
                </div>
              </div>

              <div className="row g-4 mb-4">
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Course</span>
                  <span className="small fw-bold text-dark">Camera Operation Basics</span>
                </div>
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Trainer</span>
                  <span className="small fw-bold text-dark">Arun Sharma</span>
                </div>
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Total Trainees</span>
                  <span className="small fw-bold text-dark">28 Members</span>
                </div>
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Duration</span>
                  <span className="small fw-bold text-dark">10 Jan - 30 Jun 2024</span>
                </div>
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Schedule</span>
                  <span className="small fw-bold text-dark">Mon-Fri, 09:10 - 10:50 AM</span>
                </div>
                <div className="col-sm-6 col-md-4">
                  <span className="smaller text-muted d-block mb-1">Location</span>
                  <span className="small fw-bold text-dark">Room 101, Ground Floor</span>
                </div>
              </div>

              <div className="progress-section">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="small fw-bold">Batch Completion Progress</span>
                  <span className="small fw-bold text-primary">67%</span>
                </div>
                <div className="progress rounded-pill" style={{ height: '10px' }}>
                  <div className="progress-bar bg-primary rounded-pill" style={{ width: '67%' }}></div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 bg-light p-4 d-flex flex-column justify-content-center text-center">
              <div className="mb-3">
                <h6 className="fw-bold text-muted text-uppercase smaller mb-3">Your Standing</h6>
                <div className="avatar avatar-xxxl bg-white shadow-sm rounded-circle mx-auto mb-3">
                  <img src="/assets/img/students/student-13.jpg" className="rounded-circle" alt="Me" />
                </div>
                <h5 className="fw-bold text-dark mb-1">Rank #3</h5>
                <p className="smaller text-muted">Keep it up! You are in the top 10%</p>
              </div>
              <button className="btn btn-white btn-sm rounded-pill border shadow-sm px-4">View Performance</button>
            </div>
          </div>
        </div>
      </div>

      {/* BATCH MATES TABLE */}
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-header bg-white border-0 pt-4 px-4 pb-0 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold text-dark mb-0">Batch Mates <span className="text-muted small fw-normal ms-2">(28 members)</span></h5>
          <div className="search-box">
            <input type="text" className="form-control form-control-sm rounded-pill px-3 border-light bg-light" placeholder="Search batchmate..." />
          </div>
        </div>
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light border-0">
                <tr>
                  <th className="border-0 rounded-start text-muted smaller text-uppercase px-3">#</th>
                  <th className="border-0 text-muted smaller text-uppercase">Photo</th>
                  <th className="border-0 text-muted smaller text-uppercase">Name</th>
                  <th className="border-0 text-muted smaller text-uppercase">Roll No</th>
                  <th className="border-0 text-muted smaller text-uppercase">Attendance %</th>
                  <th className="border-0 text-muted smaller text-uppercase">Progress</th>
                  <th className="border-0 rounded-end text-muted smaller text-uppercase px-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {batchmates.map((mate) => (
                  <tr key={mate.rollNo} className={mate.isMe ? 'table-highlight' : ''}>
                    <td className="px-3">
                      {mate.rank === 1 ? <span className="badge bg-soft-warning text-warning rounded-pill p-2"><i className="ti ti-award fs-5"></i></span> : mate.rank}
                    </td>
                    <td>
                      <div className="avatar avatar-md rounded-circle bg-light overflow-hidden">
                        <img src={mate.image} className="img-fluid" alt={mate.name} />
                      </div>
                    </td>
                    <td>
                      <span className={`fw-bold ${mate.isMe ? 'text-primary' : 'text-dark'}`}>{mate.name} {mate.isMe && <span className="badge bg-primary rounded-pill px-2 smaller ms-1">Me</span>}</span>
                    </td>
                    <td><span className="text-muted small">{mate.rollNo}</span></td>
                    <td><span className="fw-semibold">{mate.attendance}</span></td>
                    <td style={{ minWidth: '120px' }}>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress rounded-pill flex-fill" style={{ height: '5px' }}>
                          <div className="progress-bar bg-success" style={{ width: `${mate.progress}%` }}></div>
                        </div>
                        <span className="smaller fw-bold">{mate.progress}%</span>
                      </div>
                    </td>
                    <td className="px-3">
                      <span className="badge bg-soft-success text-success rounded-pill px-2 smaller">● {mate.status}</span>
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
        
        .smaller { font-size: 11px; }
        
        .table-highlight { background-color: rgba(61, 94, 225, 0.05) !important; }
        
        .table thead th { font-weight: 700; padding-top: 12px; padding-bottom: 12px; }
        .table tbody td { padding-top: 15px; padding-bottom: 15px; border-bottom: 1px solid #f8f9fa; }
        
        .btn-white { background: #fff; color: #333; }
        .btn-white:hover { background: #f8f9fa; }
      `}</style>
    </>
  )
}
