

export default function WelcomeCard({ title, subtitle = "Have a Good day at work" }: WelcomeCardProps) {
  return (
    <div className="row">
      <div className="col-md-12">
        <div className="card bg-dark">
          <div className="overlay-img">
            <img loading="lazy" src="/assets/img/bg/shape-04.png" alt="img" className="img-fluid shape-01" />
            <img loading="lazy" src="/assets/img/bg/shape-01.png" alt="img" className="img-fluid shape-02" />
            <img loading="lazy" src="/assets/img/bg/shape-02.png" alt="img" className="img-fluid shape-03" />
            <img loading="lazy" src="/assets/img/bg/shape-03.png" alt="img" className="img-fluid shape-04" />
          </div>
          <div className="card-body">
            <div className="d-flex align-items-xl-center justify-content-xl-between flex-xl-row flex-column">
              <div className="mb-3 mb-xl-0">
                <div className="d-flex align-items-center flex-wrap mb-2">
                  <h1 className="text-white me-2">{title}</h1>
                </div>
                <p className="text-white">{subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
