'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const initialTrainees = [
  {
    id: 'TN-001', name: 'Rohit Kumar',
    jobRole: 'Camera Operator',
    batch: 'Batch 2024-A',
    enrollDate: '10 Jan 2024',
    phone: '+91 91111 11111',
    email: 'rohit@gmail.com',
    attendance: '92%',
    dob: '12 Apr 2002',
    gender: 'Male',
    qualification: '12th Pass',
    address: 'Noida, UP',
    aadhar: '5678 9012 3456',
    status: 'Active',
  },
  {
    id: 'TN-002', name: 'Anjali Singh',
    jobRole: 'Video Editor',
    batch: 'Batch 2024-A',
    enrollDate: '10 Jan 2024',
    phone: '+91 92222 22222',
    email: 'anjali@gmail.com',
    attendance: '88%',
    dob: '25 Jun 2001',
    gender: 'Female',
    qualification: 'Graduate',
    address: 'Delhi',
    aadhar: '6789 0123 4567',
    status: 'Active',
  },
  {
    id: 'TN-003', name: 'Prakash Yadav',
    jobRole: 'Sound Recordist',
    batch: 'Batch 2024-B',
    enrollDate: '15 Mar 2024',
    phone: '+91 93333 33333',
    email: 'prakash@gmail.com',
    attendance: '75%',
    dob: '08 Sep 2000',
    gender: 'Male',
    qualification: '12th Pass',
    address: 'Lucknow, UP',
    aadhar: '7890 1234 5678',
    status: 'Active',
  },
  {
    id: 'TN-004', name: 'Pooja Sharma',
    jobRole: 'Make Up Artist',
    batch: 'Batch 2024-B',
    enrollDate: '15 Mar 2024',
    phone: '+91 94444 44444',
    email: 'pooja@gmail.com',
    attendance: '95%',
    dob: '17 Feb 2003',
    gender: 'Female',
    qualification: '10th Pass',
    address: 'Agra, UP',
    aadhar: '8901 2345 6789',
    status: 'Active',
  },
  {
    id: 'TN-005', name: 'Vikram Mehta',
    jobRole: 'Camera Operator',
    batch: 'Batch 2023-A',
    enrollDate: '05 Jul 2023',
    phone: '+91 95555 55555',
    email: 'vikram@gmail.com',
    attendance: '60%',
    dob: '30 Dec 1999',
    gender: 'Male',
    qualification: 'Graduate',
    address: 'Meerut, UP',
    aadhar: '9012 3456 7890',
    status: 'Dropout',
  },
]

export default function TraineeListPage() {
  const [data] = useState(initialTrainees)
  const [selectedTrainee, setSelectedTrainee] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const rowsPerPage = 10
  const [currentPage, setCurrentPage] = useState(1)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = data.filter(tn =>
    tn.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tn.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tn.jobRole.toLowerCase().includes(searchText.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) => 
    sortOrder === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  )

  const paginated = sorted.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)
  const totalPages = Math.ceil(sorted.length / rowsPerPage)

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1">Trainee List</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tc/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Trainees</li>
              <li className="breadcrumb-item active">Trainee List</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <Link href="/tc/trainees/add" className="btn btn-primary d-flex align-items-center">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Trainee
          </Link>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0 bg-white">
          <h5 className="mb-3 fw-bold text-dark">Trainees</h5>
          <div className="d-flex align-items-center flex-wrap mb-3 gap-2">
            <select className="form-select form-select-sm" style={{ width: '150px' }} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Sort A-Z</option>
              <option value="desc">Sort Z-A</option>
            </select>
            <input 
              type="text" 
              className="form-control form-control-sm" 
              placeholder="Search Trainees..." 
              style={{ width: '250px' }}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>

        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-light text-muted small uppercase fw-bold">
                <tr>
                  <th style={{ width: '50px' }} className="ps-4">□</th>
                  <th>Trainee ID</th>
                  <th>Name</th>
                  <th>Job Role</th>
                  <th>Batch</th>
                  <th>Enrollment Date</th>
                  <th>Phone</th>
                  <th>Attendance %</th>
                  <th>Status</th>
                  <th className="pe-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tn) => (
                  <tr key={tn.id}>
                    <td className="ps-4"><div className="form-check"><input className="form-check-input" type="checkbox" /></div></td>
                    <td><span className="text-primary fw-medium">{tn.id}</span></td>
                    <td><span className="text-dark fw-semibold">{tn.name}</span></td>
                    <td><span className="badge bg-light text-primary border">{tn.jobRole}</span></td>
                    <td>{tn.batch}</td>
                    <td>{tn.enrollDate}</td>
                    <td>{tn.phone}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress flex-fill" style={{ height: '6px' }}>
                          <div className={`progress-bar ${parseInt(tn.attendance) < 75 ? 'bg-danger' : 'bg-success'}`} style={{ width: tn.attendance }}></div>
                        </div>
                        <span className="small fw-bold">{tn.attendance}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-pill d-inline-flex align-items-center ${
                        tn.status === 'Active' ? 'badge-soft-success' : 
                        tn.status === 'Dropout' ? 'badge-soft-danger' : 
                        'badge-soft-primary'
                      }`}>
                        <i className="ti ti-circle-filled fs-5 me-1"></i>
                        {tn.status}
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex align-items-center justify-content-end gap-2">
                        <button className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle" onClick={() => setSelectedTrainee(tn)}>
                          <i className="ti ti-eye text-primary"></i>
                        </button>
                        <Link href={`/tc/trainees/edit/${tn.id}`} className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle">
                          <i className="ti ti-edit text-primary"></i>
                        </Link>
                        <button className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle" onClick={() => showToast(`Confirm delete for ${tn.id}?`, 'warning')}>
                          <i className="ti ti-trash text-danger"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* VIEW MODAL */}
      <AnimatePresence>
        {selectedTrainee && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-backdrop fade show" onClick={() => setSelectedTrainee(null)} style={{ zIndex: 1050 }}></motion.div>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="modal fade show d-block" style={{ zIndex: 1060 }}>
              <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="modal-header bg-light border-0 p-4">
                    <div className="d-flex align-items-center">
                      <div className="avatar avatar-xl bg-primary text-white rounded-circle me-3 d-flex align-items-center justify-content-center fs-3 fw-bold" style={{ width: '60px', height: '60px' }}>
                        {selectedTrainee.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="modal-title mb-1 fw-bold text-dark">{selectedTrainee.name}</h4>
                        <span className="badge bg-soft-primary rounded-pill px-3">ID: {selectedTrainee.id}</span>
                      </div>
                    </div>
                    <button type="button" className="btn-close shadow-none" onClick={() => setSelectedTrainee(null)}></button>
                  </div>
                  <div className="modal-body p-4">
                    
                    {/* Section 1: Personal Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-user me-2"></i>Personal Information</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-4"><p className="mb-0 text-muted small">Full Name</p><p className="fw-semibold mb-0">{selectedTrainee.name}</p></div>
                        <div className="col-md-4"><p className="mb-0 text-muted small">Date of Birth</p><p className="fw-semibold mb-0">{selectedTrainee.dob}</p></div>
                        <div className="col-md-4"><p className="mb-0 text-muted small">Gender</p><p className="fw-semibold mb-0">{selectedTrainee.gender}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Aadhar Number</p><p className="fw-semibold mb-0">{selectedTrainee.aadhar}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Qualification</p><p className="fw-semibold mb-0">{selectedTrainee.qualification}</p></div>
                        <div className="col-md-12"><p className="mb-0 text-muted small">Address</p><p className="fw-semibold mb-0">{selectedTrainee.address}</p></div>
                      </div>
                    </div>

                    {/* Section 2: Course Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-book me-2"></i>Course & Batch Info</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-6"><p className="mb-0 text-muted small">Job Role</p><p className="fw-semibold mb-0">{selectedTrainee.jobRole}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Batch</p><p className="fw-semibold mb-0">{selectedTrainee.batch}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Enrollment Date</p><p className="fw-semibold mb-0">{selectedTrainee.enrollDate}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Attendance %</p><p className="fw-semibold mb-0 text-primary">{selectedTrainee.attendance}</p></div>
                      </div>
                    </div>

                    {/* Section 3: Contact */}
                    <div>
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-phone me-2"></i>Contact Details</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-6"><p className="mb-0 text-muted small">Phone Number</p><p className="fw-semibold mb-0">{selectedTrainee.phone}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Email Address</p><p className="fw-semibold mb-0 text-lowercase">{selectedTrainee.email}</p></div>
                      </div>
                    </div>

                  </div>
                  <div className="modal-footer bg-light border-0 p-3">
                    <button className="btn btn-primary px-5 rounded-pill" onClick={() => setSelectedTrainee(null)}>Close</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className={`position-fixed bottom-0 end-0 m-4 z-3 shadow-lg alert ${toast.type === 'success' ? 'alert-success' : 'alert-warning'} border-0 rounded-3 d-flex align-items-center`}
            style={{ minWidth: '300px' }}
          >
            <span className="fs-5">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .badge-soft-success { background: #e6f7e9; color: #1abe17; }
        .badge-soft-danger { background: #feecef; color: #e82646; }
        .badge-soft-primary { background: #eef1fd; color: #3D5EE1; }
      `}</style>
    </>
  )
}
