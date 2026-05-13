'use client'

import Link from 'next/link'

const courses = [
  {
    id: 'CRS-001',
    title: 'Camera Operation Basics',
    jobRole: 'Camera Operator',
    trainer: 'Arun Sharma',
    totalTopics: 12,
    completedTopics: 8,
    totalHours: 120,
    completedHours: 80,
    batch: 'Batch A',
    startDate: '10 Jan 2024',
    endDate: '30 Jun 2024',
    progress: 67,
    status: 'Ongoing',
    nextClass: 'Tomorrow, 09:10 AM',
    image: '/assets/img/bg/bg-01.jpg'
  },
  {
    id: 'CRS-002',
    title: 'Advanced Video Editing',
    jobRole: 'Video Editor',
    trainer: 'Meena Pillai',
    totalTopics: 15,
    completedTopics: 15,
    totalHours: 150,
    completedHours: 150,
    batch: 'Batch A',
    startDate: '10 Jan 2024',
    endDate: '15 May 2024',
    progress: 100,
    status: 'Completed',
    nextClass: null,
    image: '/assets/img/bg/bg-02.jpg'
  },
  {
    id: 'CRS-003',
    title: 'Sound Recording Techniques',
    jobRole: 'Sound Recordist',
    trainer: 'Suresh Babu',
    totalTopics: 10,
    completedTopics: 2,
    totalHours: 100,
    completedHours: 20,
    batch: 'Batch C',
    startDate: '01 Jun 2024',
    endDate: '30 Nov 2024',
    progress: 20,
    status: 'Upcoming',
    nextClass: '01 Jun 2024',
    image: '/assets/img/bg/bg-03.jpg'
  },
]

export default function TraineeCoursesPage() {
  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">My Courses</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Learning</li>
              <li className="breadcrumb-item active">My Courses</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row g-4">
        {courses.map((course) => (
          <div key={course.id} className="col-xl-4 col-md-6">
            <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden course-card">
              <div className="position-relative">
                <div className="bg-light" style={{ height: '160px', overflow: 'hidden' }}>
                  <img src={course.image} className="w-100 h-100 object-fit-cover opacity-75" alt={course.title} />
                  <div className="card-img-overlay d-flex align-items-start justify-content-end p-3">
                    <span className={`badge ${
                      course.status === 'Completed' ? 'bg-success' : 
                      course.status === 'Ongoing' ? 'bg-primary' : 'bg-warning text-dark'
                    } rounded-pill px-3 shadow-sm`}>
                      {course.status}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="card-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="smaller text-primary fw-bold">{course.id}</span>
                  <span className="badge bg-light text-muted border rounded-pill px-2 py-1 small">{course.batch}</span>
                </div>
                <h5 className="fw-bold text-dark mb-3 text-truncate-2" style={{ height: '3rem' }}>{course.title}</h5>
                
                <div className="d-flex flex-column gap-2 mb-4">
                  <div className="d-flex align-items-center gap-2 small text-muted">
                    <i className="ti ti-user-circle fs-5"></i>
                    <span>Trainer: <span className="text-dark fw-semibold">{course.trainer}</span></span>
                  </div>
                  <div className="d-flex align-items-center gap-2 small text-muted">
                    <i className="ti ti-briefcase fs-5"></i>
                    <span>Role: <span className="text-dark fw-semibold">{course.jobRole}</span></span>
                  </div>
                </div>

                <div className="progress-section mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="small fw-bold">Course Progress</span>
                    <span className="small fw-bold text-primary">{course.progress}%</span>
                  </div>
                  <div className="progress rounded-pill" style={{ height: '8px' }}>
                    <div 
                      className={`progress-bar rounded-pill ${
                        course.progress === 100 ? 'bg-success' : 
                        course.progress > 50 ? 'bg-primary' : 'bg-warning'
                      }`} 
                      role="progressbar" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center bg-light rounded-3 p-2 mb-4">
                  <div className="text-center flex-fill border-end">
                    <span className="smaller text-muted d-block">Topics</span>
                    <span className="small fw-bold text-dark">{course.completedTopics}/{course.totalTopics}</span>
                  </div>
                  <div className="text-center flex-fill">
                    <span className="smaller text-muted d-block">Hours</span>
                    <span className="small fw-bold text-dark">{course.completedHours}/{course.totalHours}</span>
                  </div>
                </div>

                <div className="next-class mb-4">
                  <div className="d-flex align-items-center gap-2 p-2 rounded-3 border-dashed bg-soft-primary border-primary">
                    <i className="ti ti-calendar-event fs-5"></i>
                    <div className="flex-fill">
                      <span className="smaller text-muted d-block">Next Class</span>
                      <span className="small fw-bold text-dark">{course.nextClass || 'No classes scheduled'}</span>
                    </div>
                  </div>
                </div>

                <Link href={`/trainee/courses/${course.id}`} className="btn btn-primary w-100 rounded-pill py-2 fw-bold">
                  View Course Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .course-card { transition: all 0.3s ease; border: 1px solid #f1f1f1 !important; }
        .course-card:hover { transform: translateY(-10px); box-shadow: 0 15px 30px rgba(0,0,0,0.08) !important; border-color: #3D5EE1 !important; }
        
        .smaller { font-size: 11px; }
        .text-truncate-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        
        .border-dashed { border: 1px dashed; }
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        
        .object-fit-cover { object-fit: cover; }
      `}</style>
    </>
  )
}
