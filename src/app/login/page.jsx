"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    document.body.classList.add("account-page");

    return () => {
      document.body.classList.remove("account-page");
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    router.push("/super-admin");
  };

  return (
    <div className="main-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 mx-auto">
            <form method="post" onSubmit={handleSubmit}>
              <div className="d-flex flex-column justify-content-between vh-100">
                <div className="mx-auto p-4 text-center">
                  <img
                    src="/assets/img/logo.svg"
                    className="img-fluid"
                    alt="Logo"
                    width="150"
                  />
                </div>

                <div className="card">
                  <div className="card-body p-4">
                    <div className="mb-4">
                      <h2 className="mb-2">Welcome</h2>
                      <p className="mb-0">
                        Please enter your details to sign in
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="d-flex align-items-center justify-content-center flex-wrap">
                        <div className="text-center me-2 flex-fill">
                          <a
                            href="#"
                            className="bg-primary br-10 p-2 btn btn-primary d-flex align-items-center justify-content-center"
                          >
                            <img
                              className="img-fluid m-1"
                              src="/assets/img/icons/facebook-logo.svg"
                              alt="Facebook"
                            />
                          </a>
                        </div>
                        <div className="text-center me-2 flex-fill">
                          <a
                            href="#"
                            className="br-10 p-2 btn btn-outline-light d-flex align-items-center justify-content-center"
                          >
                            <img
                              className="img-fluid m-1"
                              src="/assets/img/icons/google-logo.svg"
                              alt="Google"
                            />
                          </a>
                        </div>
                        <div className="text-center flex-fill">
                          <a
                            href="#"
                            className="bg-dark br-10 p-2 btn btn-dark d-flex align-items-center justify-content-center"
                          >
                            <img
                              className="img-fluid m-1"
                              src="/assets/img/icons/apple-logo.svg"
                              alt="Apple"
                            />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="login-or">
                      <span className="span-or">Or</span>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Email Address</label>
                      <div className="input-icon mb-3 position-relative">
                        <span className="input-icon-addon">
                          <i className="ti ti-mail"></i>
                        </span>
                        <input
                          type="email"
                          name="email"
                          className="form-control"
                          required
                        />
                      </div>

                      <label className="form-label">Password</label>
                      <div className="pass-group">
                        <input
                          type="password"
                          name="password"
                          className="pass-input form-control"
                          required
                        />
                        <span className="ti toggle-password ti-eye-off"></span>
                      </div>
                    </div>

                    <div className="form-wrap form-wrap-checkbox mb-3">
                      <div className="d-flex align-items-center">
                        <div className="form-check form-check-md mb-0">
                          <input
                            className="form-check-input mt-0"
                            type="checkbox"
                          />
                        </div>
                        <p className="ms-1 mb-0">Remember Me</p>
                      </div>
                      <div className="text-end">
                        <Link href="#" className="link-danger">
                          Forgot Password?
                        </Link>
                      </div>
                    </div>

                    <div className="mb-3">
                      <button type="submit" className="btn btn-primary w-100">
                        Sign In
                      </button>
                    </div>

                    <div className="text-center">
                      <h6 className="fw-normal text-dark mb-0">
                        Don&apos;t have an account?{" "}
                        <Link href="#">Create Account</Link>
                      </h6>
                    </div>
                  </div>
                </div>

                <div className="p-4 text-center">
                  <p className="mb-0">
                    Copyright © 2026 - MEPSC Design by ClicknGo TechService
                    Pvt.Ltd
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
