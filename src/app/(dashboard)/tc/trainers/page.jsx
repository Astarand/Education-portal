'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const initialTrainers = [
  {
    id: 'TR-001', name: 'Arun Sharma',
    jobRole: 'Camera Operator',
    qualification: 'B.Sc. Media',
    experience: '5 Years',
    phone: '+91 98765 11111',
    email: 'arun@futureskills.in',
    certified: 'Yes',
    certNo: 'MEPSC-2024-001',
    status: 'Active',
    dob: '15 Mar 1992',
    gender: 'Male',
    address: 'Noida, UP',
    aadhar: '1234 5678 9012',
  },
  {
    id: 'TR-002', name: 'Meena Pillai',
    jobRole: 'Video Editor',
    qualification: 'Diploma in VFX',
    experience: '3 Years',
    phone: '+91 98765 22222',
    email: 'meena@futureskills.in',
    certified: 'Yes',
    certNo: 'MEPSC-2024-002',
    status: 'Active',
    dob: '22 Jul 1995',
    gender: 'Female',
    address: 'Delhi',
    aadhar: '2345 6789 0123',
  },
  {
    id: 'TR-003', name: 'Suresh Babu',
    jobRole: 'Sound Recordist',
    qualification: 'B.A. Music Technology',
    experience: '7 Years',
    phone: '+91 98765 33333',
    email: 'suresh@futureskills.in',
    certified: 'No',
    certNo: '',
    status: 'Active',
    dob: '10 Jan 1988',
    gender: 'Male',
    address: 'Noida, UP',
    aadhar: '3456 7890 1234',
  },
  {
    id: 'TR-004', name: 'Rekha Nair',
    jobRole: 'Make Up Artist',
    qualification: 'Certificate in Cosmetology',
    experience: '4 Years',
    phone: '+91 98765 44444',
    email: 'rekha@futureskills.in',
    certified: 'Yes',
    certNo: 'MEPSC-2024-004',
    status: 'Inactive',
    dob: '05 Nov 1993',
    gender: 'Female',
    address: 'Gurugram, HR',
    aadhar: '4567 8901 2345',
  },
]

export default function TrainerListPage() {
  const [data] = useState(initialTrainers)
  const [selectedTrainer, setSelectedTrainer] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const rowsPerPage = 10
  const [currentPage, setCurrentPage] = useState(1)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = data.filter(tr =>
    tr.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tr.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tr.jobRole.toLowerCase().includes(searchText.toLowerCase())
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
          <h4 className="fw-bold mb-1">Trainer List</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tc/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Trainers</li>
              <li className="breadcrumb-item active">Trainer List</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <Link href="/tc/trainers/add" className="btn btn-primary d-flex align-items-center">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Trainer
          </Link>
        </div>
      </div>

      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0 bg-white">
          <h5 className="mb-3 fw-bold text-dark">Trainers</h5>
          <div className="d-flex align-items-center flex-wrap mb-3 gap-2">
            <select className="form-select form-select-sm" style={{ width: '150px' }} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Sort A-Z</option>
              <option value="desc">Sort Z-A</option>
            </select>
            <input 
              type="text" 
              className="form-control form-control-sm" 
              placeholder="Search Trainers..." 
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
                  <th>Trainer ID</th>
                  <th>Name</th>
                  <th>Job Role</th>
                  <th>Qualification</th>
                  <th>Experience</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>MEPSC Certified</th>
                  <th>Status</th>
                  <th className="pe-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tr) => (
                  <tr key={tr.id}>
                    <td className="ps-4"><div className="form-check"><input className="form-check-input" type="checkbox" /></div></td>
                    <td><span className="text-primary fw-medium">{tr.id}</span></td>
                    <td><span className="text-dark fw-semibold">{tr.name}</span></td>
                    <td><span className="badge bg-light text-primary border">{tr.jobRole}</span></td>
                    <td>{tr.qualification}</td>
                    <td>{tr.experience}</td>
                    <td>{tr.phone}</td>
                    <td className="text-lowercase">{tr.email}</td>
                    <td>
                      <span className={`badge ${tr.certified === 'Yes' ? 'bg-soft-success text-success' : 'bg-soft-danger text-danger'} rounded-pill px-3`}>
                        {tr.certified}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-pill d-inline-flex align-items-center ${tr.status === 'Active' ? 'badge-soft-success' : 'badge-soft-danger'}`}>
                        <i className="ti ti-circle-filled fs-5 me-1"></i>
                        {tr.status}
                      </span>
                    </td>
                    <td className="pe-4 text-end">
                      <div className="d-flex align-items-center justify-content-end gap-2">
                        <button className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle" onClick={() => setSelectedTrainer(tr)}>
                          <i className="ti ti-eye text-primary"></i>
                        </button>
                        <Link href={`/tc/trainers/edit/${tr.id}`} className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle">
                          <i className="ti ti-edit text-primary"></i>
                        </Link>
                        <button className="btn btn-icon btn-sm btn-outline-light bg-white border rounded-circle" onClick={() => showToast(`Confirm delete for ${tr.id}?`, 'warning')}>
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
        {selectedTrainer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-backdrop fade show" onClick={() => setSelectedTrainer(null)} style={{ zIndex: 1050 }}></motion.div>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="modal fade show d-block" style={{ zIndex: 1060 }}>
              <div className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="modal-header bg-light border-0 p-4">
                    <div className="d-flex align-items-center">
                      <div className="avatar avatar-xl bg-primary text-white rounded-circle me-3 d-flex align-items-center justify-content-center fs-3 fw-bold" style={{ width: '60px', height: '60px' }}>
                        {selectedTrainer.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="modal-title mb-1 fw-bold text-dark">{selectedTrainer.name}</h4>
                        <span className="badge bg-soft-primary rounded-pill px-3">ID: {selectedTrainer.id}</span>
                      </div>
                    </div>
                    <button type="button" className="btn-close shadow-none" onClick={() => setSelectedTrainer(null)}></button>
                  </div>
                  <div className="modal-body p-4">
                    
                    {/* Section 1: Personal Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-user me-2"></i>Personal Information</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-4"><p className="mb-0 text-muted small">Full Name</p><p className="fw-semibold mb-0">{selectedTrainer.name}</p></div>
                        <div className="col-md-4"><p className="mb-0 text-muted small">Date of Birth</p><p className="fw-semibold mb-0">{selectedTrainer.dob}</p></div>
                        <div className="col-md-4"><p className="mb-0 text-muted small">Gender</p><p className="fw-semibold mb-0">{selectedTrainer.gender}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Aadhar Number</p><p className="fw-semibold mb-0">{selectedTrainer.aadhar}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Address</p><p className="fw-semibold mb-0">{selectedTrainer.address}</p></div>
                      </div>
                    </div>

                    {/* Section 2: Professional */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-briefcase me-2"></i>Professional Details</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-6"><p className="mb-0 text-muted small">Job Role</p><p className="fw-semibold mb-0">{selectedTrainer.jobRole}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Qualification</p><p className="fw-semibold mb-0">{selectedTrainer.qualification}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Experience</p><p className="fw-semibold mb-0">{selectedTrainer.experience}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Current Centre</p><p className="fw-semibold mb-0">MEPSC Center A</p></div>
                      </div>
                    </div>

                    {/* Section 3: Contact */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-phone me-2"></i>Contact Details</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-6"><p className="mb-0 text-muted small">Phone Number</p><p className="fw-semibold mb-0">{selectedTrainer.phone}</p></div>
                        <div className="col-md-6"><p className="mb-0 text-muted small">Email Address</p><p className="fw-semibold mb-0 text-lowercase">{selectedTrainer.email}</p></div>
                      </div>
                    </div>

                    {/* Section 4: Certification */}
                    <div>
                      <h6 className="fw-bold text-primary mb-3"><i className="ti ti-certificate me-2"></i>Certification</h6>
                      <div className="row g-3 bg-light p-3 rounded-3">
                        <div className="col-md-6"><p className="mb-0 text-muted small">MEPSC Certified</p><p className="fw-semibold mb-0">{selectedTrainer.certified}</p></div>
                        {selectedTrainer.certified === 'Yes' && (
                          <div className="col-md-6"><p className="mb-0 text-muted small">Certificate Number</p><p className="fw-semibold mb-0">{selectedTrainer.certNo}</p></div>
                        )}
                      </div>
                    </div>

                  </div>
                  <div className="modal-footer bg-light border-0 p-3">
                    <button className="btn btn-primary px-5 rounded-pill" onClick={() => setSelectedTrainer(null)}>Close</button>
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
        .bg-soft-success { background: #e6f7e9; color: #1abe17; }
        .bg-soft-danger { background: #feecef; color: #e82646; }
        .badge-soft-success { background: #e6f7e9; color: #1abe17; }
        .badge-soft-danger { background: #feecef; color: #e82646; }
        .badge-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
      `}</style>
    </>
  )
}
