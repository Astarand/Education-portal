'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CentreProfilePage() {
  const [activeTab, setActiveTab] = useState('basic')

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1">Centre Profile</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/tc/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">Centre Management</li>
              <li className="breadcrumb-item active">Centre Profile</li>
            </ol>
          </nav>
        </div>
        <div className="mb-2">
          <button className="btn btn-outline-primary bg-white d-flex align-items-center">
            <i className="ti ti-edit me-2"></i>Edit Profile
          </button>
        </div>
      </div>

      <div className="row">
        {/* Left Column: Profile Card */}
        <div className="col-lg-4 col-md-12">
          <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
            <div className="card-body p-4 text-center">
              <div className="avatar avatar-xxl bg-primary text-white rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center fs-1 fw-bold" style={{ width: '100px', height: '100px' }}>
                MC
              </div>
              <h4 className="fw-bold text-dark mb-1">MEPSC Center A</h4>
              <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                <span className="badge badge-soft-primary rounded-pill px-3 py-1">ID: TC-001</span>
                <span className="badge badge-soft-success rounded-pill px-3 py-1">Active</span>
              </div>
              <p className="text-muted mb-0 small">Training Partner</p>
              <h6 className="fw-semibold text-primary">Future Skills Academy (TP-001)</h6>
              
              <hr className="my-4 opacity-10" />
              
              <div className="text-start">
                <div className="d-flex align-items-center mb-3">
                  <div className="btn btn-icon btn-sm btn-soft-secondary rounded-circle me-3"><i className="ti ti-map-pin"></i></div>
                  <span className="small text-dark">B-45, Sector 62, Noida, UP - 201301</span>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <div className="btn btn-icon btn-sm btn-soft-secondary rounded-circle me-3"><i className="ti ti-phone"></i></div>
                  <span className="small text-dark">+91 87654 32109</span>
                </div>
                <div className="d-flex align-items-center mb-0">
                  <div className="btn btn-icon btn-sm btn-soft-secondary rounded-circle me-3"><i className="ti ti-mail"></i></div>
                  <span className="small text-dark">priya@futureskills.in</span>
                </div>
              </div>

              <hr className="my-4 opacity-10" />

              <div className="row g-2">
                <div className="col-4">
                  <div className="p-2 bg-light rounded-3">
                    <h6 className="fw-bold mb-0">28</h6>
                    <span className="text-muted smaller">Trainers</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 bg-light rounded-3">
                    <h6 className="fw-bold mb-0">420</h6>
                    <span className="text-muted smaller">Trainees</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="p-2 bg-light rounded-3">
                    <h6 className="fw-bold mb-0">3</h6>
                    <span className="text-muted smaller">Roles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Details Tabs */}
        <div className="col-lg-8 col-md-12">
          <div className="card shadow-sm border-0 rounded-4 mb-4">
            <div className="card-header bg-white border-0 p-0">
              <ul className="nav nav-tabs nav-tabs-bottom mb-0">
                <li className="nav-item">
                  <button className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'basic' ? 'active' : ''}`} onClick={() => setActiveTab('basic')}>Basic Information</button>
                </li>
                <li className="nav-item">
                  <button className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'infra' ? 'active' : ''}`} onClick={() => setActiveTab('infra')}>Infrastructure</button>
                </li>
                <li className="nav-item">
                  <button className={`nav-link fw-semibold px-4 py-3 ${activeTab === 'accreditation' ? 'active' : ''}`} onClick={() => setActiveTab('accreditation')}>Job Roles & Accreditation</button>
                </li>
              </ul>
            </div>
            <div className="card-body p-4">
              {activeTab === 'basic' && (
                <div className="table-responsive">
                  <table className="table table-borderless detail-table mb-0">
                    <tbody>
                      <tr><td className="text-muted fw-medium py-2" style={{ width: '35%' }}>Centre Name</td><td className="py-2 fw-semibold text-dark">MEPSC Center A</td></tr>
                      <tr><td className="text-muted fw-medium py-2">TC ID</td><td className="py-2 fw-semibold text-dark">TC-001</td></tr>
                      <tr><td className="text-muted fw-medium py-2">Centre Type</td><td className="py-2 fw-semibold text-dark">Main Centre</td></tr>
                      <tr><td className="text-muted fw-medium py-2">Training Partner</td><td className="py-2 fw-semibold text-dark">Future Skills Academy (TP-001)</td></tr>
                      <tr><td className="text-muted fw-medium py-2">Affiliation Since</td><td className="py-2 fw-semibold text-dark">01 Jan 2024</td></tr>
                      <tr><td className="text-muted fw-medium py-2">Affiliation Expiry</td><td className="py-2 fw-semibold text-dark">31 Dec 2026</td></tr>
                      <tr><td className="text-muted fw-medium py-2">SPOC Name</td><td className="py-2 fw-semibold text-dark">Priya Verma</td></tr>
                      <tr><td className="text-muted fw-medium py-2">SPOC Designation</td><td className="py-2 fw-semibold text-dark">Centre Manager</td></tr>
                      <tr><td className="text-muted fw-medium py-2">SPOC Email</td><td className="py-2 fw-semibold text-dark">priya@futureskills.in</td></tr>
                      <tr><td className="text-muted fw-medium py-2">SPOC Phone</td><td className="py-2 fw-semibold text-dark">+91 87654 32109</td></tr>
                      <tr><td className="text-muted fw-medium py-2">Google Maps Link</td><td className="py-2"><a href="#!" className="text-primary fw-semibold"><i className="ti ti-external-link me-1"></i>View on Maps</a></td></tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'infra' && (
                <div className="row g-4">
                  <div className="col-12">
                    <div className="table-responsive">
                      <table className="table table-borderless detail-table mb-0">
                        <tbody>
                          <tr><td className="text-muted fw-medium py-2" style={{ width: '35%' }}>Total Classrooms</td><td className="py-2 fw-semibold text-dark">8</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Computer Lab</td><td className="py-2 fw-semibold text-dark">Available</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Total Computers</td><td className="py-2 fw-semibold text-dark">45</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Washroom</td><td className="py-2 fw-semibold text-dark">Available</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Drinking Water</td><td className="py-2 fw-semibold text-dark">Available</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Library</td><td className="py-2 fw-semibold text-dark">Available</td></tr>
                          <tr><td className="text-muted fw-medium py-2">Total Area</td><td className="py-2 fw-semibold text-dark">5000 sq ft</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="col-12">
                    <h6 className="fw-bold mb-3">Centre Photos</h6>
                    <div className="d-flex gap-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="bg-light rounded-3 d-flex align-items-center justify-content-center" style={{ width: '120px', height: '90px', border: '1px dashed #ddd' }}>
                          <i className="ti ti-photo text-muted fs-2"></i>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'accreditation' && (
                <div>
                  <h6 className="fw-bold mb-3">Job Roles</h6>
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    <span className="badge bg-light text-primary border px-3 py-2">Camera Operator</span>
                    <span className="badge bg-light text-primary border px-3 py-2">Video Editor</span>
                    <span className="badge bg-light text-primary border px-3 py-2">Sound Recordist</span>
                  </div>

                  <h6 className="fw-bold mb-3">Accreditation Status</h6>
                  <div className="table-responsive border rounded-3 overflow-hidden">
                    <table className="table table-hover mb-0">
                      <thead className="bg-light text-muted small uppercase fw-bold">
                        <tr>
                          <th>Job Role</th>
                          <th>Accredited On</th>
                          <th>Valid Till</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody className="small">
                        <tr>
                          <td className="fw-semibold">Camera Operator</td>
                          <td>01 Jan 2024</td>
                          <td>31 Dec 2025</td>
                          <td><span className="badge badge-soft-success">Active</span></td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">Video Editor</td>
                          <td>01 Jan 2024</td>
                          <td>31 Dec 2025</td>
                          <td><span className="badge badge-soft-success">Active</span></td>
                        </tr>
                        <tr>
                          <td className="fw-semibold">Sound Recordist</td>
                          <td>15 Feb 2024</td>
                          <td>14 Feb 2026</td>
                          <td><span className="badge badge-soft-success">Active</span></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .nav-tabs-bottom .nav-link { border: 0; border-bottom: 3px solid transparent; color: #666; transition: all 0.2s; }
        .nav-tabs-bottom .nav-link.active { border-bottom-color: #3D5EE1; color: #3D5EE1; background: transparent; }
        .badge-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .badge-soft-success { background: #e6f7e9; color: #1abe17; }
        .btn-soft-secondary { background: #f1f3f9; color: #666; border: 0; }
        .smaller { font-size: 11px; }
      `}</style>
    </>
  )
}
