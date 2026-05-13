



export default function ScheduleCard({ date, schedules }: ScheduleCardProps) {
  return (
    <div className="card flex-fill">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h4 className="card-title">Today’s Schedule</h4>
        <div className="d-inline-flex align-items-center class-datepick">
          <span className="icon"><i className="ti ti-chevron-left me-2"></i></span>
          <input type="text" className="form-control datetimepicker border-0" placeholder={date} defaultValue={date} />
          <span className="icon"><i className="ti ti-chevron-right"></i></span>
        </div>
      </div>
      <div className="card-body">
        {schedules.map((schedule, i) => (
          <div className={`card ${i === schedules.length - 1 ? 'mb-0' : 'mb-3'}`} key={i}>
            <div className="d-flex align-items-center justify-content-between flex-wrap p-3 pb-1">
              <div className="d-flex align-items-center flex-wrap mb-2">
                <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                  <img src={schedule.instructorImage} alt="Profile" />
                </span>
                <div>
                  <h6 className={`mb-1 ${schedule.status === 'Completed' ? 'text-decoration-line-through' : ''}`}>{schedule.type}</h6>
                  <span><i className="ti ti-clock me-2"></i>{schedule.time}</span>
                </div>
              </div>
              <span className={`badge shadow-none mb-2 ${schedule.status === 'Completed' ? 'badge-soft-success' : schedule.status === 'Inprogress' ? 'badge-soft-warning' : 'badge-soft-secondary'}`}>
                <i className="ti ti-circle-filled fs-8 me-1"></i>{schedule.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
