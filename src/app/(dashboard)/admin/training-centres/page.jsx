'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

// --- MOCK DATA ---
const initialTrainingCentres = [
  {
    id: 'TC-001',
    name: 'MEPSC Center A',
    trainingPartner: { id: 'TP-001', name: 'Future Skills Academy' },
    address: 'B-45, Sector 62, Noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    spocName: 'Priya Verma',
    spocPhone: '+91 87654 32109',
    spocEmail: 'priya@futureskills.in',
    jobRoles: ['Camera Operator', 'Video Editor', 'Sound Recordist'],
    trainers: 28,
    trainees: 420,
    status: 'Active',
  },
  {
    id: 'TC-002',
    name: 'MEPSC Center B',
    trainingPartner: { id: 'TP-002', name: 'NextGen Learning Hub' },
    address: '78, Koramangala',
    city: 'Bengaluru',
    state: 'Karnataka',
    spocName: 'Amit Joshi',
    spocPhone: '+91 65432 10987',
    spocEmail: 'amit@nextgenlearning.in',
    jobRoles: ['Make Up Artist', 'Event Manager'],
    trainers: 17,
    trainees: 265,
    status: 'Active',
  },
  {
    id: 'TC-003',
    name: 'MEPSC Center C',
    trainingPartner: { id: 'TP-003', name: 'SkillBridge Institute' },
    address: '12, Salt Lake, Sector V',
    city: 'Kolkata',
    state: 'West Bengal',
    spocName: 'Rupa Das',
    spocPhone: '+91 43210 98765',
    spocEmail: 'rupa@skillbridge.org',
    jobRoles: ['Light Technician', 'Camera Operator'],
    trainers: 12,
    trainees: 188,
    status: 'Pending',
  },
  {
    id: 'TC-004',
    name: 'MEPSC Center D',
    trainingPartner: { id: 'TP-004', name: 'MediaPro Training Centre' },
    address: '45, Versova, Andheri West',
    city: 'Mumbai',
    state: 'Maharashtra',
    spocName: 'Kavita Mehta',
    spocPhone: '+91 21098 76543',
    spocEmail: 'kavita@mediapro.in',
    jobRoles: ['Video Editor', 'Sound Recordist'],
    trainers: 9,
    trainees: 142,
    status: 'Inactive',
  },
]

export default function TrainingCentresPage() {
  const [data, setData] = useState(initialTrainingCentres)
  const [selectedTC, setSelectedTC] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortOrder, setSortOrder] = useState('asc')
  const [selectedRows, setSelectedRows] = useState([])
  const [toast, setToast] = useState(null)

  // --- HANDLERS ---
  const handleActivate = () => {
    if (!selectedTC) return
    const newData = data.map(tc => 
      tc.id === selectedTC.id ? { ...tc, status: 'Active' } : tc
    )
    setData(newData)
    setToast({ type: 'success', message: `✅ ${selectedTC.id} has been activated successfully!` })
    setSelectedTC(null)
    setTimeout(() => setToast(null), 3000)
  }

  const handleDeactivate = () => {
    if (!selectedTC) return
    const newData = data.map(tc => 
      tc.id === selectedTC.id ? { ...tc, status: 'Inactive' } : tc
    )
    setData(newData)
    setToast({ type: 'warning', message: `⚠️ ${selectedTC.id} has been deactivated.` })
    setSelectedTC(null)
    setTimeout(() => setToast(null), 3000)
  }

  const toggleSelectAll = () => {
    if (selectedRows.length === data.length) setSelectedRows([])
    else setSelectedRows(data.map(tc => tc.id))
  }

  const toggleRow = (id) => {
    if (selectedRows.includes(id)) setSelectedRows(selectedRows.filter(r => r !== id))
    else setSelectedRows([...selectedRows, id])
  }

  // --- FILTERING & SORTING ---
  const filtered = data.filter(tc =>
    tc.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tc.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tc.trainingPartner.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tc.city.toLowerCase().includes(searchText.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) =>
    sortOrder === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  )

  const paginated = sorted.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  )

  const totalPages = Math.ceil(sorted.length / rowsPerPage)

  return (
    <>
      {/* TOP HEADER ROW */}
      <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1">Training Centre List</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/admin/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Training Centre</li>
              <li className="breadcrumb-item active" aria-current="page">All Training Centres</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <button className="btn btn-outline-light bg-white btn-icon rounded-circle me-2"><i className="ti ti-refresh"></i></button>
          <button className="btn btn-outline-light bg-white btn-icon rounded-circle me-2"><i className="ti ti-printer"></i></button>
          <div className="dropdown me-2">
            <button className="btn btn-outline-light bg-white dropdown-toggle" data-bs-toggle="dropdown">
              <i className="ti ti-download me-2"></i>Export
            </button>
            <ul className="dropdown-menu dropdown-menu-end p-3">
              <li>
                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                  <i className="ti ti-file-type-xls me-2"></i>Export as Excel
                </a>
              </li>
              <li>
                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                  <i className="ti ti-file-type-pdf me-2"></i>Export as PDF
                </a>
              </li>
              <li>
                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                  <i className="ti ti-file-type-csv me-2"></i>Export as CSV
                </a>
              </li>
            </ul>
          </div>
          <button className="btn btn-primary d-flex align-items-center">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Training Centre
          </button>
        </div>
      </div>

      {/* CARD BELOW HEADER */}
      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0">
          <h5 className="mb-3">Training Centre List</h5>
          <div className="d-flex align-items-center flex-wrap mb-3">
            <div className="input-icon-start mb-2 me-2">
              <span className="input-icon-addon"><i className="ti ti-calendar"></i></span>
              <input type="text" className="form-control" readOnly value="04/29/2026 - 05/05/2026" style={{ width: '220px' }} />
            </div>
            <button className="btn btn-outline-light bg-white mb-2 me-2"><i className="ti ti-filter me-2"></i>Filter</button>
            <div className="d-flex align-items-center bg-white border rounded-2 p-1 mb-2 me-2">
              <button className="btn btn-icon btn-sm active me-1"><i className="ti ti-list-tree"></i></button>
              <button className="btn btn-icon btn-sm bg-light"><i className="ti ti-grid-dots"></i></button>
            </div>
            <select className="form-select mb-2" style={{ width: '150px' }} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Sort by A-Z</option>
              <option value="desc">Sort by Z-A</option>
            </select>
          </div>
        </div>

        <div className="card-body p-0">
          <div className="d-flex align-items-center justify-content-between p-3 flex-wrap">
            <div className="d-flex align-items-center mb-2">
              <span className="me-2 text-muted">Row Per Page</span>
              <select className="form-select form-select-sm w-auto me-2" value={rowsPerPage} onChange={(e) => setRowsPerPage(Number(e.target.value))}>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <span className="text-muted">Entries</span>
            </div>
            <div className="mb-2">
              <input 
                type="text" 
                className="form-control form-control-sm" 
                placeholder="Search" 
                style={{ width: '200px' }}
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="thead-light">
                <tr>
                  <th style={{ width: '40px' }}>
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" checked={selectedRows.length === data.length} onChange={toggleSelectAll} />
                    </div>
                  </th>
                  <th className="sort-icon">TC ID <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Training Centre Name <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Training Partner <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Location <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">SPOC Name <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">SPOC Contact <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Job Roles <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Trainers <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Trainees <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th className="sort-icon">Status <i className="ti ti-arrows-sort ms-1"></i></th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tc) => (
                  <tr key={tc.id}>
                    <td>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" checked={selectedRows.includes(tc.id)} onChange={() => toggleRow(tc.id)} />
                      </div>
                    </td>
                    <td><Link href="#!" className="text-primary fw-medium">{tc.id}</Link></td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-md bg-light rounded-circle me-2 flex-shrink-0 text-primary fw-bold d-flex align-items-center justify-content-center">
                          {tc.name.charAt(0)}
                        </div>
                        <span className="text-dark fw-medium">{tc.name}</span>
                      </div>
                    </td>
                    <td>
                      <Link href="#!" className="text-primary fw-medium">
                        {tc.trainingPartner.id} - {tc.trainingPartner.name}
                      </Link>
                    </td>
                    <td>{tc.city}, {tc.state}</td>
                    <td>{tc.spocName}</td>
                    <td>
                      <div className="d-flex align-items-center">
                        <i className="ti ti-phone text-muted me-1"></i>
                        <span>{tc.spocPhone}</span>
                      </div>
                    </td>
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {tc.jobRoles.slice(0, 2).map(role => (
                          <span key={role} className="badge bg-light text-dark border">{role}</span>
                        ))}
                        {tc.jobRoles.length > 2 && (
                          <span className="badge bg-light text-dark border">+{tc.jobRoles.length - 2} more</span>
                        )}
                      </div>
                    </td>
                    <td>{tc.trainers}</td>
                    <td>{tc.trainees}</td>
                    <td>
                      <span className={`badge badge-pill d-inline-flex align-items-center ${
                        tc.status === 'Active' ? 'badge-soft-success' : 
                        tc.status === 'Pending' ? 'badge-soft-warning' : 
                        'badge-soft-danger'
                      }`}>
                        <i className="ti ti-circle-filled fs-5 me-1"></i>
                        {tc.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <button className="btn btn-light btn-sm fw-semibold" onClick={() => setSelectedTC(tc)}>View Details</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex align-items-center justify-content-between p-3 flex-wrap">
            <span className="text-muted mb-2">Showing {paginated.length} of {sorted.length} entries</span>
            <nav className="mb-2">
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>« Prev</button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                  <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(i + 1)}>{i + 1}</button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>Next »</button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* VIEW DETAILS MODAL */}
      <AnimatePresence>
        {selectedTC && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="modal-backdrop fade show" 
              onClick={() => setSelectedTC(null)}
              style={{ zIndex: 1050 }}
            ></motion.div>
            <motion.div 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              className="modal fade show d-block" 
              style={{ zIndex: 1060 }}
            >
              <div className="modal-dialog modal-dialog-centered modal-lg" style={{ maxWidth: '720px' }}>
                <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
                  <div className="modal-header bg-light border-0 p-4">
                    <div className="d-flex align-items-center">
                      <div className="avatar avatar-xl bg-primary text-white rounded-circle me-3 fs-3 fw-bold d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
                        {selectedTC.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="modal-title mb-1 fw-bold text-dark">{selectedTC.name}</h4>
                        <div className="d-flex align-items-center gap-2">
                          <span className="badge badge-soft-primary px-3 py-1 rounded-pill">ID: {selectedTC.id}</span>
                          <span className={`badge badge-pill d-inline-flex align-items-center ${
                            selectedTC.status === 'Active' ? 'badge-soft-success' : 
                            selectedTC.status === 'Pending' ? 'badge-soft-warning' : 
                            'badge-soft-danger'
                          }`}>
                            <i className="ti ti-circle-filled fs-5 me-1"></i>
                            {selectedTC.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button type="button" className="btn-close shadow-none" onClick={() => setSelectedTC(null)}></button>
                  </div>
                  <div className="modal-body p-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                    
                    {/* Section 1: Centre Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-building-community me-2"></i> Centre Information
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>TC ID</td><td>{selectedTC.id}</td></tr>
                            <tr><td className="bg-light fw-medium">Centre Name</td><td>{selectedTC.name}</td></tr>
                            <tr><td className="bg-light fw-medium">Full Address</td><td>{selectedTC.address}</td></tr>
                            <tr><td className="bg-light fw-medium">City & State</td><td>{selectedTC.city}, {selectedTC.state}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <hr className="my-4 opacity-10" />

                    {/* Section 2: Training Partner Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-users-group me-2"></i> Training Partner Details
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr>
                              <td className="bg-light fw-medium" style={{ width: '40%' }}>TP ID</td>
                              <td><Link href="#!" className="text-primary fw-medium">{selectedTC.trainingPartner.id}</Link></td>
                            </tr>
                            <tr><td className="bg-light fw-medium">TP Name</td><td>{selectedTC.trainingPartner.name}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <hr className="my-4 opacity-10" />

                    {/* Section 3: SPOC Details */}
                    <div className="mb-0">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-user-star me-2"></i> SPOC & Stats
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>SPOC Name</td><td>{selectedTC.spocName}</td></tr>
                            <tr><td className="bg-light fw-medium">SPOC Phone</td><td>{selectedTC.spocPhone}</td></tr>
                            <tr><td className="bg-light fw-medium">SPOC Email</td><td>{selectedTC.spocEmail}</td></tr>
                            <tr>
                              <td className="bg-light fw-medium">Job Roles</td>
                              <td>
                                <div className="d-flex flex-wrap gap-1">
                                  {selectedTC.jobRoles.map(role => <span key={role} className="badge bg-light text-dark border">{role}</span>)}
                                </div>
                              </td>
                            </tr>
                            <tr><td className="bg-light fw-medium">Total Trainers</td><td>{selectedTC.trainers}</td></tr>
                            <tr><td className="bg-light fw-medium">Total Trainees</td><td>{selectedTC.trainees}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-0 p-4 bg-light d-flex gap-3">
                    {selectedTC.status === 'Active' ? (
                      <button className="btn btn-outline-danger px-4 rounded-pill flex-fill py-2" onClick={handleDeactivate}>
                        <i className="ti ti-x me-2"></i> Deactivate Training Centre
                      </button>
                    ) : (
                      <button className="btn btn-success px-4 rounded-pill flex-fill py-2 shadow-sm" onClick={handleActivate}>
                        <i className="ti ti-check me-2"></i> Activate Training Centre
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className={`position-fixed bottom-0 end-0 m-4 z-3 shadow-lg alert ${toast.type === 'success' ? 'alert-success' : 'alert-warning'} border-0 rounded-3 d-flex align-items-center`}
            style={{ minWidth: '300px' }}
          >
            <span className="fs-4">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .detail-table td {
          padding: 12px 15px;
          border-color: #f1f1f1;
        }
        .detail-table .bg-light {
          background-color: #f8f9fa !important;
          color: #555;
          width: 35%;
        }
        .modal-body::-webkit-scrollbar {
          width: 6px;
        }
        .modal-body::-webkit-scrollbar-thumb {
          background: #e0e0e0;
          border-radius: 10px;
        }
        .badge-soft-success { background: #e6f7e9; color: #1abe17; }
        .badge-soft-warning { background: #fff8e6; color: #ffb800; }
        .badge-soft-danger { background: #feecef; color: #e82646; }
        .sort-icon { cursor: pointer; }
      `}</style>
    </>
  )
}
