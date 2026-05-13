"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { useSidebarStore } from "@/store/sidebarStore";

export default function Topbar() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { toggle } = useSidebarStore();

  const handleLogout = (e) => {
    e.preventDefault();
    console.log("Logging out...");
    logout();
    console.log("Cookies removed, redirecting to login via window.location");
    window.location.href = "/login";
  };

  return (
    <div className="header">
      {/* Logo */}
      <div className="header-left active">
        <Link href="/" className="logo logo-normal">
          <img loading="eager" src="/assets/img/logo.png" alt="Logo" />
        </Link>
        <Link href="/" className="logo-small">
          <img loading="eager" src="/assets/img/logo-small.svg" alt="Logo" />
        </Link>
        <Link href="/" className="dark-logo">
          <img loading="eager" src="/assets/img/logo-dark.svg" alt="Logo" />
        </Link>
        <a
          id="toggle_btn"
          href="#!"
          onClick={(e) => {
            e.preventDefault();
            toggle();
          }}
        >
          <i className="ti ti-menu-deep"></i>
        </a>
      </div>
      {/* /Logo */}

      <a
        id="mobile_btn"
        className="mobile_btn"
        href="#!"
        onClick={(e) => {
          e.preventDefault();
          toggle();
        }}
      >
        <span className="bar-icon">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </a>

      <div className="header-user">
        <div className="nav user-menu">
          {/* Search */}
          <div className="nav-item nav-search-inputs me-auto">
            <div className="top-nav-search">
              <a href="#!" className="responsive-search">
                <i className="fa fa-search"></i>
              </a>
              <form action="#" className="dropdown">
                <div className="searchinputs" id="dropdownMenuClickable">
                  <input type="text" placeholder="Search" />
                  <div className="search-addon">
                    <button type="button">
                      <i className="ti ti-command"></i>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          {/* /Search */}

          <div className="d-flex align-items-center">
            <div className="dropdown me-2">
              <a
                href="#!"
                className="btn btn-outline-light fw-normal bg-white d-flex align-items-center p-2"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="ti ti-calendar-due me-1"></i>Academic Year : 2024
                / 2025
              </a>
              <div className="dropdown-menu dropdown-menu-right">
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2026 / 2027
                </a>
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2025 / 2026
                </a>
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2024 / 2025
                </a>
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2023 / 2024
                </a>
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2022 / 2023
                </a>
                <a
                  href="#!"
                  className="dropdown-item d-flex align-items-center"
                >
                  Academic Year : 2021 / 2022
                </a>
              </div>
            </div>
            <div className="pe-1">
              <div className="dropdown">
                <a
                  href="#!"
                  className="btn btn-outline-light bg-white btn-icon me-1"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="ti ti-square-rounded-plus"></i>
                </a>
                <div className="dropdown-menu dropdown-menu-right border shadow-sm dropdown-md">
                  <div className="p-3 border-bottom">
                    <h5>Add New</h5>
                  </div>
                  <div className="p-3 pb-0">
                    <div className="row gx-2">
                      <div className="col-6">
                        <Link
                          href="/coming-soon"
                          className="d-block bg-primary-transparent ronded p-2 text-center mb-3 class-hover"
                        >
                          <div className="avatar avatar-lg mb-2">
                            <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-primary rounded-circle">
                              <i className="ti ti-school"></i>
                            </span>
                          </div>
                          <p className="text-dark">Students</p>
                        </Link>
                      </div>
                      <div className="col-6">
                        <Link
                          href="/coming-soon"
                          className="d-block bg-success-transparent ronded p-2 text-center mb-3 class-hover"
                        >
                          <div className="avatar avatar-lg mb-2">
                            <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-success rounded-circle">
                              <i className="ti ti-users"></i>
                            </span>
                          </div>
                          <p className="text-dark">Teachers</p>
                        </Link>
                      </div>
                      <div className="col-6">
                        <Link
                          href="/coming-soon"
                          className="d-block bg-warning-transparent ronded p-2 text-center mb-3 class-hover"
                        >
                          <div className="avatar avatar-lg rounded-circle mb-2">
                            <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-warning rounded-circle">
                              <i className="ti ti-users-group"></i>
                            </span>
                          </div>
                          <p className="text-dark">Staffs</p>
                        </Link>
                      </div>
                      <div className="col-6">
                        <Link
                          href="/coming-soon"
                          className="d-block bg-info-transparent ronded p-2 text-center mb-3 class-hover"
                        >
                          <div className="avatar avatar-lg mb-2">
                            <span className="d-inline-flex align-items-center justify-content-center w-100 h-100 bg-info rounded-circle">
                              <i className="ti ti-license"></i>
                            </span>
                          </div>
                          <p className="text-dark">Invoice</p>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pe-1">
              <a
                href="#!"
                id="dark-mode-toggle"
                className="dark-mode-toggle activate btn btn-outline-light bg-white btn-icon me-1"
              >
                <i className="ti ti-moon"></i>
              </a>
              <a
                href="#!"
                id="light-mode-toggle"
                className="dark-mode-toggle btn btn-outline-light bg-white btn-icon me-1"
              >
                <i className="ti ti-brightness-up"></i>
              </a>
            </div>
            <div className="pe-1" id="notification_item">
              <a
                href="#!"
                className="btn btn-outline-light bg-white btn-icon position-relative me-1"
                id="notification_popup"
              >
                <i className="ti ti-bell"></i>
                <span className="notification-status-dot"></span>
              </a>
              <div className="dropdown-menu dropdown-menu-end notification-dropdown p-4">
                <div className="d-flex align-items-center justify-content-between border-bottom p-0 pb-3 mb-3">
                  <h4 className="notification-title">Notifications (2)</h4>
                  <div className="d-flex align-items-center">
                    <a href="#!" className="text-primary fs-15 me-3 lh-1">
                      Mark all
                    </a>
                    <div className="dropdown">
                      <a
                        href="#!"
                        className="bg-white dropdown-toggle"
                        data-bs-toggle="dropdown"
                      >
                        <i className="ti ti-calendar-due me-1"></i>Today
                      </a>
                      <ul className="dropdown-menu mt-2 p-3">
                        <li>
                          <a href="#!" className="dropdown-item rounded-1">
                            This Week
                          </a>
                        </li>
                        <li>
                          <a href="#!" className="dropdown-item rounded-1">
                            Last Week
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="noti-content">
                  <div className="d-flex flex-column">
                    <div className="border-bottom mb-3 pb-3">
                      <Link href="/activities">
                        <div className="d-flex">
                          <span className="avatar avatar-lg me-2 flex-shrink-0">
                            <img
                              loading="lazy"
                              src="/assets/img/profiles/avatar-27.jpg"
                              alt="Profile"
                            />
                          </span>
                          <div className="flex-grow-1">
                            <p className="mb-1">
                              <span className="text-dark fw-semibold">
                                Shawn
                              </span>{" "}
                              performance in Math is below the threshold.
                            </p>
                            <span>Just Now</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                    <div className="border-bottom mb-3 pb-3">
                      <Link href="/activities" className="pb-0">
                        <div className="d-flex">
                          <span className="avatar avatar-lg me-2 flex-shrink-0">
                            <img
                              loading="lazy"
                              src="/assets/img/profiles/avatar-23.jpg"
                              alt="Profile"
                            />
                          </span>
                          <div className="flex-grow-1">
                            <p className="mb-1">
                              <span className="text-dark fw-semibold">
                                Sylvia
                              </span>{" "}
                              added appointment on 02:00 PM
                            </p>
                            <span>10 mins ago</span>
                            <div className="d-flex justify-content-start align-items-center mt-1">
                              <span className="btn btn-light btn-sm me-2">
                                Deny
                              </span>
                              <span className="btn btn-primary btn-sm">
                                Approve
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                    <div className="border-bottom mb-3 pb-3">
                      <Link href="/activities">
                        <div className="d-flex">
                          <span className="avatar avatar-lg me-2 flex-shrink-0">
                            <img
                              loading="lazy"
                              src="/assets/img/profiles/avatar-25.jpg"
                              alt="Profile"
                            />
                          </span>
                          <div className="flex-grow-1">
                            <p className="mb-1">
                              New student record{" "}
                              <span className="text-dark fw-semibold">
                                {" "}
                                George
                              </span>{" "}
                              is created by{" "}
                              <span className="text-dark fw-semibold">
                                {" "}
                                Teressa
                              </span>
                            </p>
                            <span>2 hrs ago</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                    <div className="border-0 mb-3 pb-0">
                      <Link href="/activities">
                        <div className="d-flex">
                          <span className="avatar avatar-lg me-2 flex-shrink-0">
                            <img
                              loading="lazy"
                              src="/assets/img/profiles/avatar-01.jpg"
                              alt="Profile"
                            />
                          </span>
                          <div className="flex-grow-1">
                            <p className="mb-1">
                              A new teacher record for{" "}
                              <span className="text-dark fw-semibold">
                                Elisa
                              </span>
                            </p>
                            <span>09:45 AM</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="d-flex p-0">
                  <a href="#!" className="btn btn-light w-100 me-2">
                    Cancel
                  </a>
                  <Link href="/activities" className="btn btn-primary w-100">
                    View All
                  </Link>
                </div>
              </div>
            </div>
            <div className="pe-1">
              <Link
                href="/chat"
                className="btn btn-outline-light bg-white btn-icon position-relative me-1"
              >
                <i className="ti ti-brand-hipchat"></i>
                <span className="chat-status-dot"></span>
              </Link>
            </div>
            <div className="pe-1">
              <a
                href="#!"
                className="btn btn-outline-light bg-white btn-icon me-1"
                id="btnFullscreen"
              >
                <i className="ti ti-maximize"></i>
              </a>
            </div>
            <div className="dropdown ms-1">
              <a
                href="#!"
                className="dropdown-toggle d-flex align-items-center"
                data-bs-toggle="dropdown"
              >
                <span className="avatar avatar-md rounded">
                  <img
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = "/assets/img/profiles/avatar-27.jpg";
                    }}
                    src={user?.avatar || "/assets/img/profiles/avatar-27.jpg"}
                    alt="Img"
                    className="img-fluid"
                  />
                </span>
              </a>
              <div className="dropdown-menu">
                <div className="d-block">
                  <div className="d-flex align-items-center p-2">
                    <span className="avatar avatar-md me-2 online avatar-rounded">
                      <img
                        loading="lazy"
                        onError={(e) => {
                          e.target.src = "/assets/img/profiles/avatar-27.jpg";
                        }}
                        src={
                          user?.avatar || "/assets/img/profiles/avatar-27.jpg"
                        }
                        alt="img"
                      />
                    </span>
                    <div>
                      <h6 className="">{user?.name || "Guest User"}</h6>
                      <p className="text-primary mb-0">
                        {user?.role
                          ? user.role.charAt(0).toUpperCase() +
                            user.role.slice(1)
                          : "User"}
                      </p>
                    </div>
                  </div>
                  <hr className="m-0" />
                  <Link
                    className="dropdown-item d-inline-flex align-items-center p-2"
                    href="/coming-soon"
                  >
                    {" "}
                    <i className="ti ti-user-circle me-2"></i>My Profile
                  </Link>
                  <Link
                    className="dropdown-item d-inline-flex align-items-center p-2"
                    href="/coming-soon"
                  >
                    <i className="ti ti-settings me-2"></i>Settings
                  </Link>
                  <hr className="m-0" />
                  <button
                    type="button"
                    className="dropdown-item d-inline-flex align-items-center p-2 border-0 bg-transparent w-100"
                    onClick={handleLogout}
                  >
                    <i className="ti ti-login me-2"></i>Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="dropdown mobile-user-menu">
        <a
          href="#!"
          className="nav-link dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="fa fa-ellipsis-v"></i>
        </a>
        <div className="dropdown-menu dropdown-menu-end">
          <Link className="dropdown-item" href="/coming-soon">
            My Profile
          </Link>
          <Link className="dropdown-item" href="/coming-soon">
            Settings
          </Link>
          <button
            type="button"
            className="dropdown-item border-0 bg-transparent w-100 text-start"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
      {/* /Mobile Menu */}
    </div>
  );
}
