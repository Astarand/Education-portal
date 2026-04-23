"use client";

import { usePathname } from "next/navigation";

const superAdminHeaderHtml = `
  <div class="header">
    <div class="header-left active">
      <a href="/super-admin" class="logo logo-normal">
        <img src="/assets/img/logo.svg" alt="Logo">
      </a>
      <a href="/super-admin" class="logo-small">
        <img src="/assets/img/logo-small.svg" alt="Logo">
      </a>
      <a href="/super-admin" class="dark-logo">
        <img src="/assets/img/logo-dark.svg" alt="Logo">
      </a>
      <a id="toggle_btn" href="javascript:void(0);">
        <i class="ti ti-menu-deep"></i>
      </a>
    </div>

    <a id="mobile_btn" class="mobile_btn" href="#sidebar">
      <span class="bar-icon">
        <span></span>
        <span></span>
        <span></span>
      </span>
    </a>

    <div class="header-user">
      <div class="nav user-menu">
        <div class="nav-item nav-search-inputs me-auto">
          <div class="top-nav-search">
            <a href="javascript:void(0);" class="responsive-search">
              <i class="fa fa-search"></i>
            </a>
            <form action="#" class="dropdown">
              <div class="searchinputs" id="dropdownMenuClickable">
                <input type="text" placeholder="Search">
                <div class="search-addon">
                  <button type="submit"><i class="ti ti-command"></i></button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div class="d-flex align-items-center">
          <div class="dropdown me-2">
            <a href="#" class="btn btn-outline-light fw-normal bg-white d-flex align-items-center p-2" data-bs-toggle="dropdown" aria-expanded="false">
              <i class="ti ti-calendar-due me-1"></i>Academic Year : 2024 / 2025
            </a>
            <div class="dropdown-menu dropdown-menu-right">
              <a href="javascript:void(0);" class="dropdown-item d-flex align-items-center">Academic Year : 2023 / 2024</a>
              <a href="javascript:void(0);" class="dropdown-item d-flex align-items-center">Academic Year : 2022 / 2023</a>
              <a href="javascript:void(0);" class="dropdown-item d-flex align-items-center">Academic Year : 2021 / 2022</a>
            </div>
          </div>

          <div class="pe-1">
            <a href="#" id="dark-mode-toggle" class="dark-mode-toggle activate btn btn-outline-light bg-white btn-icon me-1">
              <i class="ti ti-moon"></i>
            </a>
            <a href="#" id="light-mode-toggle" class="dark-mode-toggle btn btn-outline-light bg-white btn-icon me-1">
              <i class="ti ti-brightness-up"></i>
            </a>
          </div>

          <div class="pe-1" id="notification_item">
            <a href="#" class="btn btn-outline-light bg-white btn-icon position-relative me-1" id="notification_popup">
              <i class="ti ti-bell"></i>
              <span class="notification-status-dot"></span>
            </a>
          </div>

          <div class="pe-1">
            <a href="#" class="btn btn-outline-light bg-white btn-icon position-relative me-1">
              <i class="ti ti-brand-hipchat"></i>
              <span class="chat-status-dot"></span>
            </a>
          </div>

          <div class="pe-1">
            <a href="#" class="btn btn-outline-light bg-white btn-icon me-1" id="btnFullscreen">
              <i class="ti ti-maximize"></i>
            </a>
          </div>

          <div class="dropdown ms-1">
            <a href="javascript:void(0);" class="dropdown-toggle d-flex align-items-center" data-bs-toggle="dropdown">
              <span class="avatar avatar-md rounded">
                <img src="/assets/img/profiles/avatar-27.jpg" alt="Img" class="img-fluid">
              </span>
            </a>
            <div class="dropdown-menu">
              <div class="d-block">
                <div class="d-flex align-items-center p-2">
                  <span class="avatar avatar-md me-2 online avatar-rounded">
                    <img src="/assets/img/profiles/avatar-27.jpg" alt="img">
                  </span>
                  <div>
                    <h6 class="">Kevin Larry</h6>
                    <p class="text-primary mb-0">Administrator</p>
                  </div>
                </div>
                <hr class="m-0">
                <a class="dropdown-item d-inline-flex align-items-center p-2" href="#"><i class="ti ti-user-circle me-2"></i>My Profile</a>
                <a class="dropdown-item d-inline-flex align-items-center p-2" href="#"><i class="ti ti-settings me-2"></i>Settings</a>
                <hr class="m-0">
                <a class="dropdown-item d-inline-flex align-items-center p-2" href="/login"><i class="ti ti-login me-2"></i>Logout</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="dropdown mobile-user-menu">
      <a href="javascript:void(0);" class="nav-link dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false"><i class="fa fa-ellipsis-v"></i></a>
      <div class="dropdown-menu dropdown-menu-end">
        <a class="dropdown-item" href="#">My Profile</a>
        <a class="dropdown-item" href="#">Settings</a>
        <a class="dropdown-item" href="/login">Logout</a>
      </div>
    </div>
  </div>
`;

export default function AppHeader() {
  const pathname = usePathname();
  const isSuperAdmin = pathname?.startsWith("/super-admin");

  if (isSuperAdmin) {
    return <div dangerouslySetInnerHTML={{ __html: superAdminHeaderHtml }} />;
  }

  return (
    <header className="platform-header">
      <div>
        <p className="platform-header__kicker">MEPSC Platform</p>
        <h1 className="platform-header__title">
          Multi-Level Training Management
        </h1>
      </div>
      <div className="platform-header__profile">Signed in user</div>
    </header>
  );
}
