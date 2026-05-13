'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

// --- CONSTANTS & SCHEMAS ---

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", 
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", 
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", 
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

const jobRoles = [
  "Camera Operator", "Sound Recordist", "Video Editor", 
  "Light Technician", "Production Assistant", "Make Up Artist", "Event Manager"
];

const studentSchema = z.object({
  fullName: z.string().min(1, 'Full Name is required'),
  dob: z.string().min(1, 'Date of Birth is required'),
  gender: z.enum(['Male', 'Female', 'Other'], { errorMap: () => ({ message: 'Please select gender' }) }),
  mobileNumber: z.string().regex(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number'),
  email: z.string().email('Enter valid email address'),
  aadharNumber: z.string().regex(/^[0-9]{12}$/, 'Enter valid 12-digit Aadhar number'),
  addressLine1: z.string().min(1, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pinCode: z.string().regex(/^[0-9]{6}$/, 'Enter valid 6-digit pin code'),
  highestQualification: z.string().min(1, 'Qualification is required'),
  yearOfPassing: z.coerce.number().min(1900).max(2026),
  schoolName: z.string().optional(),
  jobRole: z.string().min(1, 'Job Role is required'),
  trainingMode: z.enum(['Online', 'Offline', 'Hybrid'], { errorMap: () => ({ message: 'Please select training mode' }) }),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least 1 number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
  terms: z.literal(true, { errorMap: () => ({ message: 'You must agree to the terms' }) })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const tpSchema = z.object({
  orgName: z.string().min(1, 'Organization Name is required'),
  ceoName: z.string().min(1, 'CEO/MD Name is required'),
  orgAddress: z.string().min(1, 'Registered Address is required'),
  orgCity: z.string().min(1, 'City is required'),
  orgState: z.string().min(1, 'State is required'),
  orgPin: z.string().regex(/^[0-9]{6}$/, 'Enter valid 6-digit pin code'),
  orgTel: z.string().optional(),
  orgMobile: z.string().regex(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number'),
  orgEmail: z.string().email('Enter valid email address'),
  ownershipPattern: z.string().min(1, 'Ownership Pattern is required'),
  natureOfOperation: z.string().min(1, 'Nature of Operation is required'),
  annualTurnover: z.coerce.number().nonnegative('Turnover must be positive'),
  netProfit: z.coerce.number().optional(),
  repName: z.string().min(1, 'Representative Name is required'),
  repDesignation: z.string().min(1, 'Designation is required'),
  repDivision: z.string().optional(),
  repMobile: z.string().regex(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number'),
  repEmail: z.string().email('Enter valid email address'),
  repAddress: z.string().optional(),
  repCity: z.string().optional(),
  repState: z.string().optional(),
  repPin: z.string().regex(/^[0-9]{6}$/, 'Enter valid 6-digit pin code').optional().or(z.literal('')),
  tcAddress: z.string().min(1, 'TC Address is required'),
  tcManager: z.string().min(1, 'SPOC Name is required'),
  tcEmail: z.string().email('Enter valid email address'),
  tcMobile: z.string().regex(/^[0-9]{10}$/, 'Enter valid 10-digit mobile number'),
  benefitDescription: z.string().min(1, 'This field is required').max(500, 'Maximum 500 characters'),
  csrWork: z.enum(['Yes', 'No']),
  challengesDescription: z.string().max(500, 'Maximum 500 characters').optional(),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least 1 uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least 1 number'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
  terms: z.literal(true, { errorMap: () => ({ message: 'You must agree to the terms' }) })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export default function RegisterPage() {
  const router = useRouter()
  const [role, setRole] = useState('student') // 'student' or 'tp'
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedTp, setSubmittedTp] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showStudentSuccess, setShowStudentSuccess] = useState(false)

  // --- FORMS ---
  const studentForm = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: { yearOfPassing: 2024, trainingMode: 'Offline', terms: false }
  })

  const tpForm = useForm({
    resolver: zodResolver(tpSchema),
    defaultValues: { jobRolesApplied: [], csrWork: 'No', terms: false, annualTurnover: 0, netProfit: 0 }
  })

  const onStudentSubmit = async (data) => {
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setShowStudentSuccess(true)
    setTimeout(() => {
      router.push('/login')
    }, 2000)
  }

  const onTpSubmit = async (data) => {
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    const refNum = `IIP-2026-${Math.floor(1000 + Math.random() * 9000)}`
    setSubmittedTp(refNum)
    setIsSubmitting(false)
  }

  const benefitText = useWatch({ control: tpForm.control, name: 'benefitDescription' }) || ''
  const challengesText = useWatch({ control: tpForm.control, name: 'challengesDescription' }) || ''

  if (submittedTp) {
    return (
      <div className="main-wrapper account-page h-100 d-flex align-items-center justify-content-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="card text-center p-5 shadow-lg border-0 rounded-4 m-3" style={{ maxWidth: '500px' }}>
          <div className="card-body">
            <div className="mb-4"><i className="ti ti-circle-check-filled text-success" style={{ fontSize: '80px' }}></i></div>
            <h2 className="mb-3">Application Submitted!</h2>
            <p className="text-muted mb-4">Your Training Partner application has been submitted successfully! MEPSC will review your application and contact you within 7 working days.</p>
            <div className="bg-light p-3 rounded-3 mb-4 border">
              <span className="text-secondary small d-block">Application Reference</span>
              <strong className="fs-4 text-primary">{submittedTp}</strong>
            </div>
            <button className="btn btn-primary btn-lg w-100 rounded-pill shadow-sm" onClick={() => router.push('/')}>
              <i className="ti ti-arrow-left me-2"></i> Back to Home
            </button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="main-wrapper account-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8 mx-auto">
            <div className="d-flex flex-column justify-content-between min-vh-100 py-4">
              <div className="mx-auto p-4 text-center">
                <img loading="eager" src="/assets/img/logo.png" className="img-fluid" alt="Logo" width="150" />
              </div>

              <div className="card">
                <div className="card-body p-4">
                  <div className="mb-4 text-center">
                    <h2 className="mb-2">Create Your Account</h2>
                    <p className="mb-0 text-muted">Join the MEPSC Skill Development ecosystem</p>
                  </div>

                  {/* Role Selector (Radio Cards) */}
                  <div className="mb-4">
                    <label className="form-label d-block mb-3 fw-bold text-dark">Register As</label>
                    <div className="role-selector">
                      {[
                        { id: 'student', label: 'Student', icon: '🎓' },
                        { id: 'tp', label: 'Training Partner', icon: '🤝' }
                      ].map((r) => (
                        <label
                          key={r.id}
                          className={`role-card ${role === r.id ? 'active' : ''}`}
                          onClick={() => setRole(r.id)}
                        >
                          <input
                            type="radio"
                            name="role"
                            value={r.id}
                            checked={role === r.id}
                            onChange={() => setRole(r.id)}
                            style={{ display: 'none' }}
                          />
                          <span className="role-icon">{r.icon}</span>
                          <span className="role-label">{r.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {showStudentSuccess && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="alert alert-success d-flex align-items-center mb-4 rounded-3 shadow-sm border-0 bg-success bg-opacity-10 text-success fw-bold">
                      <i className="ti ti-circle-check-filled me-2 fs-4"></i>
                      Registration Successful! Redirecting to login...
                    </motion.div>
                  )}

                  <AnimatePresence mode="wait">
                    {role === 'student' ? (
                      <motion.div
                        key="student"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.2 }}
                      >
                        <form onSubmit={studentForm.handleSubmit(onStudentSubmit)}>
                          {/* Student Form Sections */}
                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Personal Information</h6>
                            <div className="row g-3">
                              <div className="col-md-6">
                                <label className="form-label">Full Name*</label>
                                <input type="text" className={`form-control ${studentForm.formState.errors.fullName ? 'is-invalid' : ''}`} {...studentForm.register('fullName')} />
                                {studentForm.formState.errors.fullName && <div className="invalid-feedback">{studentForm.formState.errors.fullName.message}</div>}
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Date of Birth*</label>
                                <input type="date" className={`form-control ${studentForm.formState.errors.dob ? 'is-invalid' : ''}`} {...studentForm.register('dob')} />
                                {studentForm.formState.errors.dob && <div className="invalid-feedback">{studentForm.formState.errors.dob.message}</div>}
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Gender*</label>
                                <select className={`form-select ${studentForm.formState.errors.gender ? 'is-invalid' : ''}`} {...studentForm.register('gender')}>
                                  <option value="">Select</option>
                                  <option value="Male">Male</option>
                                  <option value="Female">Female</option>
                                  <option value="Other">Other</option>
                                </select>
                                {studentForm.formState.errors.gender && <div className="invalid-feedback">{studentForm.formState.errors.gender.message}</div>}
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Mobile Number*</label>
                                <input type="tel" maxLength="10" className={`form-control ${studentForm.formState.errors.mobileNumber ? 'is-invalid' : ''}`} {...studentForm.register('mobileNumber')} />
                                {studentForm.formState.errors.mobileNumber && <div className="invalid-feedback">{studentForm.formState.errors.mobileNumber.message}</div>}
                              </div>
                              <div className="col-md-12">
                                <label className="form-label">Email Address*</label>
                                <input type="email" className={`form-control ${studentForm.formState.errors.email ? 'is-invalid' : ''}`} {...studentForm.register('email')} />
                                {studentForm.formState.errors.email && <div className="invalid-feedback">{studentForm.formState.errors.email.message}</div>}
                              </div>
                              <div className="col-md-12">
                                <label className="form-label">Aadhar Number*</label>
                                <input type="text" maxLength="12" className={`form-control ${studentForm.formState.errors.aadharNumber ? 'is-invalid' : ''}`} {...studentForm.register('aadharNumber')} />
                                {studentForm.formState.errors.aadharNumber && <div className="invalid-feedback">{studentForm.formState.errors.aadharNumber.message}</div>}
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Address & Education</h6>
                            <div className="row g-3">
                              <div className="col-12">
                                <label className="form-label">Address Line 1*</label>
                                <input type="text" className={`form-control ${studentForm.formState.errors.addressLine1 ? 'is-invalid' : ''}`} {...studentForm.register('addressLine1')} />
                              </div>
                              <div className="col-md-4">
                                <label className="form-label">City*</label>
                                <input type="text" className={`form-control ${studentForm.formState.errors.city ? 'is-invalid' : ''}`} {...studentForm.register('city')} />
                              </div>
                              <div className="col-md-4">
                                <label className="form-label">State*</label>
                                <select className={`form-select ${studentForm.formState.errors.state ? 'is-invalid' : ''}`} {...studentForm.register('state')}>
                                  <option value="">Select</option>
                                  {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                              </div>
                              <div className="col-md-4">
                                <label className="form-label">Pin Code*</label>
                                <input type="text" maxLength="6" className={`form-control ${studentForm.formState.errors.pinCode ? 'is-invalid' : ''}`} {...studentForm.register('pinCode')} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Highest Qualification*</label>
                                <select className={`form-select ${studentForm.formState.errors.highestQualification ? 'is-invalid' : ''}`} {...studentForm.register('highestQualification')}>
                                  <option value="">Select</option>
                                  <option value="8th">8th</option>
                                  <option value="10th">10th</option>
                                  <option value="12th">12th</option>
                                  <option value="Graduate">Graduate</option>
                                  <option value="Post Graduate">Post Graduate</option>
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Year of Passing*</label>
                                <input type="number" className={`form-control ${studentForm.formState.errors.yearOfPassing ? 'is-invalid' : ''}`} {...studentForm.register('yearOfPassing')} />
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Course & Account</h6>
                            <div className="row g-3">
                              <div className="col-md-12">
                                <label className="form-label">Select Job Role*</label>
                                <select className={`form-select ${studentForm.formState.errors.jobRole ? 'is-invalid' : ''}`} {...studentForm.register('jobRole')}>
                                  <option value="">Select Role</option>
                                  {jobRoles.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Password*</label>
                                <input type="password" className={`form-control ${studentForm.formState.errors.password ? 'is-invalid' : ''}`} {...studentForm.register('password')} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Confirm Password*</label>
                                <input type="password" className={`form-control ${studentForm.formState.errors.confirmPassword ? 'is-invalid' : ''}`} {...studentForm.register('confirmPassword')} />
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="form-check">
                              <input className={`form-check-input ${studentForm.formState.errors.terms ? 'is-invalid' : ''}`} type="checkbox" id="studentTerms" {...studentForm.register('terms')} />
                              <label className="form-check-label small" htmlFor="studentTerms">
                                I agree to MEPSC Terms & Conditions
                              </label>
                            </div>
                          </div>

                          <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                            {isSubmitting ? 'Registering...' : 'Register as Student →'}
                          </button>
                        </form>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="tp"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                      >
                        <form onSubmit={tpForm.handleSubmit(onTpSubmit)}>
                          {/* Training Partner Form Sections */}
                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Organization Details</h6>
                            <div className="row g-3">
                              <div className="col-12">
                                <label className="form-label">Name of Organization*</label>
                                <input type="text" className={`form-control ${tpForm.formState.errors.orgName ? 'is-invalid' : ''}`} {...tpForm.register('orgName')} />
                              </div>
                              <div className="col-12">
                                <label className="form-label">CEO/Partner Name*</label>
                                <input type="text" className={`form-control ${tpForm.formState.errors.ceoName ? 'is-invalid' : ''}`} {...tpForm.register('ceoName')} />
                              </div>
                              <div className="col-12">
                                <label className="form-label">Registered Address*</label>
                                <textarea className={`form-control ${tpForm.formState.errors.orgAddress ? 'is-invalid' : ''}`} rows="2" {...tpForm.register('orgAddress')}></textarea>
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Email*</label>
                                <input type="email" className={`form-control ${tpForm.formState.errors.orgEmail ? 'is-invalid' : ''}`} {...tpForm.register('orgEmail')} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Mobile*</label>
                                <input type="tel" maxLength="10" className={`form-control ${tpForm.formState.errors.orgMobile ? 'is-invalid' : ''}`} {...tpForm.register('orgMobile')} />
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Training Centre Details</h6>
                            <div className="row g-3">
                              <div className="col-12">
                                <label className="form-label">TC Address with Pin*</label>
                                <textarea className={`form-control ${tpForm.formState.errors.tcAddress ? 'is-invalid' : ''}`} rows="2" {...tpForm.register('tcAddress')}></textarea>
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <h6 className="fw-bold text-primary mb-3">Account Security</h6>
                            <div className="row g-3">
                              <div className="col-md-6">
                                <label className="form-label">Password*</label>
                                <input type="password" className={`form-control ${tpForm.formState.errors.password ? 'is-invalid' : ''}`} {...tpForm.register('password')} />
                              </div>
                              <div className="col-md-6">
                                <label className="form-label">Confirm Password*</label>
                                <input type="password" className={`form-control ${tpForm.formState.errors.confirmPassword ? 'is-invalid' : ''}`} {...tpForm.register('confirmPassword')} />
                              </div>
                            </div>
                          </div>

                          <div className="mb-4">
                            <div className="form-check">
                              <input className={`form-check-input ${tpForm.formState.errors.terms ? 'is-invalid' : ''}`} type="checkbox" id="tpTerms" {...tpForm.register('terms')} />
                              <label className="form-check-label small" htmlFor="tpTerms">
                                I agree to MEPSC IIP Terms & Conditions
                              </label>
                            </div>
                          </div>

                          <button type="submit" className="btn btn-primary w-100 py-2" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit IIP Application →'}
                          </button>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="text-center mt-4">
                    <h6 className="fw-normal text-dark mb-0">
                      Already have an account? <Link href="/login" className="hover-a fw-bold">Sign In</Link>
                    </h6>
                  </div>
                </div>
              </div>

              <div className="p-4 text-center">
                <p className="mb-0">Copyright &copy; 2026 - MEPSC Design by ClicknGo TechService Pvt.Ltd</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .role-selector {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        .role-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 14px 10px;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          background: #fff;
          text-align: center;
        }
        .role-card:hover {
          border-color: #3D5EE1;
          background: #f5f8ff;
        }
        .role-card.active {
          border-color: #3D5EE1;
          background: #f0f4ff;
          font-weight: 600;
        }
        .role-icon { font-size: 24px; }
        .role-label { font-size: 13px; color: #333; }
        
        .form-control, .form-select {
          border-radius: 8px;
          height: 42px;
        }
        textarea.form-control {
          height: auto;
        }
        .btn-primary {
          border-radius: 8px;
          background-color: #3D5EE1;
          border-color: #3D5EE1;
        }
        .account-page {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
      `}</style>
    </div>
  )
}
