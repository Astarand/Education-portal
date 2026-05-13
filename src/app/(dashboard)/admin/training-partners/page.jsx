'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

// --- MOCK DATA ---
const initialTrainingPartners = [
  {
    id: 'TP-001',
    name: 'Future Skills Academy',
    avatar: null,
    trainingCenter: 'MEPSC Center A',
    trainer: 28,
    trainee: 420,
    status: 'Active',
    organization: 'Future Skills Academy Pvt. Ltd.',
    ownerName: 'Rajesh Kumar Sharma',
    designation: 'Managing Director',
    email: 'rajesh@futureskills.in',
    phone: '+91 98765 43210',
    address: '12, Industrial Area, Phase 2, Noida, Uttar Pradesh - 201301',
    ownership: 'Private Ltd.',
    nature: 'Service',
    turnover: '45 Lakhs',
    netProfit: '8 Lakhs',
    gst: '09ABCDE1234F1Z5',
    jobRoles: ['Camera Operator', 'Video Editor', 'Sound Recordist'],
    appliedDate: '29 Apr 2026',
    spocName: 'Priya Verma',
    spocEmail: 'priya@futureskills.in',
    spocPhone: '+91 87654 32109',
    tcAddress: 'B-45, Sector 62, Noida - 201301',
    csrWork: 'Yes',
    benefitExpected: 'We expect to expand our MEPSC certified trainee base and leverage MEPSC brand for credibility.',
  },
  {
    id: 'TP-002',
    name: 'NextGen Learning Hub',
    avatar: null,
    trainingCenter: 'MEPSC Center B',
    trainer: 17,
    trainee: 265,
    status: 'Active',
    organization: 'NextGen Learning Hub LLP',
    ownerName: 'Sunita Agarwal',
    designation: 'Partner',
    email: 'sunita@nextgenlearning.in',
    phone: '+91 76543 21098',
    address: '34, MG Road, Bengaluru, Karnataka - 560001',
    ownership: 'Partnership',
    nature: 'Service',
    turnover: '32 Lakhs',
    netProfit: '5 Lakhs',
    gst: '29FGHIJ5678K2L6',
    jobRoles: ['Make Up Artist', 'Event Manager', 'Production Assistant'],
    appliedDate: '01 May 2026',
    spocName: 'Amit Joshi',
    spocEmail: 'amit@nextgenlearning.in',
    spocPhone: '+91 65432 10987',
    tcAddress: '78, Koramangala, Bengaluru - 560034',
    csrWork: 'No',
    benefitExpected: 'Access to MEPSC curriculum and certification for our trainees.',
  },
  {
    id: 'TP-003',
    name: 'SkillBridge Institute',
    avatar: null,
    trainingCenter: 'MEPSC Center C',
    trainer: 12,
    trainee: 188,
    status: 'Pending',
    organization: 'SkillBridge Institute Trust',
    ownerName: 'Mohammad Farouk',
    designation: 'Trustee',
    email: 'farouk@skillbridge.org',
    phone: '+91 54321 09876',
    address: '56, Park Street, Kolkata, West Bengal - 700016',
    ownership: 'Trust',
    nature: 'Others',
    turnover: '18 Lakhs',
    netProfit: '2 Lakhs',
    gst: '19MNOPQ9012R3S7',
    jobRoles: ['Light Technician', 'Camera Operator'],
    appliedDate: '03 May 2026',
    spocName: 'Rupa Das',
    spocEmail: 'rupa@skillbridge.org',
    spocPhone: '+91 43210 98765',
    tcAddress: '12, Salt Lake, Sector V, Kolkata - 700091',
    csrWork: 'Yes',
    benefitExpected: 'MEPSC affiliation to improve placement and training quality.',
  },
  {
    id: 'TP-004',
    name: 'MediaPro Training Centre',
    avatar: null,
    trainingCenter: 'MEPSC Center D',
    trainer: 9,
    trainee: 142,
    status: 'Inactive',
    organization: 'MediaPro Training Centre Pvt. Ltd.',
    ownerName: 'Deepak Singh',
    designation: 'CEO',
    email: 'deepak@mediapro.in',
    phone: '+91 32109 87654',
    address: '90, Andheri West, Mumbai, Maharashtra - 400058',
    ownership: 'Private Ltd.',
    nature: 'Service',
    turnover: '22 Lakhs',
    netProfit: '3 Lakhs',
    gst: '27RSTUV3456W4X8',
    jobRoles: ['Video Editor', 'Sound Recordist'],
    appliedDate: '15 Apr 2026',
    spocName: 'Kavita Mehta',
    spocEmail: 'kavita@mediapro.in',
    spocPhone: '+91 21098 76543',
    tcAddress: '45, Versova, Andheri West, Mumbai - 400061',
    csrWork: 'No',
    benefitExpected: 'Recognition through MEPSC for our existing training programs.',
  },
]

export default function TrainingPartnerPage() {
  const [data, setData] = useState(initialTrainingPartners)
  const [selectedTP, setSelectedTP] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortOrder, setSortOrder] = useState('asc')
  const [selectedRows, setSelectedRows] = useState([])
  const [toast, setToast] = useState(null)

  // --- HANDLERS ---
  const handleApprove = () => {
    if (!selectedTP) return
    const newData = data.map(tp => 
      tp.id === selectedTP.id ? { ...tp, status: 'Active' } : tp
    )
    setData(newData)
    setToast({ type: 'success', message: `✅ ${selectedTP.id} has been approved successfully!` })
    setSelectedTP(null)
    setTimeout(() => setToast(null), 3000)
  }

  const handleDecline = () => {
    if (!selectedTP) return
    const newData = data.map(tp => 
      tp.id === selectedTP.id ? { ...tp, status: 'Inactive' } : tp
    )
    setData(newData)
    setToast({ type: 'warning', message: `⚠️ ${selectedTP.id} has been declined.` })
    setSelectedTP(null)
    setTimeout(() => setToast(null), 3000)
  }

  const toggleSelectAll = () => {
    if (selectedRows.length === data.length) setSelectedRows([])
    else setSelectedRows(data.map(tp => tp.id))
  }

  const toggleRow = (id) => {
    if (selectedRows.includes(id)) setSelectedRows(selectedRows.filter(r => r !== id))
    else setSelectedRows([...selectedRows, id])
  }

  // --- FILTERING & SORTING ---
  const filtered = data.filter(tp =>
    tp.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tp.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tp.trainingCenter.toLowerCase().includes(searchText.toLowerCase())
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
            <h4 className="fw-bold mb-1">Training Partner List</h4>
            <nav>
              <ol className="breadcrumb mb-0">
                <li className="breadcrumb-item"><Link href="/admin/dashboard">Dashboard</Link></li>
                <li className="breadcrumb-item">Training Partner</li>
                <li className="breadcrumb-item active" aria-current="page">All Training Partners</li>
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
              <i className="ti ti-square-rounded-plus me-2"></i>Add Training Partner
            </button>
          </div>
        </div>

        {/* CARD BELOW HEADER */}
        <div className="card">
          <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0">
            <h5 className="mb-3">Training Partner List</h5>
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
                    <th className="sort-icon">Training Partner ID <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th className="sort-icon">Name <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th className="sort-icon">Training Center <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th className="sort-icon">Trainer <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th className="sort-icon">Trainee <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th className="sort-icon">Status <i className="ti ti-arrows-sort ms-1"></i></th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((tp) => (
                    <tr key={tp.id}>
                      <td>
                        <div className="form-check">
                          <input className="form-check-input" type="checkbox" checked={selectedRows.includes(tp.id)} onChange={() => toggleRow(tp.id)} />
                        </div>
                      </td>
                      <td><Link href="#!" className="text-primary fw-medium">{tp.id}</Link></td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-md bg-light rounded-circle me-2 flex-shrink-0 text-primary fw-bold d-flex align-items-center justify-content-center">
                            {tp.name.charAt(0)}
                          </div>
                          <span className="text-dark fw-medium">{tp.name}</span>
                        </div>
                      </td>
                      <td>{tp.trainingCenter}</td>
                      <td>{tp.trainer}</td>
                      <td>{tp.trainee}</td>
                      <td>
                        <span className={`badge badge-pill d-inline-flex align-items-center ${
                          tp.status === 'Active' ? 'badge-soft-success' : 
                          tp.status === 'Pending' ? 'badge-soft-warning' : 
                          'badge-soft-danger'
                        }`}>
                          <i className="ti ti-circle-filled fs-5 me-1"></i>
                          {tp.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <button className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2"><i className="ti ti-brand-hipchat text-primary"></i></button>
                          <button className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2"><i className="ti ti-phone text-primary"></i></button>
                          <button className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2"><i className="ti ti-mail text-primary"></i></button>
                          <button className="btn btn-light btn-sm fw-semibold" onClick={() => setSelectedTP(tp)}>View Profile</button>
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


      {/* VIEW PROFILE MODAL */}
      <AnimatePresence>
        {selectedTP && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              className="modal-backdrop fade show" 
              onClick={() => setSelectedTP(null)}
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
                        {selectedTP.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="modal-title mb-1 fw-bold text-dark">{selectedTP.organization}</h4>
                        <span className="badge badge-soft-primary px-3 py-2 rounded-pill">ID: {selectedTP.id}</span>
                      </div>
                    </div>
                    <button type="button" className="btn-close shadow-none" onClick={() => setSelectedTP(null)}></button>
                  </div>
                  <div className="modal-body p-4" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                    
                    {/* Section 1: Organization Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-building me-2"></i> Organization Details
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>Organization Name</td><td>{selectedTP.organization}</td></tr>
                            <tr><td className="bg-light fw-medium">Owner/CEO Name</td><td>{selectedTP.ownerName}</td></tr>
                            <tr><td className="bg-light fw-medium">Designation</td><td>{selectedTP.designation}</td></tr>
                            <tr><td className="bg-light fw-medium">Ownership Pattern</td><td>{selectedTP.ownership}</td></tr>
                            <tr><td className="bg-light fw-medium">Nature of Ops</td><td>{selectedTP.nature}</td></tr>
                            <tr><td className="bg-light fw-medium">Annual Turnover</td><td>{selectedTP.turnover}</td></tr>
                            <tr><td className="bg-light fw-medium">Net Profit</td><td>{selectedTP.netProfit}</td></tr>
                            <tr><td className="bg-light fw-medium">GST Number</td><td>{selectedTP.gst}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <hr className="my-4 opacity-10" />

                    {/* Section 2: Contact Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-phone me-2"></i> Contact Details
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>Email</td><td>{selectedTP.email}</td></tr>
                            <tr><td className="bg-light fw-medium">Phone</td><td>{selectedTP.phone}</td></tr>
                            <tr><td className="bg-light fw-medium">Address</td><td>{selectedTP.address}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <hr className="my-4 opacity-10" />

                    {/* Section 3: Training Centre Info */}
                    <div className="mb-4">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-school me-2"></i> Training Centre Details
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>TC Address</td><td>{selectedTP.tcAddress}</td></tr>
                            <tr><td className="bg-light fw-medium">SPOC Name</td><td>{selectedTP.spocName}</td></tr>
                            <tr><td className="bg-light fw-medium">SPOC Email</td><td>{selectedTP.spocEmail}</td></tr>
                            <tr><td className="bg-light fw-medium">SPOC Phone</td><td>{selectedTP.spocPhone}</td></tr>
                            <tr>
                              <td className="bg-light fw-medium">Job Roles Applied</td>
                              <td>
                                <div className="d-flex flex-wrap gap-1">
                                  {selectedTP.jobRoles.map(role => <span key={role} className="badge bg-light text-dark border">{role}</span>)}
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <hr className="my-4 opacity-10" />

                    {/* Section 4: Application Info */}
                    <div className="mb-0">
                      <h6 className="fw-bold text-primary mb-3 d-flex align-items-center">
                        <i className="ti ti-file-text me-2"></i> Application Details
                      </h6>
                      <div className="table-responsive border rounded">
                        <table className="table table-sm mb-0 detail-table">
                          <tbody>
                            <tr><td className="bg-light fw-medium" style={{ width: '40%' }}>Applied Date</td><td>{selectedTP.appliedDate}</td></tr>
                            <tr>
                              <td className="bg-light fw-medium">CSR Work Done</td>
                              <td><span className={`badge ${selectedTP.csrWork === 'Yes' ? 'bg-success' : 'bg-secondary'}`}>{selectedTP.csrWork}</span></td>
                            </tr>
                            <tr><td className="bg-light fw-medium">Expected Benefit</td><td className="small text-muted">{selectedTP.benefitExpected}</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-0 p-4 bg-light d-flex gap-3">
                    <button className="btn btn-outline-danger px-4 rounded-pill flex-fill py-2" onClick={handleDecline}>
                      <i className="ti ti-x me-2"></i> Decline
                    </button>
                    <button className="btn btn-success px-4 rounded-pill flex-fill py-2 shadow-sm" onClick={handleApprove}>
                      <i className="ti ti-check me-2"></i> Approve Training Partner
                    </button>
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
        .datatable thead th {
          background-color: #f8f9fa;
          color: #555;
          font-weight: 600;
          text-transform: none;
          font-size: 13px;
        }
        .badge-soft-success { background: #e6f7e9; color: #1abe17; }
        .badge-soft-warning { background: #fff8e6; color: #ffb800; }
        .badge-soft-danger { background: #feecef; color: #e82646; }
        .sort-icon { cursor: pointer; }
        .primary-hover:hover { color: #3D5EE1 !important; }
      `}</style>
    </>
  )
}
