'use client';

import PageHeader from '@/components/common/PageHeader';
import Link from 'next/link';



const mockStudents= [
  { id: 'AD9892434', name: 'Janet Daniel', rollNo: '35013', gender: 'Female', joinedOn: '10 Jan 2015', classStr: 'III, A', status: 'Active', imageUrl: '/assets/img/students/student-01.jpg' },
  { id: 'AD9892433', name: 'Joann Michael', rollNo: '35012', gender: 'Male', joinedOn: '19 Aug 2014', classStr: 'IV, B', status: 'Active', imageUrl: '/assets/img/students/student-02.jpg' },
  { id: 'AD9892432', name: 'Kathleen Dison', rollNo: '35011', gender: 'Female', joinedOn: '5 Dec 2017', classStr: 'III, A', status: 'Active', imageUrl: '/assets/img/students/student-03.jpg' },
  { id: 'AD9892431', name: 'Lisa Gourley', rollNo: '35010', gender: 'Female', joinedOn: '13 May 2017', classStr: 'II, B', status: 'Inactive', imageUrl: '/assets/img/students/student-04.jpg' },
];

export default function StudentGridPage() {
  return (
    <>
      <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
        <div className="my-auto mb-2">
          <h3 className="page-title mb-1">Students</h3>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <Link href="/">Dashboard</Link>
              </li>
              <li className="breadcrumb-item">Peoples</li>
              <li className="breadcrumb-item active" aria-current="page">Students Grid</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <div className="mb-2">
            <button className="btn btn-primary d-flex align-items-center">
              <i className="ti ti-square-rounded-plus me-2" /> Add Student
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-3 border rounded-1 d-flex align-items-center justify-content-between flex-wrap mb-4 pb-0">
        <h4 className="mb-3">Students Grid</h4>
        <div className="d-flex align-items-center flex-wrap">
          <div className="dropdown mb-3 me-2">
            <button className="btn btn-outline-light bg-white dropdown-toggle" data-bs-toggle="dropdown">
              <i className="ti ti-filter me-2" /> Filter
            </button>
            <div className="dropdown-menu drop-width p-3">
              <p className="text-muted mb-0">Filter coming soon...</p>
            </div>
          </div>
          <div className="d-flex align-items-center bg-white border rounded-2 p-1 mb-3 me-2">
            <button className="btn btn-icon btn-sm me-1 bg-light primary-hover">
              <i className="ti ti-list-tree" />
            </button>
            <button className="active btn btn-icon btn-sm primary-hover">
              <i className="ti ti-grid-dots" />
            </button>
          </div>
        </div>
      </div>

      <div className="row">
        {mockStudents.map((student) => (
          <div className="col-xxl-3 col-xl-4 col-md-6 d-flex" key={student.id}>
            <div className="card flex-fill">
              <div className="card-header d-flex align-items-center justify-content-between">
                <Link href="#" className="link-primary">{student.id}</Link>
                <div className="d-flex align-items-center">
                  <span className={`badge ${student.status === 'Active' ? 'badge-soft-success' : 'badge-soft-danger'} d-inline-flex align-items-center me-1`}>
                    <i className="ti ti-circle-filled fs-5 me-1" />
                    {student.status}
                  </span>
                  <div className="dropdown">
                    <button className="btn btn-white btn-icon btn-sm d-flex align-items-center justify-content-center rounded-circle p-0" data-bs-toggle="dropdown">
                      <i className="ti ti-dots-vertical fs-14" />
                    </button>
                    <ul className="dropdown-menu dropdown-menu-right p-3">
                      <li>
                        <Link className="dropdown-item rounded-1" href="#">
                          <i className="ti ti-menu me-2" /> View Student
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item rounded-1" href="#">
                          <i className="ti ti-edit-circle me-2" /> Edit
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item rounded-1" href="#">
                          <i className="ti ti-trash-x me-2" /> Delete
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="card-body">
                <div className="bg-light-300 rounded-2 p-3 mb-3">
                  <div className="d-flex align-items-center">
                    <Link href="#" className="avatar avatar-lg flex-shrink-0">
                      <img src={student.imageUrl} className="img-fluid rounded-circle" alt="img" />
                    </Link>
                    <div className="ms-2">
                      <h5 className="mb-0">
                        <Link href="#">{student.name}</Link>
                      </h5>
                      <p>{student.classStr}</p>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-between gx-2">
                  <div>
                    <p className="mb-0">Roll No</p>
                    <p className="text-dark">{student.rollNo}</p>
                  </div>
                  <div>
                    <p className="mb-0">Gender</p>
                    <p className="text-dark">{student.gender}</p>
                  </div>
                  <div>
                    <p className="mb-0">Joined On</p>
                    <p className="text-dark">{student.joinedOn}</p>
                  </div>
                </div>
              </div>
              <div className="card-footer d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <Link href="#" className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-2">
                    <i className="ti ti-brand-hipchat" />
                  </Link>
                  <Link href="#" className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-2">
                    <i className="ti ti-phone" />
                  </Link>
                  <Link href="#" className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-3">
                    <i className="ti ti-mail" />
                  </Link>
                </div>
                <button className="btn btn-light btn-sm fw-semibold">Add Fees</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
