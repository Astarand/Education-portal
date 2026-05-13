'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

const states = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
]

const jobRoles = [
  'Camera Operator', 'Sound Recordist', 'Video Editor', 'Light Technician', 
  'Production Assistant', 'Make Up Artist', 'Event Manager'
]

export default function AddTrainerPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [isCertified, setIsCertified] = useState('No')

  const handleSave = (e) => {
    e.preventDefault()
    setLoading(true)
    setToast({ message: '✅ Trainer added successfully!', type: 'success' })
    
    setTimeout(() => {
      router.push('/tp/trainers')
    }, 1500)
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1">Add New Trainer</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tp/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item"><Link href="/tp/trainers">Trainers</Link></li>
              <li className="breadcrumb-item active">Add New Trainer</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <Link href="/tp/trainers" className="btn btn-outline-primary bg-white d-flex align-items-center">
            <i className="ti ti-arrow-left me-2"></i>Back to List
          </Link>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <div className="card shadow-sm border-0 rounded-3">
          <div className="card-body p-4">
            
            {/* Section 1: Personal Information */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-user me-2"></i>Personal Information
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Full Name*</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Date of Birth*</label>
                  <input type="date" className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Gender*</label>
                  <select className="form-select" required>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Photo</label>
                  <input type="file" className="form-control" accept="image/*" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Aadhar Number*</label>
                  <input type="text" className="form-control" required maxLength="12" pattern="\d{12}" />
                </div>
              </div>
            </div>

            {/* Section 2: Contact Details */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-address-book me-2"></i>Contact Details
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Mobile Number*</label>
                  <input type="tel" className="form-control" required maxLength="10" pattern="\d{10}" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Email Address*</label>
                  <input type="email" className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Password*</label>
                  <input type="password" className="form-control" required placeholder="Create password" />
                </div>
                <div className="col-md-8">
                  <label className="form-label fw-semibold">Address*</label>
                  <textarea className="form-control" rows="2" required></textarea>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">City*</label>
                  <input type="text" className="form-control" required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">State*</label>
                  <select className="form-select" required>
                    <option value="">Select State</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Pin Code*</label>
                  <input type="text" className="form-control" required maxLength="6" pattern="\d{6}" />
                </div>
              </div>
            </div>

            {/* Section 3: Professional Details */}
            <div className="mb-5">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-briefcase me-2"></i>Professional Details
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Assign to Centre*</label>
                  <select className="form-select" required>
                    <option value="">Select Centre</option>
                    <option>MEPSC Center A</option>
                    <option>MEPSC Center B</option>
                    <option>MEPSC Center C</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Job Role*</label>
                  <select className="form-select" required>
                    <option value="">Select Job Role</option>
                    {jobRoles.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Qualification*</label>
                  <select className="form-select" required>
                    <option value="">Select Qualification</option>
                    <option>Certificate</option>
                    <option>Diploma</option>
                    <option>Graduate</option>
                    <option>Post Graduate</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Specialization</label>
                  <input type="text" className="form-control" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Experience (Years)*</label>
                  <input type="number" className="form-control" required min="0" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">MEPSC Certified</label>
                  <select className="form-select" value={isCertified} onChange={(e) => setIsCertified(e.target.value)}>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
                {isCertified === 'Yes' && (
                  <div className="col-md-4">
                    <label className="form-label fw-semibold">Certification Number</label>
                    <input type="text" className="form-control" placeholder="Enter certificate ID" />
                  </div>
                )}
              </div>
            </div>

            {/* Section 4: Documents */}
            <div className="mb-4">
              <h5 className="fw-bold text-primary mb-3 border-bottom pb-2">
                <i className="ti ti-file-upload me-2"></i>Documents
              </h5>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Resume</label>
                  <input type="file" className="form-control" accept=".pdf" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">Certificate Copy</label>
                  <input type="file" className="form-control" accept=".pdf" />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-semibold">ID Proof</label>
                  <input type="file" className="form-control" accept="image/*,.pdf" />
                </div>
              </div>
            </div>

          </div>
          <div className="card-footer bg-white p-4 d-flex justify-content-end gap-3 border-0">
            <Link href="/tp/trainers" className="btn btn-light px-4 rounded-pill">Cancel</Link>
            <button type="submit" className="btn btn-primary px-5 rounded-pill" disabled={loading}>
              {loading ? 'Saving...' : 'Save Trainer →'}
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
