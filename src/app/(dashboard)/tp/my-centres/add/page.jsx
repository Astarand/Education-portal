'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const jobRolesOptions = [
  'Camera Operator',
  'Sound Recordist',
  'Video Editor',
  'Light Technician',
  'Production Assistant',
  'Make Up Artist',
  'Event Manager',
]

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
]

export default function AddCentrePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [hasComputerLab, setHasComputerLab] = useState('Not Available')

  const handleSave = (e) => {
    e.preventDefault()
    setLoading(true)
    setToast({ message: '✅ Centre added successfully!', type: 'success' })
    
    setTimeout(() => {
      router.push('/tp/my-centres')
    }, 1500)
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1">Add New Centre</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tp/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item"><Link href="/tp/my-centres">My Centres</Link></li>
              <li className="breadcrumb-item active">Add New Centre</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <Link href="/tp/my-centres" className="btn btn-outline-primary bg-white d-flex align-items-center">
            <i className="ti ti-arrow-left me-2"></i>Back to List
          </Link>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className="card shadow-sm border-0 rounded-3">
          <div className="card-body p-4">
            
            {/* Section 1: Centre Information */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-building me-2"></i>Centre Information
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Centre Name*</label>
                  <input type="text" className="form-control" required placeholder="Enter centre name" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Training Partner ID</label>
                  <input type="text" className="form-control bg-light" disabled value="TP-001" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Centre Type*</label>
                  <select className="form-select" required>
                    <option value="">Select Centre Type</option>
                    <option>Main Centre</option>
                    <option>Sub Centre</option>
                    <option>Mobile Centre</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Address Details */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-map-pin me-2"></i>Address Details
              </h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Address Line 1*</label>
                  <input type="text" className="form-control" required placeholder="Building No, Street Name" />
                </div>
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Address Line 2</label>
                  <input type="text" className="form-control" placeholder="Landmark, Area" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">City*</label>
                  <input type="text" className="form-control" required placeholder="City name" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">State*</label>
                  <select className="form-select" required>
                    <option value="">Select State</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Pin Code*</label>
                  <input type="text" className="form-control" required maxLength="6" pattern="\d{6}" placeholder="6-digit PIN" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Google Maps Link</label>
                  <input type="url" className="form-control" placeholder="https://maps.google.com/..." />
                </div>
              </div>
            </div>

            {/* Section 3: SPOC Details */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-user-star me-2"></i>SPOC Details
              </h5>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label fw-semibold">SPOC Name*</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">SPOC Designation*</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">SPOC Email*</label>
                  <input type="email" className="form-control" required />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">SPOC Phone*</label>
                  <input type="tel" className="form-control" required maxLength="10" pattern="\d{10}" />
                </div>
              </div>
            </div>

            {/* Section 4: Infrastructure */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-tool me-2"></i>Infrastructure
              </h5>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Total Classrooms*</label>
                  <input type="number" className="form-control" required min="1" />
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Computer Lab</label>
                  <select className="form-select" value={hasComputerLab} onChange={(e) => setHasComputerLab(e.target.value)}>
                    <option>Available</option>
                    <option>Not Available</option>
                  </select>
                </div>
                {hasComputerLab === 'Available' && (
                  <div className="col-md-3">
                    <label className="form-label fw-semibold">Total Computers</label>
                    <input type="number" className="form-control" min="0" />
                  </div>
                )}
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Washroom Facilities</label>
                  <select className="form-select"><option>Available</option><option>Not Available</option></select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Drinking Water</label>
                  <select className="form-select"><option>Available</option><option>Not Available</option></select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Library</label>
                  <select className="form-select"><option>Available</option><option>Not Available</option></select>
                </div>
                <div className="col-md-3">
                  <label className="form-label fw-semibold">Total Area (sq ft)*</label>
                  <input type="number" className="form-control" required />
                </div>
              </div>
            </div>

            {/* Section 5: Job Roles */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-list-check me-2"></i>Job Roles Applied*
              </h5>
              <div className="d-flex flex-wrap gap-3 p-3 bg-light rounded shadow-sm">
                {jobRolesOptions.map(role => (
                  <div className="form-check" key={role}>
                    <input className="form-check-input" type="checkbox" value={role} id={role.replace(/\s+/g, '')} />
                    <label className="form-check-label" htmlFor={role.replace(/\s+/g, '')}>{role}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 6: Documents */}
            <div className="mb-4">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-file-upload me-2"></i>Documents (Required)
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Centre Photo*</label>
                  <input type="file" className="form-control" required accept="image/*" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Registration Cert*</label>
                  <input type="file" className="form-control" required accept=".pdf" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Infrastructure Doc*</label>
                  <input type="file" className="form-control" required accept=".pdf" />
                </div>
              </div>
            </div>

          </div>
          <div className="card-footer bg-white p-4 d-flex justify-content-end gap-3 border-0">
            <Link href="/tp/my-centres" className="btn btn-light px-4 rounded-pill">Cancel</Link>
            <button type="submit" className="btn btn-primary px-5 rounded-pill" disabled={loading}>
              {loading ? 'Saving...' : 'Save Centre →'}
            </button>
          </div>
        </div>
      </form>

      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="position-fixed bottom-0 start-50 translate-middle-x mb-4 z-3 shadow-lg alert alert-success border-0 rounded-pill px-4"
          >
            <span className="fw-bold">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
