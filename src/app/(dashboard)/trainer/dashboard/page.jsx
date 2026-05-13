'use client'
import { useEffect, useRef } from  'react'
import { useAuthStore } from  '@/store/authStore'
import Link from 'next/link'

export default function TrainerDashboardPage() {
  const { user } = useAuthStore()

        useEffect(() => {
    const $ = window.$
    const ApexCharts = window.ApexCharts
    if (!$ || !ApexCharts) return

    const initChart = (id, options) => {
      const el = document.querySelector(id)
      if (el) {
        el.innerHTML = ''
        const chart = new ApexCharts(el, options)
        chart.render()
        return chart
      }
      return null
    }

    // --- CHART CONFIGURATIONS ---

    // Donut Charts (Attendance, Student/Staff)
    const donutOptions = (series, labels, colors) => ({
      chart: { height: 260, type: 'donut', toolbar: { show: false } },
      colors: colors || ['#3D5EE1', '#6FCCD8'],
      series,
      labels: labels,
      legend: { show: false },
      responsive: [{ breakpoint: 480, options: { chart: { height: 180 }, legend: { position: 'bottom' } } }]
    })

    initChart("#student-chart", donutOptions([3610, 44], ['Present', 'Absent']))
    initChart("#teacher-chart", donutOptions([346, 54], ['Present', 'Absent']))
    initChart("#staff-chart", donutOptions([620, 80], ['Present', 'Absent']))
    
    initChart("#attendance_chart", {
      chart: { height: 255, type: 'donut', toolbar: { show: false } },
      series: [5, 15, 20],
      labels: ['Present', 'Late', 'Half Day', 'Absent'],
      colors: ['#1ABE17', '#1170E4', '#E9EDF4', '#E82646'],
      dataLabels: { enabled: false },
      legend: { position: 'bottom' }
    })

    initChart("#attendance_chart2", {
      chart: { height: 290, type: 'donut', toolbar: { show: false } },
      series: [5, 15, 20],
      labels: ['Present', 'Late', 'Half Day', 'Absent'],
      colors: ['#1ABE17', '#1170E4', '#E9EDF4', '#E82646'],
      dataLabels: { enabled: false },
      legend: { position: 'left' }
    })

    // Performance Area Chart (Trainee/Student)
    initChart("#performance_chart", {
      chart: { type: 'area', height: 355, toolbar: { show: false } },
      series: [
        { name: 'Avg. Exam Score', data: [68, 65, 68, 75] },
        { name: 'Avg. Attendance', data: [78, 75, 78, 85] }
      ],
      xaxis: { categories: ['Quarter 1', 'Quarter 2', 'Half yearly', 'Model', 'Final'] },
      colors: ['#3D5EE1', '#6FCCD8'],
      stroke: { curve: 'smooth' },
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.7, opacityTo: 0.9, stops: [90, 100] } },
      legend: { position: 'bottom' }
    })

    // Exam Result Bar Chart
    initChart("#exam-result-chart", {
      chart: { type: 'bar', height: 355, toolbar: { show: false } },
      series: [{ name: 'Marks', data: [92, 90, 82, 90] }],
      xaxis: { categories: ['Mat', 'Phy', 'Che', 'Eng', 'Sci'] },
      plotOptions: { bar: { distributed: true, columnWidth: '50%' } },
      colors: ['#3D5EE1', '#6FCCD8', '#3D5EE1', '#3D5EE1', '#3D5EE1'],
      dataLabels: { enabled: true, formatter: (val) => val + "%", offsetY: -20 },
      legend: { show: false }
    })

    // Fees Collection / Statistic
    initChart("#fees-chart", {
      series: [
        { name: 'Collected Fee', data: [40, 38, 40, 38, 30, 35, 38, 40] },
        { name: 'Total Fee', data: [50, 48, 50, 48, 40, 40, 50, 55] }
      ],
      colors: ['#3D5EE1', '#E9EDF4'],
      chart: { type: 'bar', height: 355, stacked: true, toolbar: { show: false } },
      plotOptions: { bar: { horizontal: false, columnWidth: '50%' } },
      xaxis: { categories: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9'] },
      legend: { position: 'top', horizontalAlign: 'left' }
    })

    initChart("#statistic_chart", {
      chart: { type: 'line', height: 355, toolbar: { show: false } },
      series: [
        { name: 'Avg. Exam Score', data: [32, 40, 50, 60, 52, 50, 44, 40, 60, 75, 70] },
        { name: 'Avg. Attendance', data: [35, 43, 34, 30, 28, 25, 50, 60, 75, 77, 80] }
      ],
      xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] },
      colors: ['#3D5EE1', '#6FCCD8'],
      legend: { position: 'top', horizontalAlign: 'left' }
    })

    initChart("#class-chart", {
      chart: { height: 130, type: 'donut', sparkline: { enabled: true } },
      colors: ['#3D5EE1', '#EAB300', '#E82646'],
      series: [11, 2],
      labels: ['Good', 'Average', 'Below Average']
    })

    initChart("#plan_chart", {
      chart: { height: 90, type: 'donut', sparkline: { enabled: true } },
      series: [5],
      labels: ['Completed', 'Pending'],
      colors: ['#3D5EE1', '#E82646']
    })

    // Earnings/Expenses Sparklines
    const sparklineOptions = (color, data) => ({
      chart: { height: 90, type: 'area', sparkline: { enabled: true } },
      colors: [color],
      stroke: { curve: 'straight' },
      series: [{ name: 'Data', data: data }]
    })

    initChart("#total-earning", sparklineOptions('#3D5EE1', [50, 60, 40, 50, 45, 55, 50]))
    initChart("#total-expenses", sparklineOptions('#E82646', [40, 20, 60, 55, 50, 55, 40]))

    // --- OWL CAROUSEL INITIALIZATION ---
    if ($.fn.owlCarousel) {
      $('.teachers-profile-slider').owlCarousel({
        items: 5, loop: true, margin: 15, nav: true, dots: false, smartSpeed: 1000, navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        responsive: { 0: { items: 1 }, 768: { items: 3 }, 1200: { items: 5 } }
      })
      $('.link-slider').owlCarousel({
        items: 3, loop: true, margin: 24, nav: true, dots: false, smartSpeed: 1000, responsive: { 0: { items: 1 }, 576: { items: 2 }, 768: { items: 3 }, 1200: { items: 3 }, 1400: { items: 2 }, 1500: { items: 3 } }
      })
      $('.student-slider').owlCarousel({
        loop: true, margin: 24, nav: true, dots: false, smartSpeed: 1000,
        navText: ['<i class="fas fa-chevron-left"></i>', '<i class="fas fa-chevron-right"></i>'],
        responsive: { 0: { items: 1 } }
      })
    }

    try {
      if ($.fn.DataTable && $.fn.DataTable.isDataTable('.datatable')) {
        $('.datatable').DataTable().destroy()
      }
    } catch (e) {}

  }, [])

  return (
    <>
      

                {/*  Page Header  */}
				<div className="d-md-flex d-block align-items-center justify-content-between mb-3">
					<div className="my-auto mb-2">
						<h3 className="page-title mb-1">Trainer Dashboard</h3>
                     	<nav>
                       		<ol className="breadcrumb mb-0">
                          		<li className="breadcrumb-item">
                            		<a href="#!">Dashboard</a>
                          		</li>
                          		<li className="breadcrumb-item active" aria-current="page">Trainer Dashboard</li>
                        	</ol>
                      	</nav>
                    </div>
                </div>
                {/*  /Page Header  */}

                {/*  Greeting Section  */}
                <div className="row">
                    <div className="col-md-12 d-flex">
                        <div className="card flex-fill bg-info bg-03">
                            <div className="card-body">
                                <h1 className="text-white mb-1"> Good Morning Mr.Trainer</h1>
                                <p className="text-white mb-3">Have a Good day at work</p>
                                <p className="text-light">Notice : There is a staff meeting at 9AM today, Dont forget to
                                    Attend!!!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  /Greeting Section  */}

                {/*  Teacher-Profile  */}
                <div className="row">
                    <div className="col-xxl-8 col-xl-12">
                        {/*  Today's Class  */}
                        <div className="card">
                            <div className="card-header d-flex align-items-center justify-content-between">
                                <div className="d-flex align-items-center">
                                    <h4 className="me-2">Today's Class</h4>
                                    <div className="owl-nav slide-nav2 text-end nav-control"></div>
                                </div>
                                <div className="d-inline-flex align-items-center class-datepick">
                                    <span className="icon"><i className="ti ti-chevron-left me-2"></i></span>
                                    <input type="text" className="form-control datetimepicker border-0"
                                        placeholder="16 May 2024" />
                                    <span className="icon"><i className="ti ti-chevron-right"></i></span>
                                </div>
                            </div>
                            <div className="card-body">
                                <div className="owl-carousel owl-theme task-slider">
                                    <div className="item">
                                        <div className="bg-light-400 rounded p-3">
                                            <span
                                                className="text-decoration-line-through badge badge-danger badge-lg mb-2"><i
                                                    className="ti ti-clock me-1"></i>09:00 - 09:45</span>
                                            <p className="text-dark">Class A</p>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="bg-light-400 rounded p-3">
                                            <span
                                                className="text-decoration-line-through badge badge-danger badge-lg mb-2"><i
                                                    className="ti ti-clock me-1"></i>09:00 - 09:45</span>
                                            <p className="text-dark">Class B</p>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="bg-light-400 rounded p-3">
                                            <span className="badge badge-primary badge-lg mb-2"><i
                                                    className="ti ti-clock me-1"></i>11:30 - 12:150</span>
                                            <p className="text-dark">Class C</p>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="bg-light-400 rounded p-3">
                                            <span className="badge badge-primary badge-lg mb-2"><i
                                                    className="ti ti-clock me-1"></i>01:30 -
                                                02:15</span>
                                            <p className="text-dark">Class D</p>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="bg-light-400 rounded p-3">
                                            <span className="badge badge-primary badge-lg mb-2"><i
                                                    className="ti ti-clock me-1"></i>02:15 -
                                                03:00</span>
                                            <p className="text-dark">Class E</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/*  /Today's Class  */}

                        <div className="row">

                            {/*  Attendance  */}
                            <div className="col-xxl-6 col-xl-6 col-md-6 d-flex">
                                <div className="card flex-fill">
                                    <div className="card-header d-flex align-items-center justify-content-between">
                                        <h4 className="card-title">Attendance</h4>
                                        <div className="card-dropdown">
                                            <a href="javascript:void(0);" className="dropdown-toggle p-2"
                                                data-bs-toggle="dropdown">
                                                <i className="ti ti-calendar-due"></i>This Week
                                            </a>
                                            <div className="dropdown-menu  dropdown-menu-end">
                                                <ul>
                                                    <li>
                                                        <a href="javascript:void(0);">This Week</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0);">Last Week</a>
                                                    </li>
                                                    <li>
                                                        <a href="javascript:void(0);">Last Month</a>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card-body pb-0">
                                        <div className="bg-light-300 rounde border p-3 mb-3">
                                            <div className="d-flex align-items-center justify-content-between flex-wrap">
                                                <h6 className="mb-2">Last 7 Days </h6>
                                                <p className="mb-2">14 May 2025 - 21 May 2025</p>
                                            </div>
                                            <div className="d-flex align-items-center gap-1 flex-wrap">
                                                <a href="javascript:void(0);" className="badge badge-lg bg-success">M</a>
                                                <a href="javascript:void(0);" className="badge badge-lg bg-success">T</a>
                                                <a href="javascript:void(0);" className="badge badge-lg bg-success">W</a>
                                                <a href="javascript:void(0);" className="badge badge-lg bg-success">T</a>
                                                <a href="javascript:void(0);" className="badge badge-lg bg-danger">F</a>
                                                <a href="javascript:void(0);"
                                                    className="badge badge-lg bg-white border text-default">S</a>
                                                <a href="javascript:void(0);"
                                                    className="badge badge-lg  bg-white border text-gray-1">S</a>
                                            </div>
                                        </div>
                                        <p className="mb-3"><i className="ti ti-calendar-heart text-primary me-2"></i>No of
                                            total working days <span className="fw-medium text-dark"> 28 Days</span></p>
                                        <div className="border rounded p-3">
                                            <div className="row">
                                                <div className="col text-center border-end">
                                                    <p className="mb-1">Present</p>
                                                    <h5>25</h5>
                                                </div>
                                                <div className="col text-center border-end">
                                                    <p className="mb-1">Absent</p>
                                                    <h5>2</h5>
                                                </div>
                                                <div className="col text-center border-end">
                                                    <p className="mb-1">Halfday</p>
                                                    <h5>0</h5>
                                                </div>
                                                <div className="col text-center">
                                                    <p className="mb-1">Late</p>
                                                    <h5>1</h5>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="attendance-chart text-center">
                                            <div id="attendance_chart"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/*  /Attendance  */}

                            {/*  Batch Status  */}
                            <div className="col-xxl-6 col-xl-6 col-md-6 d-flex flex-column">
                                <div className="card">
                                    <div className="card-header d-flex align-items-center justify-content-between">
                                        <h4 className="card-title">Batch Status</h4>
                                        <a href="#!" className="link-primary fw-medium">View All</a>
                                    </div>
                                    <div className="card-body pb-1">
                                        <div className="d-sm-flex align-items-center mb-1">
                                            <div className="w-50 mb-2">
                                                <h6>Batch A</h6>
                                            </div>
                                            <div className="class-progress w-100 ms-sm-3 mb-3">
                                                <div className="progress justify-content-between" role="progressbar"
                                                    aria-label="Basic example" aria-valuenow="0" aria-valuemin="0"
                                                    aria-valuemax="100">
                                                    <div className="progress-bar bg-primary" style={{"width":"80%"}}>
                                                        <div className="avatar-list-stacked avatar-group-xs d-flex">
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/students/student-01.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/students/student-02.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" src="/assets/img/students/student-03.jpg" alt="img" />
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <span className="badge">80%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-sm-flex align-items-center">
                                            <div className="w-50 mb-2">
                                                <h6>Batch B</h6>
                                            </div>
                                            <div className="class-progress w-100 ms-sm-3 mb-3">
                                                <div className="progress justify-content-between" role="progressbar"
                                                    aria-label="Basic example" aria-valuenow="0" aria-valuemin="0"
                                                    aria-valuemax="100">
                                                    <div className="progress-bar bg-warning" style={{"width":"68%"}}>
                                                        <div className="avatar-list-stacked avatar-group-xs d-flex">
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/profiles/avatar-27.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/students/student-05.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" src="/assets/img/students/student-06.jpg" alt="img" />
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <span className="badge">68%</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-sm-flex align-items-center mb-1">
                                            <div className="w-50 mb-2">
                                                <h6>Batch C</h6>
                                            </div>
                                            <div className="class-progress w-100 ms-sm-3 mb-3">
                                                <div className="progress justify-content-between" role="progressbar"
                                                    aria-label="Basic example" aria-valuenow="0" aria-valuemin="0"
                                                    aria-valuemax="100">
                                                    <div className="progress-bar bg-skyblue" style={{"width":"26%"}}>
                                                        <div className="avatar-list-stacked avatar-group-xs d-flex">
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/profiles/avatar-27.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" className="border border-white"
                                                                    src="/assets/img/students/student-05.jpg" alt="img" />
                                                            </span>
                                                            <span className="avatar avatar-rounded">
                                                                <img loading="lazy" src="/assets/img/students/student-06.jpg" alt="img" />
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <span className="badge">26%</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card flex-fill">
                                    <div className="card-header d-flex align-items-center justify-content-between">
                                        <h4 className="card-title">Student Progress</h4>
                                        <div className="dropdown">
                                            <a href="javascript:void(0);" className="bg-white dropdown-toggle"
                                                data-bs-toggle="dropdown"><i className="ti ti-calendar me-2"></i>This Month
                                            </a>
                                            <ul className="dropdown-menu mt-2 p-3">
                                                <li>
                                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                        This Month
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                        This Year
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                        Last Week
                                                    </a>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="card-body">
                                        <div
                                            className="d-flex align-items-center justify-content-between p-3 mb-2 border br-5">
                                            <div className="d-flex align-items-center overflow-hidden me-2">
                                                <a href="javascript:void(0);"
                                                    className="avatar avatar-lg flex-shrink-0 br-6 me-2">
                                                    <img loading="lazy" src="/assets/img/students/student-09.jpg" alt="student" />
                                                </a>
                                                <div className="overflow-hidden">
                                                    <h6 className="mb-1 text-truncate"><a href="javascript:void(0);">Susan
                                                            Boswell</a></h6>
                                                    <p>III, B</p>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <img loading="lazy" src="/assets/img/icons/medal.svg" alt="icon" />
                                                <span className="badge badge-success ms-2">98%</span>
                                            </div>
                                        </div>
                                        <div
                                            className="d-flex align-items-center justify-content-between p-3 mb-2 border br-5">
                                            <div className="d-flex align-items-center overflow-hidden me-2">
                                                <a href="javascript:void(0);"
                                                    className="avatar avatar-lg flex-shrink-0 br-6 me-2">
                                                    <img loading="lazy" src="/assets/img/students/student-12.jpg" alt="student" />
                                                </a>
                                                <div className="overflow-hidden">
                                                    <h6 className="mb-1 text-truncate"><a href="javascript:void(0);">Richard
                                                            Mayes</a></h6>
                                                    <p>V, A</p>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <img loading="lazy" src="/assets/img/icons/medal-2.svg" alt="icon" />
                                                <span className="badge badge-success ms-2">98%</span>
                                            </div>
                                        </div>
                                        <div
                                            className="d-flex align-items-center justify-content-between p-3 mb-0 border rounded">
                                            <div className="d-flex align-items-center overflow-hidden me-2">
                                                <a href="javascript:void(0);"
                                                    className="avatar avatar-lg flex-shrink-0 br-6 me-2">
                                                    <img loading="lazy" src="/assets/img/students/student-11.jpg" alt="student" />
                                                </a>
                                                <div className="overflow-hidden">
                                                    <h6 className="mb-1 text-truncate"><a
                                                            href="javascript:void(0);">Veronica Randle</a></h6>
                                                    <p>V, B</p>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <span className="badge bg-info">78%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/*  /Best Batch  */}

                        </div>
                    </div>

                    {/*  Schedules  */}
                    <div className="col-xxl-4 col-xl-12 d-flex">
                        <div className="card flex-fill">
                            <div className="card-header d-flex align-items-center justify-content-between">
                                <h4 className="card-title">Schedules</h4>
                                <a href="#" className="link-primary fw-medium me-2" data-bs-toggle="modal"
                                    data-bs-target="#add_event"><i className="ti ti-square-plus me-1"></i>Add New</a>
                            </div>
                            <div className="card-body">
                                <div className="datepic mb-4"></div>
                                <h4 className="mb-3">Upcoming Events</h4>

                                <div className="event-scroll">

                                    {/*  Event Item  */}
                                    <div className="border-start border-danger border-3 shadow-sm p-3 mb-3">
                                       
                                        <div className="d-flex align-items-center justify-content-between">
                                            <p className="mb-0"><i className="ti ti-clock me-1"></i>09:10 AM - 10:50 PM</p>
                                            <div className="avatar-list-stacked avatar-group-sm">
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-11.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-13.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {/*  /Event Item  */}

                                    {/*  Event Item  */}
                                    <div className="border-start border-skyblue border-3 shadow-sm p-3 mb-3">
                                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                            <span className="avatar p-1 me-2 bg-teal-transparent flex-shrink-0">
                                                <i className="ti ti-user-edit text-info fs-20"></i>
                                            </span>
                                            <div className="flex-fill">
                                                <h6 className="mb-1">Parents, Teacher Meet</h6>
                                                <p className="d-flex align-items-center"><i
                                                        className="ti ti-calendar me-1"></i>15 July 2024</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <p className="mb-0"><i className="ti ti-clock me-1"></i>09:10AM - 10:50PM</p>
                                            <div className="avatar-list-stacked avatar-group-sm">
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-01.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-07.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-02.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {/*  /Event Item  */}

                                    {/*  Event Item  */}
                                    <div className="border-start border-info border-3 shadow-sm p-3 mb-3">
                                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                            <span className="avatar p-1 me-2 bg-info-transparent flex-shrink-0">
                                                <i className="ti ti-users-group fs-20"></i>
                                            </span>
                                            <div className="flex-fill">
                                                <h6 className="mb-1">Staff Meeting</h6>
                                                <p className="d-flex align-items-center"><i
                                                        className="ti ti-calendar me-1"></i>10 July 2024</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <p className="mb-0"><i className="ti ti-clock me-1"></i>09:10AM - 10:50PM</p>
                                            <div className="avatar-list-stacked avatar-group-sm">
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-05.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-06.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-07.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {/*  /Event Item  */}

                                    {/*  Event Item  */}
                                    <div className="border-start border-secondary border-3 shadow-sm p-3 mb-0">
                                        <div className="d-flex align-items-center mb-3 pb-3 border-bottom">
                                            <span className="avatar p-1 me-2 bg-secondary-transparent flex-shrink-0">
                                                <i className="ti ti-campfire fs-24"></i>
                                            </span>
                                            <div className="flex-fill">
                                                <h6 className="mb-1">Admission Camp</h6>
                                                <p className="d-flex align-items-center"><i
                                                        className="ti ti-calendar me-1"></i>12 July 2024</p>
                                            </div>
                                        </div>
                                        <div className="d-flex align-items-center justify-content-between">
                                            <p className="mb-0"><i className="ti ti-clock me-1"></i>09:10 AM - 10:50 PM</p>
                                            <div className="avatar-list-stacked avatar-group-sm">
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-11.jpg" className="rounded-circle"
                                                        alt="img" />
                                                </span>
                                                <span className="avatar border-0">
                                                    <img loading="lazy" src="/assets/img/parents/parent-13.jpg" className="rounded-circle"
                                                        alt="img" />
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

                </div>
                {/*  Teacher-profile  */}

                {/*  Syllabus  */}
                <div className="row">
                    <div className="col-md-12">
                        <div className="card">
                            <div className="card-header d-flex align-items-center justify-content-between">
                                <h4 className="card-title">Syllabus / Lesson Details</h4>
                                <a href="#!" className="link-primary fw-medium">View All</a>
                            </div>
                            <div className="card-body">
                                <div className="owl-carousel owl-theme lesson">
                                    <div className="item">
                                        <div className="card mb-0">
                                            <div className="card-body">
                                                <div
                                                    className="bg-success-transparent rounded p-2 fw-semibold mb-3 text-center">
                                                    Batch A</div>
                                                <div className="border-bottom mb-3">
                                                    <h5 className="mb-3">Introduction Note to Physics on Tech</h5>
                                                    <div className="progress progress-xs mb-3">
                                                        <div className="progress-bar bg-success" role="progressbar"
                                                            style={{"width":"80%"}} aria-valuenow="25" aria-valuemin="0"
                                                            aria-valuemax="100"></div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <a href="#!" className="fw-medium"><i
                                                            className="ti ti-edit me-1"></i>Reschedule</a>
                                                    <a href="#" className="link-primary"><i
                                                            className="ti ti-share-3 me-1"></i>Share</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="card mb-0">
                                            <div className="card-body">
                                                <div
                                                    className="bg-warning-transparent br-5 p-2 fw-semibold mb-3 text-center">
                                                    Batch B</div>
                                                <div className="border-bottom mb-3">
                                                    <h5 className="mb-3">Biometric & their Working Functionality</h5>
                                                    <div className="progress progress-xs mb-3">
                                                        <div className="progress-bar bg-warning" role="progressbar"
                                                            style={{"width":"80%"}} aria-valuenow="25" aria-valuemin="0"
                                                            aria-valuemax="100"></div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <a href="#!" className="fw-medium"><i
                                                            className="ti ti-edit me-1"></i>Reschedule</a>
                                                    <a href="#" className="link-primary"><i
                                                            className="ti ti-share-3 me-1"></i>Share</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="card mb-0">
                                            <div className="card-body">
                                                <div className="bg-info-transparent br-5 p-2 fw-semibold mb-3 text-center">
                                                    Batch C</div>
                                                <div className="border-bottom mb-3">
                                                    <h5 className="mb-3">Analyze and interpret literary texts skills</h5>
                                                    <div className="progress progress-xs mb-3">
                                                        <div className="progress-bar bg-info" role="progressbar"
                                                            style={{"width":"80%"}} aria-valuenow="25" aria-valuemin="0"
                                                            aria-valuemax="100"></div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <a href="#!" className="fw-medium"><i
                                                            className="ti ti-edit me-1"></i>Reschedule</a>
                                                    <a href="#" className="link-primary"><i
                                                            className="ti ti-share-3 me-1"></i>Share</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="card mb-0">
                                            <div className="card-body">
                                                <div
                                                    className="bg-danger-transparent br-5 p-2 fw-semibold mb-3 text-center">
                                                    Batch D</div>
                                                <div className="border-bottom mb-3">
                                                    <h5 className="mb-3">Enhance vocabulary and grammar skills</h5>
                                                    <div className="progress progress-xs mb-3">
                                                        <div className="progress-bar bg-danger" role="progressbar"
                                                            style={{"width":"30%"}} aria-valuenow="25" aria-valuemin="0"
                                                            aria-valuemax="100"></div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <a href="#!" className="fw-medium"><i
                                                            className="ti ti-edit me-1"></i>Reschedule</a>
                                                    <a href="#" className="link-primary"><i
                                                            className="ti ti-share-3 me-1"></i>Share</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="item">
                                        <div className="card mb-0">
                                            <div className="card-body">
                                                <div
                                                    className="bg-secondary-transparent br-5 p-2 fw-semibold mb-3 text-center">
                                                    Batch E</div>
                                                <div className="border-bottom mb-3">
                                                    <h5 className="mb-3">Atomic structure and periodic table skills</h5>
                                                    <div className="progress progress-xs mb-3">
                                                        <div className="progress-bar bg-secondary" role="progressbar"
                                                            style={{"width":"70%"}} aria-valuenow="25" aria-valuemin="0"
                                                            aria-valuemax="100"></div>
                                                    </div>
                                                </div>
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <a href="#!" className="fw-medium"><i
                                                            className="ti ti-edit me-1"></i>Reschedule</a>
                                                    <a href="#" className="link-primary"><i
                                                            className="ti ti-share-3 me-1"></i>Share</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
                {/*  /Syllabus  */}

                <div className="row">

                    {/*  Student Marks  */}
                    <div className="col-xxl-8 col-xl-7 d-flex">
                        <div className="card flex-fill">
                            <div className="card-header d-flex align-items-center justify-content-between flex-wrap">
                                <h4 className="card-title">Student Marks</h4>
                                <div className="d-flex align-items-center">
                                    <div className="dropdown me-2 ">
                                        <a href="javascript:void(0);" className="bg-white dropdown-toggle"
                                            data-bs-toggle="dropdown"><i className="ti ti-calendar me-2"></i>All Classes
                                        </a>
                                        <ul className="dropdown-menu mt-2 p-3">
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    Batch A
                                                </a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    Batch B
                                                </a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    Batch C
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="dropdown ">
                                        <a href="javascript:void(0);" className="bg-white dropdown-toggle"
                                            data-bs-toggle="dropdown"><i className="ti ti-calendar me-2"></i>All Sections
                                        </a>
                                        <ul className="dropdown-menu mt-2 p-3">
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    A
                                                </a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    B
                                                </a>
                                            </li>
                                            <li>
                                                <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                    C
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="card-body px-0">
                                <div className="custom-datatable-filter table-responsive">
                                    <table className="table ">
                                        <thead className="thead-light">
                                            <tr>
                                                <th>ID</th>
                                                <th>Name</th>
                                                <th>Class </th>
                                                <th>Section</th>
                                                <th>Marks %</th>
                                                <th>CGPA</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>35013</td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <a href="#!" className="avatar avatar-md"><img loading="lazy"
                                                                src="/assets/img/students/student-01.jpg"
                                                                className="img-fluid rounded-circle" alt="img" /></a>
                                                        <div className="ms-2">
                                                            <p className="text-dark mb-0"><a
                                                                    href="#!">Janet</a></p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>III</td>
                                                <td>A</td>
                                                <td>89%</td>
                                                <td>4.2</td>
                                                <td>
                                                    <span className="badge bg-success">Pass</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>35013</td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <a href="#!" className="avatar avatar-md"><img loading="lazy"
                                                                src="/assets/img/students/student-02.jpg"
                                                                className="img-fluid rounded-circle" alt="img" /></a>
                                                        <div className="ms-2">
                                                            <p className="text-dark mb-0"><a
                                                                    href="#!">Joann</a></p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>IV</td>
                                                <td>B</td>
                                                <td>88%</td>
                                                <td>3.2</td>
                                                <td>
                                                    <span className="badge bg-success">Pass</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>35011</td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <a href="#!" className="avatar avatar-md"><img loading="lazy"
                                                                src="/assets/img/students/student-03.jpg"
                                                                className="img-fluid rounded-circle" alt="img" /></a>
                                                        <div className="ms-2">
                                                            <p className="text-dark mb-0"><a
                                                                    href="#!">Kathleen</a></p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>II</td>
                                                <td>A</td>
                                                <td>69%</td>
                                                <td>4.5</td>
                                                <td>
                                                    <span className="badge bg-success">Pass</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>35010</td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <a href="#!" className="avatar avatar-md"><img loading="lazy"
                                                                src="/assets/img/students/student-04.jpg"
                                                                className="img-fluid rounded-circle" alt="img" /></a>
                                                        <div className="ms-2">
                                                            <p className="text-dark mb-0"><a
                                                                    href="#!">Gifford</a></p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>I</td>
                                                <td>B</td>
                                                <td>21%</td>
                                                <td>4.5</td>
                                                <td>
                                                    <span className="badge bg-success">Pass</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>35009</td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <a href="#!" className="avatar avatar-md"><img loading="lazy"
                                                                src="/assets/img/students/student-05.jpg"
                                                                className="img-fluid rounded-circle" alt="img" /></a>
                                                        <div className="ms-2">
                                                            <p className="text-dark mb-0"><a
                                                                    href="#!">Lisa</a></p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>II</td>
                                                <td>B</td>
                                                <td>31%</td>
                                                <td>3.9</td>
                                                <td>
                                                    <span className="badge bg-danger">Fail</span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*  /Student Marks  */}

                    {/*  Leave Status  */}
                    <div className="col-xxl-4 col-xl-5 d-flex">
                        <div className="card flex-fill">
                            <div className="card-header d-flex align-items-center justify-content-between">
                                <h4 className="card-title">Leave Status</h4>
                                <div className="dropdown">
                                    <a href="javascript:void(0);" className="bg-white dropdown-toggle"
                                        data-bs-toggle="dropdown"><i className="ti ti-calendar me-2"></i>This Month
                                    </a>
                                    <ul className="dropdown-menu mt-2 p-3">
                                        <li>
                                            <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                This Month
                                            </a>
                                        </li>
                                        <li>
                                            <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                This Year
                                            </a>
                                        </li>
                                        <li>
                                            <a href="javascript:void(0);" className="dropdown-item rounded-1">
                                                Last Week
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="card-body">
                                <div className="bg-light-300 d-sm-flex align-items-center justify-content-between p-3 mb-3">
                                    <div className="d-flex align-items-center mb-2 mb-sm-0">
                                        <div className="avatar avatar-lg bg-danger-transparent flex-shrink-0 me-2"><i
                                                className="ti ti-brand-socket-io"></i></div>
                                        <div>
                                            <h6 className="mb-1">Emergency Leave</h6>
                                            <p>Date : 15 Jun 2024</p>
                                        </div>
                                    </div>
                                    <span className="badge bg-skyblue d-inline-flex align-items-center"><i
                                            className="ti ti-circle-filled fs-5 me-1"></i>Pending</span>
                                </div>
                                <div className="bg-light-300 d-sm-flex align-items-center justify-content-between p-3 mb-3">
                                    <div className="d-flex align-items-center mb-2 mb-sm-0">
                                        <div className="avatar avatar-lg bg-info-transparent flex-shrink-0 me-2"><i
                                                className="ti ti-medical-cross"></i></div>
                                        <div>
                                            <h6 className="mb-1">Medical Leave</h6>
                                            <p>Date : 15 Jun 2024</p>
                                        </div>
                                    </div>
                                    <span className="badge bg-success d-inline-flex align-items-center"><i
                                            className="ti ti-circle-filled fs-5 me-1"></i>Approved</span>
                                </div>
                                <div className="bg-light-300 d-sm-flex align-items-center justify-content-between p-3 mb-3">
                                    <div className="d-flex align-items-center mb-2 mb-sm-0">
                                        <div className="avatar avatar-lg bg-info-transparent flex-shrink-0 me-2"><i
                                                className="ti ti-medical-cross"></i></div>
                                        <div>
                                            <h6 className="mb-1">Medical Leave</h6>
                                            <p>Date : 16 Jun 2024</p>
                                        </div>
                                    </div>
                                    <span className="badge bg-danger d-inline-flex align-items-center"><i
                                            className="ti ti-circle-filled fs-5 me-1"></i>Declined</span>
                                </div>
                                <div className="bg-light-300 d-sm-flex align-items-center justify-content-between p-3">
                                    <div className="d-flex align-items-center mb-2 mb-sm-0">
                                        <div className="avatar avatar-lg bg-danger-transparent flex-shrink-0 me-2"><i
                                                className="ti ti-brand-socket-io"></i></div>
                                        <div>
                                            <h6 className="mb-1">Not Well</h6>
                                            <p>Date : 16 Jun 2024</p>
                                        </div>
                                    </div>
                                    <span className="badge bg-success d-inline-flex align-items-center"><i
                                            className="ti ti-circle-filled fs-5 me-1"></i>Approved</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*  /Leave Status  */}

                </div>
        {/*  /Page Wrapper  */}

        {/*  Add Event  */}
		<div className="modal fade" id="add_event">
			<div className="modal-dialog modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-header">
						<h4 className="modal-title">New Event</h4>
						<button type="button" className="btn-close custom-btn-close" data-bs-dismiss="modal" aria-label="Close">
							<i className="ti ti-x"></i>
						</button>
					</div>					
					<form action="teacher-dashboard.php">
						<div className="modal-body">		
							<div className="row">
								<div className="col-md-12">
									<div>
										<label className="form-label">Event For</label>
										<div className="d-flex align-items-center flex-wrap">
											<div className="form-check me-3 mb-3">
												<input className="form-check-input" type="radio" name="event" id="all" defaultChecked />
												<label className="form-check-label" htmlFor="all">
													All
												</label>
											</div>
											<div className="form-check me-3 mb-3">
												<input className="form-check-input" type="radio" name="event" id="students" />
												<label className="form-check-label" htmlFor="students">
													Students
												</label>
											</div>
											<div className="form-check me-3 mb-3">
												<input className="form-check-input" type="radio" name="event" id="staffs" />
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
															<input className="form-check-input" type="checkbox" />Admin
														</div>
														<div className="form-check form-check-sm mb-2">
															<input className="form-check-input" type="checkbox" defaultChecked />Teacher
														</div>
														<div className="form-check form-check-sm mb-2">
															<input className="form-check-input" type="checkbox" />Driver
														</div>										
													</div>
													<div className="col-md-6">
														<div className="form-check form-check-sm mb-2">
															<input className="form-check-input" type="checkbox" />Accountant
														</div>
														<div className="form-check form-check-sm mb-2">
															<input className="form-check-input" type="checkbox" />Librarian
														</div>
														<div className="form-check form-check-sm mb-2">
															<input className="form-check-input" type="checkbox" />Receptionist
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
									<input type="text" className="form-control" placeholder="Enter Title" />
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
											<input type="text" className="form-control datetimepicker" placeholder="15 May 2024" />
											<span className="cal-icon"><i className="ti ti-calendar"></i></span>
										</div>
									</div>											
								</div>									
								<div className="col-md-6">
									<div className="mb-3">
										<label className="form-label">End Date</label>
										<div className="date-pic">
											<input type="text" className="form-control datetimepicker" placeholder="21 May 2024" />
											<span className="cal-icon"><i className="ti ti-calendar"></i></span>
										</div>
									</div>											
								</div>								
								<div className="col-md-6">
									<div className="mb-3">
										<label className="form-label">Start Time</label>
										<div className="date-pic">
											<input type="text" className="form-control timepicker" placeholder="09:10 AM" />
											<span className="cal-icon"><i className="ti ti-clock"></i></span>
										</div>
									</div>											
								</div>							
								<div className="col-md-6">
									<div className="mb-3">
										<label className="form-label">End Time</label>
										<div className="date-pic">
											<input type="text" className="form-control timepicker" placeholder="12:50 PM" />
											<span className="cal-icon"><i className="ti ti-clock"></i></span>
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
													<input type="file" className="form-control image_sign" multiple />
												</div>
												<p className="mb-2">Fees_Structure.pdf</p>
											</div>
										</div>
									</div>
									<div className="mb-0">
										<label className="form-label">Message</label>
										<textarea className="form-control" rows="4" defaultValue="Meeting with Staffs on the Quality Improvement s and completion of syllabus before the August,  enhance the students health issue" />
									</div>
								</div>
							</div>
						</div>
						<div className="modal-footer">
							<a href="#" className="btn btn-light me-2" data-bs-dismiss="modal">Cancel</a>
							<button type="submit" className="btn btn-primary">Save Changes</button>
						</div>
					</form>
				</div>
			</div>
		</div>
		{/*  /Add Event  */}	
       
    {/*  /Main Wrapper  */}

    {/*  JAVASCRIPT  */}
    
    {/*  Owl Carousel JS  */}
    

    {/*  Chart JS  */}
    
    




    </>
  )
}
