'use client'

import Link from 'next/link'

const certificates = [
  {
    id: 'CERT-001',
    title: 'Certificate of Completion',
    course: 'Advanced Video Editing',
    issueDate: '20 May 2024',
    validTill: '20 May 2027',
    certNo: 'MEPSC/2024/VE/001',
    issuedBy: 'MEPSC — Media & Entertainment',
    grade: 'A+',
    status: 'Issued',
  },
  {
    id: 'CERT-002',
    title: 'Skill Completion Certificate',
    course: 'Camera Operation Basics',
    issueDate: '30 Jun 2024',
    validTill: '30 Jun 2027',
    certNo: 'MEPSC/2024/CO/045',
    issuedBy: 'MEPSC — Media & Entertainment',
    grade: 'B+',
    status: 'Issued',
  },
  {
    id: 'CERT-003',
    title: 'Certificate of Completion',
    course: 'Sound Recording Techniques',
    issueDate: null,
    validTill: null,
    certNo: null,
    issuedBy: 'MEPSC — Media & Entertainment',
    grade: null,
    status: 'Pending',
  },
]

export default function CertificatesPage() {
  const handleAction = (type) => {
    if (type === 'download') alert('Certificate downloaded!')
    if (type === 'share') alert('Link copied to clipboard!')
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">My Certificates</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainee/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Certification</li>
              <li className="breadcrumb-item active">My Certificates</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-success text-success rounded-4"><i className="ti ti-certificate fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">2</h4><span className="smaller text-muted">Issued</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-warning text-warning rounded-4"><i className="ti ti-hourglass-empty fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">1</h4><span className="smaller text-muted">Pending</span></div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-3 bg-white h-100">
            <div className="d-flex align-items-center gap-3">
              <div className="avatar avatar-lg bg-soft-red text-red rounded-4"><i className="ti ti-alert-triangle fs-3"></i></div>
              <div><h4 className="fw-bold mb-0 text-dark">0</h4><span className="smaller text-muted">Expired</span></div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {certificates.map((cert) => (
          <div key={cert.id} className="col-xl-6">
            <div className={`card border-0 shadow-sm rounded-4 overflow-hidden cert-card h-100 ${cert.status === 'Pending' ? 'pending-state' : 'issued-state'}`}>
              <div className="card-body p-4 position-relative">
                {cert.status === 'Issued' && (
                  <div className="position-absolute top-0 end-0 p-3">
                    <div className="badge-gold">
                      <i className="ti ti-rosette-filled fs-1 text-warning"></i>
                    </div>
                  </div>
                )}

                <div className="mb-4">
                  <div className="bg-light rounded-3 p-3 mb-3 d-inline-flex align-items-center gap-2">
                    <img src="/assets/img/logo.svg" alt="MEPSC" style={{ height: '30px' }} />
                    <div className="border-start ps-2 py-1">
                      <span className="smaller fw-bold text-muted d-block lh-1 text-uppercase">Certified by</span>
                      <span className="smaller fw-bold text-dark lh-1">Media & Entertainment</span>
                    </div>
                  </div>
                  <h4 className="fw-bold text-dark mb-1">{cert.title}</h4>
                  <span className="smaller text-primary fw-bold">{cert.id}</span>
                </div>

                <div className="border-top border-bottom py-3 my-3">
                  <div className="d-flex flex-column gap-2">
                    <div className="d-flex align-items-center gap-2 small">
                      <i className="ti ti-book text-muted fs-5"></i>
                      <span className="text-muted">Course:</span>
                      <span className="fw-bold text-dark">{cert.course}</span>
                    </div>
                    {cert.grade && (
                      <div className="d-flex align-items-center gap-2 small">
                        <i className="ti ti-star text-muted fs-5"></i>
                        <span className="text-muted">Grade:</span>
                        <span className="fw-bold text-dark">{cert.grade}</span>
                      </div>
                    )}
                  </div>
                </div>

                {cert.status === 'Issued' ? (
                  <>
                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <span className="smaller text-muted d-block mb-1">Issued On</span>
                        <span className="small fw-bold text-dark">{cert.issueDate}</span>
                      </div>
                      <div className="col-6">
                        <span className="smaller text-muted d-block mb-1">Valid Till</span>
                        <span className="small fw-bold text-dark">{cert.validTill}</span>
                      </div>
                      <div className="col-12">
                        <span className="smaller text-muted d-block mb-1">Certificate Number</span>
                        <span className="small fw-bold text-dark font-monospace">{cert.certNo}</span>
                      </div>
                    </div>
                    <div className="d-flex gap-2 mt-auto">
                      <button className="btn btn-primary flex-fill rounded-pill py-2 fw-bold" onClick={() => handleAction('download')}>
                        <i className="ti ti-download me-2"></i> Download PDF
                      </button>
                      <button className="btn btn-soft-primary rounded-pill px-3 py-2" onClick={() => handleAction('share')}>
                        <i className="ti ti-share"></i>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="py-4 text-center">
                    <div className="avatar avatar-xl bg-light text-muted rounded-circle mx-auto mb-3">
                      <i className="ti ti-lock fs-2"></i>
                    </div>
                    <h6 className="fw-bold text-muted mb-0">Certificate will be issued after course completion</h6>
                    <p className="smaller text-muted mt-2">Finish your final exam and practicals to unlock this certificate.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-warning { background: #fff8eb; color: #ffb800; }
        .bg-soft-red { background: #feecef; color: #e82646; }
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .btn-soft-primary { background: #eef1fd; color: #3D5EE1; border: 0; }
        .btn-soft-primary:hover { background: #3D5EE1; color: #fff; }
        
        .cert-card { transition: all 0.3s ease; }
        .issued-state { border: 1px solid #f1f1f1 !important; }
        .issued-state:hover { border-color: #ffb800 !important; box-shadow: 0 10px 30px rgba(255, 184, 0, 0.1) !important; transform: scale(1.02); }
        
        .pending-state { opacity: 0.7; background: #fafafa; border: 1px dashed #ddd !important; }
        
        .smaller { font-size: 11px; }
        .badge-gold { animation: float 3s ease-in-out infinite; }
        @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-5px); } 100% { transform: translateY(0px); } }
      `}</style>
    </>
  )
}
