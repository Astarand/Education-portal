'use client'

import { useState } from 'react'
import Link from 'next/link'

const courses = [
  {
    id: 'CRS-001',
    title: 'Camera Operation Basics',
    jobRole: 'Camera Operator',
    totalTopics: 12,
    completedTopics: 8,
    totalHours: 120,
    completedHours: 80,
    batches: ['Batch A', 'Batch B'],
    trainees: 50,
    startDate: '10 Jan 2024',
    endDate: '30 Jun 2024',
    progress: 67,
    status: 'Active',
    thumbnail: null,
  },
  {
    id: 'CRS-002',
    title: 'Advanced Video Editing',
    jobRole: 'Video Editor',
    totalTopics: 15,
    completedTopics: 15,
    totalHours: 150,
    completedHours: 150,
    batches: ['Batch A'],
    trainees: 28,
    startDate: '10 Jan 2024',
    endDate: '15 May 2024',
    progress: 100,
    status: 'Completed',
    thumbnail: null,
  },
  {
    id: 'CRS-003',
    title: 'Sound Recording Techniques',
    jobRole: 'Sound Recordist',
    totalTopics: 10,
    completedTopics: 3,
    totalHours: 100,
    completedHours: 30,
    batches: ['Batch C'],
    trainees: 18,
    startDate: '01 Mar 2024',
    endDate: '31 Aug 2024',
    progress: 30,
    status: 'Active',
    thumbnail: null,
  },
  {
    id: 'CRS-004',
    title: 'Lighting for Film & TV',
    jobRole: 'Light Technician',
    totalTopics: 8,
    completedTopics: 0,
    totalHours: 80,
    completedHours: 0,
    batches: ['Batch B'],
    trainees: 22,
    startDate: '15 Jun 2024',
    endDate: '30 Nov 2024',
    progress: 0,
    status: 'Upcoming',
    thumbnail: null,
  },
]

export default function CoursesPage() {
  const getProgressColor = (progress) => {
    if (progress <= 30) return 'bg-danger';
    if (progress <= 70) return 'bg-warning';
    if (progress < 100) return 'bg-primary';
    return 'bg-success';
  }

  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-4">
        <div className="my-auto mb-2">
          <h4 className="fw-bold mb-1 text-dark">My Courses</h4>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link href="/trainer/dashboard">Dashboard</Link></li>
              <li className="breadcrumb-item">My Teaching</li>
              <li className="breadcrumb-item active">My Courses</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex align-items-center gap-2 mb-2">
          <select className="form-select form-select-sm border-0 shadow-sm rounded-pill px-3" style={{ width: '150px' }}>
            <option>All Status</option>
            <option>Active</option>
            <option>Completed</option>
          </select>
          <button className="btn btn-white btn-sm shadow-sm rounded-pill px-3 border-0">
            <i className="ti ti-sort-ascending me-1"></i> Sort
          </button>
        </div>
      </div>

      <div className="row g-4">
        {courses.map((course) => (
          <div className="col-xl-4 col-lg-6 col-md-6" key={course.id}>
            <div className="card shadow-sm border-0 rounded-4 overflow-hidden h-100 course-card">
              <div className="position-relative">
                <div className="bg-light d-flex align-items-center justify-content-center" style={{ height: '160px' }}>
                  <i className="ti ti-book text-muted fs-1 opacity-25"></i>
                </div>
                <div className={`position-absolute top-0 end-0 m-3 badge rounded-pill px-3 py-2 ${
                  course.status === 'Completed' ? 'bg-success' : 
                  course.status === 'Upcoming' ? 'bg-info' : 'bg-primary'
                }`}>
                  {course.status}
                </div>
              </div>
              <div className="card-body p-4">
                <div className="mb-3">
                  <span className="text-primary small fw-bold">{course.id}</span>
                  <h5 className="fw-bold text-dark mt-1 mb-2">{course.title}</h5>
                  <div className="d-flex align-items-center text-muted small">
                    <i className="ti ti-clipboard-list me-1"></i> {course.jobRole}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="small text-muted">Course Progress</span>
                    <span className="small fw-bold">{course.progress}%</span>
                  </div>
                  <div className="progress rounded-pill" style={{ height: '8px' }}>
                    <div 
                      className={`progress-bar rounded-pill ${getProgressColor(course.progress)}`} 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <div className="d-flex align-items-center text-muted small mb-1">
                      <i className="ti ti-books me-1 text-primary"></i> {course.totalTopics} Topics
                    </div>
                    <div className="d-flex align-items-center text-muted small">
                      <i className="ti ti-clock me-1 text-primary"></i> {course.totalHours} Hrs
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="d-flex align-items-center text-muted small mb-1">
                      <i className="ti ti-users me-1 text-primary"></i> {course.trainees} Trainees
                    </div>
                    <div className="d-flex align-items-center text-muted small">
                      <i className="ti ti-calendar me-1 text-primary"></i> {course.startDate}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="d-flex flex-wrap gap-1">
                    {course.batches.map(batch => (
                      <span key={batch} className="badge bg-soft-primary text-primary rounded-pill px-2">{batch}</span>
                    ))}
                  </div>
                </div>

                <div className="d-flex gap-2 pt-3 border-top">
                  <button className="btn btn-primary flex-fill rounded-pill py-2">View Course</button>
                  <button className="btn btn-soft-primary rounded-circle btn-icon"><i className="ti ti-calendar-check"></i></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .course-card { transition: transform 0.2s, box-shadow 0.2s; }
        .course-card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.08) !important; }
        .bg-soft-primary { background: #eef1fd; color: #3D5EE1; }
        .btn-soft-primary { background: #eef1fd; color: #3D5EE1; border: 0; }
        .btn-soft-primary:hover { background: #3D5EE1; color: #fff; }
      `}</style>
    </>
  )
}
