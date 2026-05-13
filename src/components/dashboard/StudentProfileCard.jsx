

export default function StudentProfileCard({ name, enrollment, rollNo, id, imageUrl, status }: StudentProfileProps) {
  return (
    <div className="card bg-dark position-relative">
      <div className="card-body">
        <div className="d-flex align-items-center row-gap-3 mb-3">
          <div className="avatar avatar-xxl rounded flex-shrink-0 me-3">
            <img src={imageUrl} alt="Profile" />
          </div>
          <div className="d-block">
            <span className="badge bg-transparent-primary text-primary mb-1">{id}</span>
            <h3 className="text-truncate text-white mb-1">{name}</h3>
            <div className="d-flex align-items-center flex-wrap row-gap-2 text-gray-2">
              <span className="border-end me-2 pe-2">Enrollment : {enrollment}</span>
              <span>Roll No : {rollNo}</span>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-between profile-footer flex-wrap row-gap-3 pt-4">
          <div className="d-flex align-items-center">
            <h6 className="text-white">Status</h6>
            <span className="badge bg-success d-inline-flex align-items-center ms-2"><i className="ti ti-circle-filled fs-5 me-1"></i>{status}</span>
          </div>
          <a href="#" className="btn btn-primary">Edit Profile</a>
        </div>
        <div className="student-card-bg">
          <img loading="lazy" src="/assets/img/bg/circle-shape.png" alt="Bg" />
          <img loading="lazy" src="/assets/img/bg/shape-02.png" alt="Bg" />
          <img loading="lazy" src="/assets/img/bg/shape-04.png" alt="Bg" />
          <img loading="lazy" src="/assets/img/bg/blue-polygon.png" alt="Bg" />
        </div>
      </div>
    </div>
  );
}
