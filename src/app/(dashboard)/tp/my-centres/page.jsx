'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const initialCentres = [
  {
    id: 'TC-001',
    name: 'MEPSC Center A',
    address: 'B-45, Sector 62, Noida',
    city: 'Noida',
    state: 'Uttar Pradesh',
    spocName: 'Priya Verma',
    spocPhone: '+91 87654 32109',
    jobRoles: ['Camera Operator', 'Video Editor'],
    trainers: 28,
    trainees: 420,
    status: 'Active',
  },
  {
    id: 'TC-002',
    name: 'MEPSC Center B',
    address: '78, Koramangala',
    city: 'Bengaluru',
    state: 'Karnataka',
    spocName: 'Amit Joshi',
    spocPhone: '+91 65432 10987',
    jobRoles: ['Make Up Artist', 'Event Manager'],
    trainers: 17,
    trainees: 265,
    status: 'Active',
  },
  {
    id: 'TC-003',
    name: 'MEPSC Center C',
    address: '12, Salt Lake, Sector V',
    city: 'Kolkata',
    state: 'West Bengal',
    spocName: 'Rupa Das',
    spocPhone: '+91 43210 98765',
    jobRoles: ['Light Technician'],
    trainers: 12,
    trainees: 188,
    status: 'Pending',
  },
]

export default function MyCentresPage() {
  const [data] = useState(initialCentres)
  const [searchText, setSearchText] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const rowsPerPage = 10
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const filtered = data.filter(tc =>
    tc.name.toLowerCase().includes(searchText.toLowerCase()) ||
    tc.id.toLowerCase().includes(searchText.toLowerCase()) ||
    tc.city.toLowerCase().includes(searchText.toLowerCase())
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
          <h4 className="fw-bold mb-1">My Centres</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tp/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Training Centres</li>
              <li className="breadcrumb-item active">My Centres</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <Link href="/tp/my-centres/add" className="btn btn-primary d-flex align-items-center">
            <i className="ti ti-square-rounded-plus me-2"></i>Add Centre
          </Link>
        </div>
      </div>

      <div className="card">
        <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0 border-0">
          <h5 className="mb-3">Centre List</h5>
          <div className="d-flex align-items-center flex-wrap mb-3">
            <select className="form-select form-select-sm me-2" style={{ width: '150px' }} value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="asc">Sort A-Z</option>
              <option value="desc">Sort Z-A</option>
            </select>
            <input 
              type="text" 
              className="form-control form-control-sm" 
              placeholder="Search Centres..." 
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
                  <th>TC ID</th>
                  <th>Centre Name</th>
                  <th>Address</th>
                  <th>City</th>
                  <th>State</th>
                  <th>SPOC Name</th>
                  <th>SPOC Phone</th>
                  <th>Job Roles</th>
                  <th>Trainers</th>
                  <th>Trainees</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((tc) => (
                  <tr key={tc.id}>
                    <td><div className="form-check"><input className="form-check-input" type="checkbox" /></div></td>
                    <td><span className="text-primary fw-medium">{tc.id}</span></td>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-md bg-light rounded-circle me-2 flex-shrink-0 text-primary fw-bold d-flex align-items-center justify-content-center">
                          {tc.name.charAt(0)}
                        </div>
                        <span className="text-dark fw-medium">{tc.name}</span>
                      </div>
                    </td>
                    <td className="text-truncate" style={{ maxWidth: '150px' }}>{tc.address}</td>
                    <td>{tc.city}</td>
                    <td>{tc.state}</td>
                    <td>{tc.spocName}</td>
                    <td>{tc.spocPhone}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-1">
                        {tc.jobRoles.map(role => (
                          <span key={role} className="badge bg-light text-dark border">{role}</span>
                        ))}
                      </div>
                    </td>
                    <td>{tc.trainers}</td>
                    <td>{tc.trainees}</td>
                    <td>
                      <span className={`badge badge-pill d-inline-flex align-items-center ${
                        tc.status === 'Active' ? 'badge-soft-success' : 'badge-soft-warning'
                      }`}>
                        <i className="ti ti-circle-filled fs-5 me-1"></i>
                        {tc.status}
                      </span>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link href={`/tp/my-centres/edit/${tc.id}`} className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle me-2">
                          <i className="ti ti-edit text-primary"></i>
                        </Link>
                        <button 
                          className="btn btn-outline-light bg-white btn-icon btn-sm rounded-circle"
                          onClick={() => showToast(`Confirm delete for ${tc.id}? (Static)`, 'warning')}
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
        .badge-soft-warning { background: #fff8e6; color: #ffb800; }
        .thead-light th { background: #f8f9fa; color: #555; font-weight: 600; font-size: 13px; padding: 12px 15px; }
      `}</style>
    </>
  )
}
