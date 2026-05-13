"use client";
import { useEffect, useRef } from "react";
import { useAuthStore } from "@/store/authStore";
import Link from "next/link";

export default function AdminDashboardPage() {
  const { user } = useAuthStore();

  useEffect(() => {
    const $ = window.$;
    const ApexCharts = window.ApexCharts;
    if (!$ || !ApexCharts) return;

    const initChart = (id, options) => {
      const el = document.querySelector(id);
      if (el) {
        el.innerHTML = "";
        const chart = new ApexCharts(el, options);
        chart.render();
        return chart;
      }
      return null;
    };

    // --- CHART CONFIGURATIONS ---

    // Donut Charts (Attendance, Student/Staff)
    const donutOptions = (series, labels, colors) => ({
      chart: { height: 260, type: "donut", toolbar: { show: false } },
      colors: colors || ["#3D5EE1", "#6FCCD8"],
      series,
      labels: labels,
      legend: { show: false },
      responsive: [
        {
          breakpoint: 480,
          options: { chart: { height: 180 }, legend: { position: "bottom" } },
        },
      ],
    });

    initChart(
      "#student-chart",
      donutOptions([3610, 44], ["Present", "Absent"]),
    );
    initChart("#teacher-chart", donutOptions([346, 54], ["Present", "Absent"]));
    initChart("#staff-chart", donutOptions([620, 80], ["Present", "Absent"]));

    initChart("#attendance_chart", {
      chart: { height: 255, type: "donut", toolbar: { show: false } },
      series: [60, 5, 15, 20],
      labels: ["Present", "Late", "Half Day", "Absent"],
      colors: ["#1ABE17", "#1170E4", "#E9EDF4", "#E82646"],
      dataLabels: { enabled: false },
      legend: { position: "bottom" },
    });

    initChart("#attendance_chart2", {
      chart: { height: 290, type: "donut", toolbar: { show: false } },
      series: [60, 5, 15, 20],
      labels: ["Present", "Late", "Half Day", "Absent"],
      colors: ["#1ABE17", "#1170E4", "#E9EDF4", "#E82646"],
      dataLabels: { enabled: false },
      legend: { position: "left" },
    });

    // Performance Area Chart (Trainee/Student)
    initChart("#performance_chart", {
      chart: { type: "area", height: 355, toolbar: { show: false } },
      series: [
        { name: "Avg. Exam Score", data: [75, 68, 65, 68, 75] },
        { name: "Avg. Attendance", data: [85, 78, 75, 78, 85] },
      ],
      xaxis: {
        categories: ["Quarter 1", "Quarter 2", "Half yearly", "Model", "Final"],
      },
      colors: ["#3D5EE1", "#6FCCD8"],
      stroke: { curve: "smooth" },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.9,
          stops: [0, 90, 100],
        },
      },
      legend: { position: "bottom" },
    });

    // Exam Result Bar Chart
    initChart("#exam-result-chart", {
      chart: { type: "bar", height: 310, toolbar: { show: false } },
      series: [{ name: "Marks", data: [100, 92, 90, 82, 90] }],
      xaxis: { categories: ["Mat", "Phy", "Che", "Eng", "Sci"] },
      plotOptions: { bar: { distributed: true, columnWidth: "50%" } },
      colors: ["#3D5EE1", "#6FCCD8", "#3D5EE1", "#3D5EE1", "#3D5EE1"],
      dataLabels: {
        enabled: true,
        formatter: (val) => val + "%",
        offsetY: -20,
      },
      legend: { show: false },
    });

    // Fees Collection / Statistic
    initChart("#fees-chart", {
      series: [
        { name: "Collected Fee", data: [30, 40, 38, 40, 38, 30, 35, 38, 40] },
        { name: "Total Fee", data: [45, 50, 48, 50, 48, 40, 40, 50, 55] },
      ],
      colors: ["#3D5EE1", "#E9EDF4"],
      chart: {
        type: "bar",
        height: 275,
        stacked: true,
        toolbar: { show: false },
      },
      plotOptions: { bar: { horizontal: false, columnWidth: "50%" } },
      xaxis: {
        categories: ["Q1", "Q2", "Q3", "Q4", "Q5", "Q6", "Q7", "Q8", "Q9"],
      },
      legend: { position: "top", horizontalAlign: "left" },
    });

    initChart("#statistic_chart", {
      chart: { type: "line", height: 345, toolbar: { show: false } },
      series: [
        {
          name: "Avg. Exam Score",
          data: [0, 32, 40, 50, 60, 52, 50, 44, 40, 60, 75, 70],
        },
        {
          name: "Avg. Attendance",
          data: [0, 35, 43, 34, 30, 28, 25, 50, 60, 75, 77, 80],
        },
      ],
      xaxis: {
        categories: [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ],
      },
      colors: ["#3D5EE1", "#6FCCD8"],
      legend: { position: "top", horizontalAlign: "left" },
    });

    initChart("#class-chart", {
      chart: { height: 130, type: "donut", sparkline: { enabled: true } },
      colors: ["#3D5EE1", "#EAB300", "#E82646"],
      series: [45, 11, 2],
      labels: ["Good", "Average", "Below Average"],
    });

    initChart("#plan_chart", {
      chart: { height: 90, type: "donut", sparkline: { enabled: true } },
      series: [95, 5],
      labels: ["Completed", "Pending"],
      colors: ["#3D5EE1", "#E82646"],
    });

    // Earnings/Expenses Sparklines
    const sparklineOptions = (color, data) => ({
      chart: { height: 90, type: "area", sparkline: { enabled: true } },
      colors: [color],
      stroke: { curve: "straight" },
      series: [{ name: "Data", data: data }],
    });

    initChart(
      "#total-earning",
      sparklineOptions("#3D5EE1", [50, 60, 40, 50, 45, 55, 50]),
    );
    initChart(
      "#total-expenses",
      sparklineOptions("#E82646", [40, 20, 60, 55, 50, 55, 40]),
    );

    // --- OWL CAROUSEL INITIALIZATION ---
    if ($.fn.owlCarousel) {
      $(".teachers-profile-slider").owlCarousel({
        items: 5,
        loop: true,
        margin: 15,
        nav: true,
        dots: false,
        smartSpeed: 1000,
        navText: [
          '<i class="fas fa-chevron-left"></i>',
          '<i class="fas fa-chevron-right"></i>',
        ],
        responsive: { 0: { items: 1 }, 768: { items: 3 }, 1200: { items: 5 } },
      });
      $(".link-slider").owlCarousel({
        items: 3,
        loop: true,
        margin: 24,
        nav: true,
        dots: false,
        smartSpeed: 1000,
        responsive: {
          0: { items: 1 },
          576: { items: 2 },
          768: { items: 3 },
          1200: { items: 3 },
          1400: { items: 2 },
          1500: { items: 3 },
        },
      });
      $(".student-slider").owlCarousel({
        loop: true,
        margin: 24,
        nav: true,
        dots: false,
        smartSpeed: 1000,
        navText: [
          '<i class="fas fa-chevron-left"></i>',
          '<i class="fas fa-chevron-right"></i>',
        ],
        responsive: { 0: { items: 1 } },
      });
    }

    try {
      if ($.fn.DataTable && $.fn.DataTable.isDataTable(".datatable")) {
        $(".datatable").DataTable().destroy();
      }
    } catch (e) {}
  }, []);

  return (
    <>
      {/*  Page Header  */}
      <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
        <div className="my-auto mb-2">
          <h3 className="page-title mb-1">Dashboard</h3>
          <nav>
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a href="#!">Dashboard</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Dashboard
              </li>
            </ol>
          </nav>
        </div>
        <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
          <div className="mb-2">
            <a
              href="#!"
              className="btn btn-primary d-flex align-items-center me-3"
            >
              <i className="ti ti-square-rounded-plus me-2"></i>Add New Student
            </a>
          </div>
          <div className="mb-2">
            <a href="#!" className="btn btn-light d-flex align-items-center">
              Fees Details
            </a>
          </div>
        </div>
      </div>
      {/*  /Page Header  */}

      <div className="row">
        <div className="col-md-12">
          {/*  Dashboard Content  */}
          <div className="card bg-dark">
            <div className="overlay-img">
              <img
                loading="lazy"
                src="/assets/img/bg/shape-04.png"
                alt="img"
                className="img-fluid shape-01"
              />
              <img
                loading="lazy"
                src="/assets/img/bg/shape-01.png"
                alt="img"
                className="img-fluid shape-02"
              />
              <img
                loading="lazy"
                src="/assets/img/bg/shape-02.png"
                alt="img"
                className="img-fluid shape-03"
              />
              <img
                loading="lazy"
                src="/assets/img/bg/shape-03.png"
                alt="img"
                className="img-fluid shape-04"
              />
            </div>
            <div className="card-body">
              <div className="d-flex align-items-xl-center justify-content-xl-between flex-xl-row flex-column">
                <div className="mb-3 mb-xl-0">
                  <div className="d-flex align-items-center flex-wrap mb-2">
                    <h1 className="text-white me-2">
                      Welcome Back, Mr. Sadhukhan
                    </h1>
                    <a
                      href="#!"
                      className="avatar avatar-sm img-rounded bg-gray-800 dark-hover"
                    >
                      <i className="ti ti-edit text-white"></i>
                    </a>
                  </div>
                  <p className="text-white">Have a Good day at work</p>
                </div>
                <p className="text-white">
                  <i className="ti ti-refresh me-1"></i>Updated Recently on 05
                  Feb 2026
                </p>
              </div>
            </div>
          </div>
          {/*  /Dashboard Content  */}
        </div>
      </div>

      <div className="row">
        {/*  Total Students  */}
        <div className="col-xxl-3 col-sm-6 d-flex">
          <div className="card flex-fill animate-card border-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="avatar avatar-xl bg-danger-transparent me-2 p-1">
                  <img
                    loading="lazy"
                    src="/assets/img/icons/student.svg"
                    alt="img"
                  />
                </div>
                <div className="overflow-hidden flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2 className="counter">3654</h2>
                    <span className="badge bg-danger">1.2%</span>
                  </div>
                  <p>Total Students</p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                <p className="mb-0">
                  Active : <span className="text-dark fw-semibold">3643</span>
                </p>
                <span className="text-light">|</span>
                <p>
                  Inactive : <span className="text-dark fw-semibold">11</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/*  /Total Students  */}

        {/*  Total Teachers  */}
        <div className="col-xxl-3 col-sm-6 d-flex">
          <div className="card flex-fill animate-card border-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="avatar avatar-xl me-2 bg-secondary-transparent p-1">
                  <img
                    loading="lazy"
                    src="/assets/img/icons/teacher.svg"
                    alt="img"
                  />
                </div>
                <div className="overflow-hidden flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2 className="counter">284</h2>
                    <span className="badge bg-skyblue">1.2%</span>
                  </div>
                  <p>Total Teachers</p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                <p className="mb-0">
                  Active : <span className="text-dark fw-semibold">254</span>
                </p>
                <span className="text-light">|</span>
                <p>
                  Inactive : <span className="text-dark fw-semibold">30</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/*  /Total Teachers  */}

        {/*  Total Staff  */}
        <div className="col-xxl-3 col-sm-6 d-flex">
          <div className="card flex-fill animate-card border-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="avatar avatar-xl me-2 bg-warning-transparent p-1">
                  <img
                    loading="lazy"
                    src="/assets/img/icons/staff.svg"
                    alt="img"
                  />
                </div>
                <div className="overflow-hidden flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2 className="counter">162</h2>
                    <span className="badge bg-warning">1.2%</span>
                  </div>
                  <p>Total Staff</p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                <p className="mb-0">
                  Active : <span className="text-dark fw-semibold">161</span>
                </p>
                <span className="text-light">|</span>
                <p>
                  Inactive : <span className="text-dark fw-semibold">02</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/*  /Total Staff  */}

        {/*  Total Subjects  */}
        <div className="col-xxl-3 col-sm-6 d-flex">
          <div className="card flex-fill animate-card border-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="avatar avatar-xl me-2 bg-success-transparent p-1">
                  <img
                    loading="lazy"
                    src="/assets/img/icons/subject.svg"
                    alt="img"
                  />
                </div>
                <div className="overflow-hidden flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2 className="counter">82</h2>
                    <span className="badge bg-success">1.2%</span>
                  </div>
                  <p>Total Subjects</p>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between border-top mt-3 pt-3">
                <p className="mb-0">
                  Active : <span className="text-dark fw-semibold">81</span>
                </p>
                <span className="text-light">|</span>
                <p>
                  Inactive : <span className="text-dark fw-semibold">01</span>
                </p>
              </div>
            </div>
          </div>
        </div>
        {/*  /Total Subjects  */}
      </div>

      <div className="row">
        {/*  Schedules  */}
        <div className="col-xxl-4 col-xl-6 col-md-12 d-flex">
          <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
              <div>
                <h4 className="card-title">Schedules</h4>
              </div>
              <a
                href="#"
                className="link-primary fw-medium me-2"
                data-bs-toggle="modal"
                data-bs-target="#add_event"
              >
                <i className="ti ti-square-plus me-1"></i>Add New
              </a>
            </div>
            <div className="card-body">
              <div className="datepic mb-4"></div>
              <h5 className="mb-3">Upcoming Events</h5>
              <div className="event-wrapper event-scroll">
                {/*  Event Item  */}
                <div className="border-start border-skyblue border-3 shadow-sm p-3 mb-3">
                  <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <span className="avatar p-1 me-2 bg-teal-transparent flex-shrink-0">
                      <i className="ti ti-user-edit text-info fs-20"></i>
                    </span>
                    <div className="flex-fill">
                      <h6 className="mb-1">Parents, Teacher Meet</h6>
                      <p className="d-flex align-items-center">
                        <i className="ti ti-calendar me-1"></i>15 July 2024
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <p className="mb-0">
                      <i className="ti ti-clock me-1"></i>09:10AM - 10:50PM
                    </p>
                    <div className="avatar-list-stacked avatar-group-sm">
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-01.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-07.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-02.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                    </div>
                  </div>
                </div>
                {/*  /Event Item  */}

                {/*  Event Item  */}
                <div className="border-start border-info border-3 shadow-sm p-3 mb-3">
                  <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <span className="avatar p-1 me-2 bg-info-transparent flex-shrink-0">
                      <i className="ti ti-user-edit fs-20"></i>
                    </span>
                    <div className="flex-fill">
                      <h6 className="mb-1">Parents, Teacher Meet</h6>
                      <p className="d-flex align-items-center">
                        <i className="ti ti-calendar me-1"></i>15 July 2024
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <p className="mb-0">
                      <i className="ti ti-clock me-1"></i>09:10AM - 10:50PM
                    </p>
                    <div className="avatar-list-stacked avatar-group-sm">
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-05.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-06.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-07.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                    </div>
                  </div>
                </div>
                {/*  /Event Item  */}

                {/*  Event Item  */}
                <div className="border-start border-danger border-3 shadow-sm p-3 mb-3">
                  <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                    <span className="avatar p-1 me-2 bg-danger-transparent flex-shrink-0">
                      <i className="ti ti-vacuum-cleaner fs-24"></i>
                    </span>
                    <div className="flex-fill">
                      <h6 className="mb-1">Vacation Meeting</h6>
                      <p className="d-flex align-items-center">
                        <i className="ti ti-calendar me-1"></i>07 July 2024 - 07
                        July 2024
                      </p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <p className="mb-0">
                      <i className="ti ti-clock me-1"></i>09:10 AM - 10:50 PM
                    </p>
                    <div className="avatar-list-stacked avatar-group-sm">
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-11.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                      <span className="avatar border-0">
                        <img
                          loading="lazy"
                          src="/assets/img/parents/parent-13.jpg"
                          className="rounded-circle"
                          alt="img"
                        />
                      </span>
                    </div>
                  </div>
                </div>
                {/*  /Event Item  */}
              </div>
            </div>
          </div>
        </div>
        {/*  /Schedules  */}

        {/*  Attendance  */}
        <div className="col-xxl-4 col-xl-6 col-md-12 d-flex flex-column">
          <div className="card">
            <div className="card-header d-flex align-items-center justify-content-between">
              <h4 className="card-title">Attendance</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-calendar-due me-1"></i>Today
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Week
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div className="list-tab mb-4">
                <ul className="nav" role="tablist">
                  <li>
                    <a
                      href="#"
                      className="active"
                      data-bs-toggle="tab"
                      data-bs-target="#students"
                      role="tab"
                      aria-selected="true"
                    >
                      Students
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      data-bs-toggle="tab"
                      role="tab"
                      aria-selected="false"
                      tabIndex={-1}
                      data-bs-target="#teachers"
                    >
                      Teachers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      data-bs-toggle="tab"
                      role="tab"
                      aria-selected="false"
                      tabIndex={-1}
                      data-bs-target="#staff"
                    >
                      Staff
                    </a>
                  </li>
                </ul>
              </div>
              <div className="tab-content">
                <div
                  className="tab-pane fade active show"
                  id="students"
                  role="tabpanel"
                >
                  <div className="row gx-3">
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>28</h5>
                          <p className="fs-12">Emergency</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>01</h5>
                          <p className="fs-12">Absent</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>01</h5>
                          <p className="fs-12">Late</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div id="student-chart" className="mb-4"></div>
                    <a href="#!" className="btn btn-light">
                      <i className="ti ti-calendar-share me-1"></i>View All
                    </a>
                  </div>
                </div>
                <div className="tab-pane fade" id="teachers" role="tabpanel">
                  <div className="row gx-3">
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>30</h5>
                          <p className="fs-12">Emergency</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>03</h5>
                          <p className="fs-12">Absent</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>03</h5>
                          <p className="fs-12">Late</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div id="teacher-chart" className="mb-4"></div>
                    <a href="#!" className="btn btn-light">
                      <i className="ti ti-calendar-share me-1"></i>View All
                    </a>
                  </div>
                </div>
                <div className="tab-pane fade" id="staff" role="tabpanel">
                  <div className="row gx-3">
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>45</h5>
                          <p className="fs-12">Emergency</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>01</h5>
                          <p className="fs-12">Absent</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-4">
                      <div className="card bg-light-300 shadow-none border-0">
                        <div className="card-body p-3 text-center">
                          <h5>10</h5>
                          <p className="fs-12">Late</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div id="staff-chart" className="mb-4"></div>
                    <a href="#!" className="btn btn-light">
                      <i className="ti ti-calendar-share me-1"></i>View All
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row flex-fill">
            {/*  Best Performer  */}
            <div className="col-sm-6 d-flex flex-column">
              <div className="bg-success-800 p-3 br-5 text-center flex-fill mb-4 pb-0  owl-height bg-01">
                <div className="owl-carousel student-slider h-100">
                  <div className="item h-100">
                    <div className="d-flex justify-content-between flex-column h-100">
                      <div>
                        <h5 className="mb-3 text-white">Best Performer</h5>
                        <h4 className="mb-1 text-white">Rubell</h4>
                        <p className="text-light">Physics Teacher</p>
                      </div>
                      <img
                        loading="lazy"
                        src="/assets/img/performer/performer-01.png"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="item h-100">
                    <div className="d-flex justify-content-between flex-column h-100">
                      <div>
                        <h5 className="mb-3 text-white">Best Performer</h5>
                        <h4 className="mb-1 text-white">George Odell</h4>
                        <p className="text-light">English Teacher</p>
                      </div>
                      <img
                        loading="lazy"
                        src="/assets/img/performer/performer-02.png"
                        alt="img"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*  /Best Performer  */}

            {/*  Star Students  */}
            <div className="col-sm-6 d-flex flex-column">
              <div className="bg-info p-3 br-5 text-center flex-fill mb-4 pb-0 owl-height bg-02">
                <div className="owl-carousel teacher-slider h-100">
                  <div className="item h-100">
                    <div className="d-flex justify-content-between flex-column h-100">
                      <div>
                        <h5 className="mb-3 text-white">Star Students</h5>
                        <h4 className="mb-1 text-white">Tenesa</h4>
                        <p className="text-light">XII, A</p>
                      </div>
                      <img
                        loading="lazy"
                        src="/assets/img/performer/student-performer-01.png"
                        alt="img"
                      />
                    </div>
                  </div>
                  <div className="item h-100">
                    <div className="d-flex justify-content-between flex-column h-100">
                      <div>
                        <h5 className="mb-3 text-white">Star Students</h5>
                        <h4 className="mb-1 text-white">Michael </h4>
                        <p>XII, B</p>
                      </div>
                      <img
                        loading="lazy"
                        src="/assets/img/performer/student-performer-02.png"
                        alt="img"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*  /Star Students  */}
          </div>
        </div>
        {/*  /Attendance  */}

        <div className="col-xxl-4 col-md-12 d-flex flex-column">
          {/*  Quick Links  */}
          <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
              <h4 className="card-title">Quick Links</h4>
            </div>
            <div className="card-body pb-1">
              <div className="owl-carousel link-slider">
                <div className="item">
                  <a
                    href="#!"
                    className="d-block bg-success-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-success rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-success rounded-circle">
                        <i className="ti ti-calendar"></i>
                      </span>
                    </div>
                    <p className="text-dark">Calendar</p>
                  </a>
                  <a
                    href="#!"
                    className="d-block bg-secondary-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-secondary rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-secondary rounded-circle">
                        <i className="ti ti-license"></i>
                      </span>
                    </div>
                    <p className="text-dark">Fees</p>
                  </a>
                </div>
                <div className="item">
                  <a
                    href="#!"
                    className="d-block bg-primary-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-primary rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-primary rounded-circle">
                        <i className="ti ti-hexagonal-prism"></i>
                      </span>
                    </div>
                    <p className="text-dark">Exam Result</p>
                  </a>
                  <a
                    href="#!"
                    className="d-block bg-danger-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-danger rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-danger rounded-circle">
                        <i className="ti ti-report-money"></i>
                      </span>
                    </div>
                    <p className="text-dark">Home Works</p>
                  </a>
                </div>
                <div className="item">
                  <a
                    href="#!"
                    className="d-block bg-warning-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-warning rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-warning rounded-circle">
                        <i className="ti ti-calendar-share"></i>
                      </span>
                    </div>
                    <p className="text-dark">Attendance</p>
                  </a>
                  <a
                    href="#!"
                    className="d-block bg-skyblue-transparent ronded p-2 text-center mb-3 class-hover"
                  >
                    <div className="avatar avatar-lg border p-1 border-skyblue rounded-circle mb-2">
                      <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-skyblue rounded-circle">
                        <i className="ti ti-file-pencil"></i>
                      </span>
                    </div>
                    <p className="text-dark">Reports</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/*  /Quick Links  */}

          {/*  Class Routine  */}
          <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
              <h4 className="card-title">Class Routine</h4>
              <a
                href="#"
                className="link-primary fw-medium"
                data-bs-toggle="modal"
                data-bs-target="#add_class_routine"
              >
                <i className="ti ti-square-plus me-1"></i>Add New
              </a>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-center rounded border p-3 mb-3">
                <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/teachers/teacher-01.jpg"
                    className="rounded"
                    alt="Profile"
                  />
                </span>
                <div className="w-100">
                  <p className="mb-1">Oct 2024</p>
                  <div className="progress progress-xs  flex-grow-1 mb-1">
                    <div
                      className="progress-bar progress-bar-striped progress-bar-animated bg-primary rounded"
                      role="progressbar"
                      style={{ width: "80%" }}
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center rounded border p-3 mb-3">
                <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/teachers/teacher-02.jpg"
                    className="rounded"
                    alt="Profile"
                  />
                </span>
                <div className="w-100">
                  <p className="mb-1">Nov 2024</p>
                  <div className="progress progress-xs  flex-grow-1 mb-1">
                    <div
                      className="progress-bar progress-bar-striped progress-bar-animated bg-warning rounded"
                      role="progressbar"
                      style={{ width: "80%" }}
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center rounded border p-3 mb-0">
                <span className="avatar avatar-md flex-shrink-0 border rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/teachers/teacher-03.jpg"
                    className="rounded"
                    alt="Profile"
                  />
                </span>
                <div className="w-100">
                  <p className="mb-1">Oct 2024</p>
                  <div className="progress progress-xs  flex-grow-1 mb-1">
                    <div
                      className="progress-bar progress-bar-striped progress-bar-animated bg-success rounded"
                      role="progressbar"
                      style={{ width: "80%" }}
                      aria-valuenow="80"
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*  /Class Routine  */}

          {/*  Class Wise Performance  */}
          <div className="card flex-fill">
            <div className="card-header d-flex align-items-center justify-content-between">
              <h4 className="card-title">Performance</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-school-bell  me-2"></i>Class II
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class I
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class II
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class III
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class IV
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div className="d-md-flex align-items-center justify-content-between">
                <div className="me-md-3 mb-3 mb-md-0 w-100">
                  <div className="border border-dashed p-3 rounded d-flex align-items-center justify-content-between mb-1">
                    <p className="mb-0 me-2">
                      <i className="ti ti-arrow-badge-down-filled me-2 text-primary"></i>
                      Top
                    </p>
                    <h5>45</h5>
                  </div>
                  <div className="border border-dashed p-3 rounde d-flex align-items-center justify-content-between mb-1">
                    <p className="mb-0 me-2">
                      <i className="ti ti-arrow-badge-down-filled me-2 text-warning"></i>
                      Average
                    </p>
                    <h5>11</h5>
                  </div>
                  <div className="border border-dashed p-3 rounded d-flex align-items-center justify-content-between mb-0">
                    <p className="mb-0 me-2">
                      <i className="ti ti-arrow-badge-down-filled me-2 text-danger"></i>
                      Below Avg
                    </p>
                    <h5>02</h5>
                  </div>
                </div>
                <div
                  id="class-chart"
                  className="text-center text-md-left"
                ></div>
              </div>
            </div>
          </div>
          {/*  /Class Wise Performance  */}
        </div>
      </div>

      <div className="row">
        {/*  Fees Collection  */}
        <div className="col-xxl-8 col-xl-6 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Fees Collection</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-calendar  me-2"></i>Last 8 Quater
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Month
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Year
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last 12 Quater
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last 16 Quater
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body pb-0">
              <div id="fees-chart"></div>
            </div>
          </div>
        </div>
        {/*  /Fees Collection  */}

        {/*  Leave Requests  */}
        <div className="col-xxl-4 col-xl-6 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Leave Requests</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-calendar-due me-1"></i>Today
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Week
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div className="card mb-2">
                <div className="card-body p-3">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <a
                        href="javascript:void(0);"
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <img
                          loading="lazy"
                          src="/assets/img/profiles/avatar-14.jpg"
                          alt="student"
                        />
                      </a>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          <a href="javascript:void(0);">James</a>
                          <span className="badge badge-soft-danger ms-1">
                            Emergency
                          </span>
                        </h6>
                        <p className="text-truncate">Physics Teacher</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <a
                        href="#"
                        className="avatar avatar-xs p-0 btn btn-success me-1"
                      >
                        <i className="ti ti-checks"></i>
                      </a>
                      <a
                        href="#"
                        className="avatar avatar-xs p-0 btn btn-danger"
                      >
                        <i className="ti ti-x"></i>
                      </a>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-top pt-3">
                    <p className="mb-0">
                      Leave : <span className="fw-semibold">12 -13 May</span>
                    </p>
                    <p>
                      Apply on : <span className="fw-semibold">12 May</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="card mb-0">
                <div className="card-body p-3">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <a
                        href="javascript:void(0);"
                        className="avatar avatar-lg flex-shrink-0 me-2"
                      >
                        <img
                          loading="lazy"
                          src="/assets/img/profiles/avatar-19.jpg"
                          alt="student"
                        />
                      </a>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate ">
                          <a href="javascript:void(0);">Ramien</a>
                          <span className="badge badge-soft-warning ms-1">
                            Casual
                          </span>
                        </h6>
                        <p className="text-truncate">Accountant</p>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <a
                        href="#"
                        className="avatar avatar-xs p-0 btn btn-success me-1"
                      >
                        <i className="ti ti-checks"></i>
                      </a>
                      <a
                        href="#"
                        className="avatar avatar-xs p-0 btn btn-danger"
                      >
                        <i className="ti ti-x"></i>
                      </a>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-top pt-3">
                    <p className="mb-0">
                      Leave : <span className="fw-semibold">12 -13 May</span>
                    </p>
                    <p>
                      Apply on : <span className="fw-semibold">11 May</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*  /Leave Requests  */}
      </div>

      <div className="row">
        {/*  Links  */}
        <div className="col-xl-3 col-md-6 d-flex">
          <a
            href="#!"
            className="card bg-warning-transparent border border-5 border-white animate-card flex-fill"
          >
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <span className="avatar avatar-lg bg-warning rounded flex-shrink-0 me-2">
                    <i className="ti ti-calendar-share fs-24"></i>
                  </span>
                  <div className="overflow-hidden">
                    <h6 className="fw-semibold text-default">
                      View Attendance
                    </h6>
                  </div>
                </div>
                <span className="btn btn-white warning-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                  <i className="ti ti-chevron-right fs-14"></i>
                </span>
              </div>
            </div>
          </a>
        </div>
        {/*  /Links  */}

        {/*  Links  */}
        <div className="col-xl-3 col-md-6 d-flex">
          <a
            href="#!"
            className="card bg-success-transparent border border-5 border-white animate-card flex-fill "
          >
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <span className="avatar avatar-lg bg-success rounded flex-shrink-0 me-2">
                    <i className="ti ti-speakerphone fs-24"></i>
                  </span>
                  <div className="overflow-hidden">
                    <h6 className="fw-semibold text-default">New Events</h6>
                  </div>
                </div>
                <span className="btn btn-white success-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                  <i className="ti ti-chevron-right fs-14"></i>
                </span>
              </div>
            </div>
          </a>
        </div>
        {/*  /Links  */}

        {/*  Links  */}
        <div className="col-xl-3 col-md-6 d-flex">
          <a
            href="#!"
            className="card bg-danger-transparent border border-5 border-white animate-card flex-fill"
          >
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <span className="avatar avatar-lg bg-danger rounded flex-shrink-0 me-2">
                    <i className="ti ti-sphere fs-24"></i>
                  </span>
                  <div className="overflow-hidden">
                    <h6 className="fw-semibold text-default">
                      Membership Plans
                    </h6>
                  </div>
                </div>
                <span className="btn btn-white avatar avatar-sm p-0 flex-shrink-0 rounded-circle danger-btn-hover">
                  <i className="ti ti-chevron-right fs-14"></i>
                </span>
              </div>
            </div>
          </a>
        </div>
        {/*  /Links  */}

        {/*  Links  */}
        <div className="col-xl-3 col-md-6 d-flex">
          <a
            href="#!"
            className="card bg-secondary-transparent border border-5 border-white animate-card flex-fill"
          >
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <span className="avatar avatar-lg bg-secondary rounded flex-shrink-0 me-2">
                    <i className="ti ti-moneybag fs-24"></i>
                  </span>
                  <div className="overflow-hidden">
                    <h6 className="fw-semibold text-default">
                      Finance & Accounts
                    </h6>
                  </div>
                </div>
                <span className="btn btn-white secondary-btn-hover avatar avatar-sm p-0 flex-shrink-0 rounded-circle">
                  <i className="ti ti-chevron-right fs-14"></i>
                </span>
              </div>
            </div>
          </a>
        </div>
        {/*  /Links  */}
      </div>
      <div className="row">
        {/*  Total Earnings  */}
        <div className="col-xxl-4 col-xl-6 d-flex flex-column">
          <div className="card flex-fill">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="mb-1">Total Earnings</h6>
                  <h2>₹64,522,24</h2>
                </div>
                <span className="avatar avatar-lg bg-primary">
                  <i className="ti ti-user-dollar"></i>
                </span>
              </div>
            </div>
            <div id="total-earning"></div>
          </div>
          <div className="card flex-fill">
            <div className="card-body">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="mb-1">Total Expenses</h6>
                  <h2>₹60,522,24</h2>
                </div>
                <span className="avatar avatar-lg bg-danger">
                  <i className="ti ti-user-dollar"></i>
                </span>
              </div>
            </div>
            <div id="total-expenses"></div>
          </div>
        </div>
        {/*  /Total Earnings  */}

        {/*  Notice Board  */}
        <div className="col-xxl-5 col-xl-12 order-3 order-xxl-2 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Notice Board</h4>
              <a href="#!" className="fw-medium">
                View All
              </a>
            </div>
            <div className="card-body">
              <div className="notice-widget">
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                    <span className="bg-primary-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                      <i className="ti ti-books fs-16"></i>
                    </span>
                    <div className="overflow-hidden">
                      <h6 className="text-truncate mb-1">
                        New Syllabus Instructions
                      </h6>
                      <p>
                        <i className="ti ti-calendar me-2"></i>Added on : 11 Mar
                        2024
                      </p>
                    </div>
                  </div>
                  <span className="badge bg-light text-dark">
                    <i className="ti ti-clck me-1"></i>20 Days
                  </span>
                </div>
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                    <span className="bg-success-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                      <i className="ti ti-note fs-16"></i>
                    </span>
                    <div className="overflow-hidden">
                      <h6 className="text-truncate mb-1">
                        World Environment Day Program.....!!!
                      </h6>
                      <p>
                        <i className="ti ti-calendar me-2"></i>Added on : 21 Apr
                        2024
                      </p>
                    </div>
                  </div>
                  <span className="badge bg-light text-dark">
                    <i className="ti ti-clck me-1"></i>15 Days
                  </span>
                </div>
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                    <span className="bg-danger-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                      <i className="ti ti-bell-check fs-16"></i>
                    </span>
                    <div className="overflow-hidden">
                      <h6 className="text-truncate mb-1">
                        Exam Preparation Notification!
                      </h6>
                      <p>
                        <i className="ti ti-calendar me-2"></i>Added on : 13 Mar
                        2024
                      </p>
                    </div>
                  </div>
                  <span className="badge bg-light text-dark">
                    <i className="ti ti-clck me-1"></i>12 Days
                  </span>
                </div>
                <div className="d-sm-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                    <span className="bg-skyblue-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                      <i className="ti ti-notes fs-16"></i>
                    </span>
                    <div className="overflow-hidden">
                      <h6 className="text-truncate mb-1">
                        Online Classes Preparation
                      </h6>
                      <p>
                        <i className="ti ti-calendar me-2"></i>Added on : 24 May
                        2024
                      </p>
                    </div>
                  </div>
                  <span className="badge bg-light text-dark">
                    <i className="ti ti-clck me-1"></i>02 Days
                  </span>
                </div>
                <div className="d-sm-flex align-items-center justify-content-between mb-0">
                  <div className="d-flex align-items-center overflow-hidden me-2 mb-2 mb-sm-0">
                    <span className="bg-warning-transparent avatar avatar-md me-2 rounded-circle flex-shrink-0">
                      <i className="ti ti-package fs-16"></i>
                    </span>
                    <div className="overflow-hidden">
                      <h6 className="text-truncate mb-1">
                        Exam Time Table Release
                      </h6>
                      <p>
                        <i className="ti ti-calendar me-2"></i>Added on : 24 May
                        2024
                      </p>
                    </div>
                  </div>
                  <span className="badge bg-light text-dark">
                    <i className="ti ti-clck me-1"></i>06 Days
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*  /Notice Board  */}

        {/*  Fees Collection  */}
        <div className="col-xxl-3 col-xl-6 order-2 order-xxl-3 d-flex flex-column">
          <div className="card flex-fill mb-2">
            <div className="card-body">
              <p className="mb-2">Total Fees Collected</p>
              <div className="d-flex align-items-end justify-content-between">
                <h4>₹25,000,02</h4>
                <span className="badge badge-soft-success">
                  <i className="ti ti-chart-line me-1"></i>1.2%
                </span>
              </div>
            </div>
          </div>
          <div className="card flex-fill mb-2">
            <div className="card-body">
              <p className="mb-2">Fine Collected till date</p>
              <div className="d-flex align-items-end justify-content-between">
                <h4>₹4,56,64</h4>
                <span className="badge badge-soft-danger">
                  <i className="ti ti-chart-line me-1"></i>1.2%
                </span>
              </div>
            </div>
          </div>
          <div className="card flex-fill mb-2">
            <div className="card-body">
              <p className="mb-2">Student Not Paid</p>
              <div className="d-flex align-items-end justify-content-between">
                <h4>₹545</h4>
                <span className="badge badge-soft-info">
                  <i className="ti ti-chart-line me-1"></i>1.2%
                </span>
              </div>
            </div>
          </div>
          <div className="card flex-fill mb-4">
            <div className="card-body">
              <p className="mb-2">Total Outstanding</p>
              <div className="d-flex align-items-end justify-content-between">
                <h4>₹4,56,64</h4>
                <span className="badge badge-soft-danger">
                  <i className="ti ti-chart-line me-1"></i>1.2%
                </span>
              </div>
            </div>
          </div>
        </div>
        {/*  /Fees Collection  */}
      </div>

      <div className="row">
        {/*  Top Subjects  */}
        <div className="col-xxl-4 col-xl-6 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Top Subjects</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-school-bell  me-2"></i>Class II
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class I
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class II
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class III
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Class IV
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div
                className="alert alert-success d-flex align-items-center mb-24"
                role="alert"
              >
                <i className="ti ti-info-square-rounded me-2 fs-14"></i>
                <div className="fs-14">
                  These Result are obtained from the syllabus completion on the
                  respective Class
                </div>
              </div>
              <ul className="list-group">
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Maths</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-primary rounded"
                          role="progressbar"
                          style={{ width: "20%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Physics</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-secondary rounded"
                          role="progressbar"
                          style={{ width: "30%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Chemistry</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-info rounded"
                          role="progressbar"
                          style={{ width: "40%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Botany</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-success rounded"
                          role="progressbar"
                          style={{ width: "50%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">English</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-warning rounded"
                          role="progressbar"
                          style={{ width: "70%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Spanish</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-danger rounded"
                          role="progressbar"
                          style={{ width: "80%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="list-group-item">
                  <div className="row align-items-center">
                    <div className="col-sm-4">
                      <p className="text-dark">Japanese</p>
                    </div>
                    <div className="col-sm-8">
                      <div className="progress progress-xs flex-grow-1">
                        <div
                          className="progress-bar bg-primary rounded"
                          role="progressbar"
                          style={{ width: "85%" }}
                          aria-valuenow="30"
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/*  /Top Subjects  */}

        {/*  Student Activity  */}
        <div className="col-xxl-4 col-xl-6 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Student Activity</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-calendar me-2"></i>This Month
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Month
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Year
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/students/student-09.jpg"
                    alt="student"
                  />
                </span>
                <div className="overflow-hidden">
                  <h6 className="mb-1 text-truncate">1st place in "Chess”</h6>
                  <p>This event took place in Our School</p>
                </div>
              </div>
              <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/students/student-12.jpg"
                    alt="student"
                  />
                </span>
                <div className="overflow-hidden">
                  <h6 className="mb-1 text-truncate">
                    Participated in "Carrom"
                  </h6>
                  <p>Justin Lee participated in "Carrom"</p>
                </div>
              </div>
              <div className="d-flex align-items-center overflow-hidden p-3 mb-3 border rounded">
                <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/students/student-11.jpg"
                    alt="student"
                  />
                </span>
                <div className="overflow-hidden">
                  <h6 className="mb-1 text-truncate">1st place in "100M”</h6>
                  <p>This event took place in Our School</p>
                </div>
              </div>
              <div className="d-flex align-items-center overflow-hidden p-3 mb-0 border rounded">
                <span className="avatar avatar-lg flex-shrink-0 rounded me-2">
                  <img
                    loading="lazy"
                    src="/assets/img/students/student-10.jpg"
                    alt="student"
                  />
                </span>
                <div className="overflow-hidden">
                  <h6 className="mb-1 text-truncate">
                    International conference
                  </h6>
                  <p className="text-truncate">
                    We attended international conference
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/*  /Student Activity  */}

        {/*  Todo  */}
        <div className="col-xxl-4 col-xl-12 d-flex">
          <div className="card flex-fill">
            <div className="card-header  d-flex align-items-center justify-content-between">
              <h4 className="card-title">Todo</h4>
              <div className="dropdown">
                <a
                  href="javascript:void(0);"
                  className="bg-white dropdown-toggle"
                  data-bs-toggle="dropdown"
                >
                  <i className="ti ti-calendar me-2"></i>Today
                </a>
                <ul className="dropdown-menu mt-2 p-3">
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Month
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      This Year
                    </a>
                  </li>
                  <li>
                    <a
                      href="javascript:void(0);"
                      className="dropdown-item rounded-1"
                    >
                      Last Week
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <ul className="list-group list-group-flush todo-list">
                <li className="list-group-item py-3 px-0 pt-0">
                  <div className="d-sm-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center overflow-hidden me-2 todo-strike-content">
                      <div className="form-check form-check-md me-2">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          defaultChecked
                        />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          Send Reminder to Students
                        </h6>
                        <p>01:00 PM</p>
                      </div>
                    </div>
                    <span className="badge badge-soft-success mt-2 mt-sm-0">
                      Compeleted
                    </span>
                  </div>
                </li>
                <li className="list-group-item py-3 px-0">
                  <div className="d-sm-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <div className="form-check form-check-md me-2">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          Create Routine to new staff
                        </h6>
                        <p>04:50 PM</p>
                      </div>
                    </div>
                    <span className="badge badge-soft-skyblue mt-2 mt-sm-0">
                      Inprogress
                    </span>
                  </div>
                </li>
                <li className="list-group-item py-3 px-0">
                  <div className="d-sm-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <div className="form-check form-check-md me-2">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          Extra Class Info to Students
                        </h6>
                        <p>04:55 PM</p>
                      </div>
                    </div>
                    <span className="badge badge-soft-warning mt-2 mt-sm-0">
                      Yet to Start
                    </span>
                  </div>
                </li>
                <li className="list-group-item py-3 px-0">
                  <div className="d-sm-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <div className="form-check form-check-md me-2">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          Fees for Upcoming Academics
                        </h6>
                        <p>04:55 PM</p>
                      </div>
                    </div>
                    <span className="badge badge-soft-warning mt-2 mt-sm-0">
                      Yet to Start
                    </span>
                  </div>
                </li>
                <li className="list-group-item py-3 px-0 pb-0">
                  <div className="d-sm-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center overflow-hidden me-2">
                      <div className="form-check form-check-md me-2">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                      <div className="overflow-hidden">
                        <h6 className="mb-1 text-truncate">
                          English - Essay on Visit
                        </h6>
                        <p>05:55 PM</p>
                      </div>
                    </div>
                    <span className="badge badge-soft-warning mt-2 mt-sm-0">
                      Yet to Start
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/*  /Todo  */}
      </div>

      {/*  /Page Wrapper  */}

      {/*  Add Class Routine  */}
      <div className="modal fade" id="add_class_routine">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-wrapper">
              <div className="modal-header">
                <h4 className="modal-title">Add Class Routine</h4>
                <button
                  type="button"
                  className="btn-close custom-btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                >
                  <i className="ti ti-x"></i>
                </button>
              </div>
              <form action="index.php">
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="mb-3">
                        <label className="form-label">Teacher</label>
                        <select className="select">
                          <option>Select</option>
                          <option>Erickson</option>
                          <option>Mori</option>
                          <option>Joseph</option>
                          <option>James</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Class</label>
                        <select className="select">
                          <option>Select</option>
                          <option>I</option>
                          <option>II</option>
                          <option>III</option>
                          <option>IV</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Section</label>
                        <select className="select">
                          <option>Select</option>
                          <option>A</option>
                          <option>B</option>
                          <option>C</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Day</label>
                        <select className="select">
                          <option>Select</option>
                          <option>Monday</option>
                          <option>Tuesday</option>
                          <option>Wedneshday</option>
                          <option>Thursday</option>
                          <option>Friday</option>
                        </select>
                      </div>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Start Time</label>
                            <div className="date-pic">
                              <input
                                type="text"
                                className="form-control timepicker"
                                placeholder="Choose"
                              />
                              <span className="cal-icon">
                                <i className="ti ti-clock"></i>
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">End Time</label>
                            <div className="date-pic">
                              <input
                                type="text"
                                className="form-control timepicker"
                                placeholder="Choose"
                              />
                              <span className="cal-icon">
                                <i className="ti ti-clock"></i>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Class Room</label>
                        <select className="select">
                          <option>Select</option>
                          <option>101</option>
                          <option>102</option>
                          <option>103</option>
                          <option>104</option>
                          <option>105</option>
                        </select>
                      </div>
                      <div className="modal-satus-toggle d-flex align-items-center justify-content-between">
                        <div className="status-title">
                          <h5>Status</h5>
                          <p>Change the Status by toggle </p>
                        </div>
                        <div className="status-toggle modal-status">
                          <input type="checkbox" id="user1" className="check" />
                          <label htmlFor="user1" className="checktoggle">
                            {" "}
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <a
                    href="#"
                    className="btn btn-light me-2"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </a>
                  <button type="submit" className="btn btn-primary">
                    Add Class Routine
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/*  /Add Class Routine  */}

      {/*  Add Event  */}
      <div className="modal fade" id="add_event">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">New Event</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="ti ti-x"></i>
              </button>
            </div>
            <form action="index.php">
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">Event For</label>
                      <div className="d-flex align-items-center flex-wrap">
                        <div className="form-check me-3 mb-3">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="event"
                            id="all"
                            defaultChecked
                          />
                          <label className="form-check-label" htmlFor="all">
                            All
                          </label>
                        </div>
                        <div className="form-check me-3 mb-3">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="event"
                            id="students"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="students"
                          >
                            Students
                          </label>
                        </div>
                        <div className="form-check me-3 mb-3">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="event"
                            id="staffs"
                          />
                          <label className="form-check-label" htmlFor="staffs">
                            Staffs
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="all-content" id="all-student">
                      <div className="mb-3">
                        <label className="form-label">Classes</label>
                        <select className="select">
                          <option>All Classes</option>
                          <option>I</option>
                          <option>II</option>
                          <option>III</option>
                          <option>IV</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Sections</label>
                        <select className="select">
                          <option>All Sections</option>
                          <option>A</option>
                          <option>B</option>
                        </select>
                      </div>
                    </div>
                    <div className="all-content" id="all-staffs">
                      <div className="mb-3">
                        <div className="bg-light-500 p-3 pb-2 rounded">
                          <label className="form-label">Role</label>
                          <div className="row">
                            <div className="col-md-6">
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                />
                                Admin
                              </div>
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  defaultChecked
                                />
                                Teacher
                              </div>
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                />
                                Driver
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                />
                                Accountant
                              </div>
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                />
                                Librarian
                              </div>
                              <div className="form-check form-check-sm mb-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                />
                                Receptionist
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">All Teachers</label>
                        <select className="select">
                          <option>Select</option>
                          <option>I</option>
                          <option>II</option>
                          <option>III</option>
                          <option>IV</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Event Title</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter Title"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Event Category</label>
                    <select className="select">
                      <option>Select</option>
                      <option>Celebration</option>
                      <option>Training</option>
                      <option>Meeting</option>
                      <option>Holidays</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Start Date</label>
                      <div className="date-pic">
                        <input
                          type="text"
                          className="form-control datetimepicker"
                          placeholder="15 May 2024"
                        />
                        <span className="cal-icon">
                          <i className="ti ti-calendar"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">End Date</label>
                      <div className="date-pic">
                        <input
                          type="text"
                          className="form-control datetimepicker"
                          placeholder="21 May 2024"
                        />
                        <span className="cal-icon">
                          <i className="ti ti-calendar"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Start Time</label>
                      <div className="date-pic">
                        <input
                          type="text"
                          className="form-control timepicker"
                          placeholder="09:10 AM"
                        />
                        <span className="cal-icon">
                          <i className="ti ti-clock"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">End Time</label>
                      <div className="date-pic">
                        <input
                          type="text"
                          className="form-control timepicker"
                          placeholder="12:50 PM"
                        />
                        <span className="cal-icon">
                          <i className="ti ti-clock"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <div className="bg-light p-3 pb-2 rounded">
                        <div className="mb-3">
                          <label className="form-label">Attachment</label>
                          <p>Upload size of 4MB, Accepted Format PDF</p>
                        </div>
                        <div className="d-flex align-items-center flex-wrap">
                          <div className="btn btn-primary drag-upload-btn mb-2 me-2">
                            <i className="ti ti-file-upload me-1"></i>Upload
                            <input
                              type="file"
                              className="form-control image_sign"
                              multiple
                            />
                          </div>
                          <p className="mb-2">Fees_Structure.pdf</p>
                        </div>
                      </div>
                    </div>
                    <div className="mb-0">
                      <label className="form-label">Message</label>
                      <textarea
                        className="form-control"
                        rows="4"
                        defaultValue="Meeting with Staffs on the Quality Improvement s and completion of syllabus before the August,  enhance the students health issue"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <a
                  href="#"
                  className="btn btn-light me-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </a>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/*  /Add Event  */}

      {/*  /Main Wrapper  */}

      {/*  JAVASCRIPT  */}

      {/*  Chart JS  */}

      {/*  Owl JS  */}

      {/*  Counter JS  */}
    </>
  );
}
