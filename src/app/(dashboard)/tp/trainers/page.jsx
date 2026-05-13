'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const initialTrainers = [
  {
    id: 'TR-001',
    name: 'Arun Sharma',
    avatar: null,
    centre: 'MEPSC Center A',
    jobRole: 'Camera Operator',
    qualification: 'B.Sc. Media',
    phone: '+91 98765 11111',
    email: 'arun@futureskills.in',
    experience: '5 years',
    status: 'Active',
  },
  {
    id: 'TR-002',
    name: 'Meena Pillai',
    avatar: null,
    centre: 'MEPSC Center A',
    jobRole: 'Video Editor',
    qualification: 'Diploma in VFX',
    phone: '+91 98765 22222',
    email: 'meena@futureskills.in',
    experience: '3 years',
    status: 'Active',
  },
  {
    id: 'TR-003',
    name: 'Suresh Babu',
    avatar: null,
    centre: 'MEPSC Center B',
    jobRole: 'Sound Recordist',
    qualification: 'B.A. Music Technology',
    phone: '+91 98765 33333',
    email: 'suresh@nextgen.in',
    experience: '7 years',
    status: 'Active',
  },
  {
    id: 'TR-004',
    name: 'Rekha Nair',
    avatar: null,
    centre: 'MEPSC Center B',
    jobRole: 'Make Up Artist',
    qualification: 'Certificate in Cosmetology',
    phone: '+91 98765 44444',
    email: 'rekha@nextgen.in',
    experience: '4 years',
    status: 'Inactive',
  },
]

export default function TrainerListPage() {
  const [data] = useState(initialTrainers)
  const [selectedTrainer, setSelectedTrainer] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 10
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = data.filter(tr =>
    tr.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tr.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tr.centre.toLowerCase().includes(searchText.toLowerCase())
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
              <li className="breadcrumb-item"><Link href="/tp/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Trainers</li>
              <li className="breadcrumb-item active">Trainer List</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <Link href="/tp/trainers/add" className="btn btn-primary d-flex align-items-center">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Trainer
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0">
          <h5 className="mb-3">Trainers List</h5>
          <div className="d-flex align-items-center flex-wrap mb-3">
            <select className="form-select form-select-sm me-2" style={{ width: '150px' }} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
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
              <thead className="thead-light">
                <tr>
                  <th style={{ width: '50px' }}>
                    <div className="form-check"><input className="form-check-input" type="checkbox" /></div>
                  </th>
                  <th>Trainer ID</th>
                  <th>Name</th>
                  <th>Photo</th>
                  <th>Centre</th>
                  <th>Job Role</th>
                  <th>Qualification</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tr) => (
                  <tr key={tr.id}>
                    <td><div className="form-check"><input className="form-check-input" type="checkbox" /></div></td>
                    <td><span className="text-primary fw-medium">{tr.id}</span></td>
                    <td><span className="text-dark fw-medium">{tr.name}</span></td>
                    <td>
                      <div className="avatar avatar-md bg-light rounded-circle text-primary fw-bold d-flex align-items-center justify-content-center">
                        {tr.name.charAt(0)}
                      </div>
                    </td>
                    <td>{tr.centre}</td>
                    <td><span className="badge bg-light text-dark border">{tr.jobRole}</span></td>
                    <td>{tr.qualification}</td>
                    <td>{tr.phone}</td>
                    <td>{tr.email}</td>
                    <td>
                      <span className={`badge badge-pill d-inline-flex align-items-center ${
                        tr.status === 'Active' ? 'badge-soft-success' : 'badge-soft-danger'
                      }`}>
                        <i className="ti ti-circle-filled fs-5 me-1"></i>
                        {tr.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <button className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2" onClick={() => setSelectedTrainer(tr)}>
                          <i className="ti ti-eye text-primary"></i>
                        </button>
                        <Link href={`/tp/trainers/edit/${tr.id}`} className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2">
                          <i className="ti ti-edit text-primary"></i>
                        </Link>
                        <button 
                          className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle"
                          onClick={() => showToast(`Confirm delete for ${tr.id}? (Static)`, 'warning')}
                        >
                          <i className="ti ti-trash text-danger"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="d-flex align-items-center justify-content-between p-3 flex-wrap">
              <span className="text-muted">Showing {paginated.length} of {sorted.length} entries</span>
              <nav>
                <ul className="pagination pagination-sm mb-0">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>

      {/* VIEW MODAL */}
      <AnimatePresence>
        {selectedTrainer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="modal-backdrop fade show" onClick={() => setSelectedTrainer(null)} style={{ zIndex: 1050 }}></motion.div>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="modal fade show d-block" style={{ zIndex: 1060 }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content border-0 shadow rounded-4 overflow-hidden">
                  <div className="modal-header bg-light border-0 p-4">
                    <div className="d-flex align-items-center">
                      <div className="avatar avatar-xl bg-primary text-white rounded-circle me-3 d-flex align-items-center justify-content-center fs-3 fw-bold" style={{ width: '60px', height: '60px' }}>
                        {selectedTrainer.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="modal-title mb-1 fw-bold">{selectedTrainer.name}</h4>
                        <span className="badge bg-soft-primary rounded-pill px-3">ID: {selectedTrainer.id}</span>
                      </div>
                    </div>
                    <button type="button" className="btn-close shadow-none" onClick={() => setSelectedTrainer(null)}></button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-6"><p className="mb-0 text-muted small">Centre</p><p className="fw-semibold">{selectedTrainer.centre}</p></div>
                      <div className="col-6"><p className="mb-0 text-muted small">Job Role</p><p className="fw-semibold">{selectedTrainer.jobRole}</p></div>
                      <div className="col-6"><p className="mb-0 text-muted small">Qualification</p><p className="fw-semibold">{selectedTrainer.qualification}</p></div>
                      <div className="col-6"><p className="mb-0 text-muted small">Experience</p><p className="fw-semibold">{selectedTrainer.experience}</p></div>
                      <div className="col-6"><p className="mb-0 text-muted small">Phone</p><p className="fw-semibold">{selectedTrainer.phone}</p></div>
                      <div className="col-6"><p className="mb-0 text-muted small">Email</p><p className="fw-semibold">{selectedTrainer.email}</p></div>
                    </div>
                  </div>
                  <div className="modal-footer bg-light border-0 p-3">
                    <button className="btn btn-primary w-100 rounded-pill py-2" onClick={() => setSelectedTrainer(null)}>Close</button>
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
        .badge-soft-primary { background: #e8ebf9; color: #3d5ee1; }
        .thead-light th { background: #f8f9fa; color: #555; font-weight: 600; font-size: 13px; padding: 12px 15px; }
      `}</style>
    </>
  )
}
