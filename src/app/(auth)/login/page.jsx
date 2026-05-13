'use client'

import { useState } from  'react'
import { useRouter } from  'next/navigation'
import { useForm } from  'react-hook-form'
import { zodResolver } from  '@hookform/resolvers/zod'
import { z } from  'zod'
import { useAuthStore } from  '@/store/authStore'
import Link from 'next/link'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
})

export default function LoginPage() {
  const router = useRouter()
  const { login, error, clearError } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data) => {
    console.log('Form submitted:', data)
    setIsSubmitting(true)
    clearError()
    
    try {
      const success = await login(data.email, data.password)
      console.log('Login success:', success)
      
      if (success) {
        // We can get the role directly from the user object in store if needed
        // but checking cookies or store user
        const user = useAuthStore.getState().user
        if (user) {
          const path = `/` + user.role + `/dashboard`
          router.push(path)
        }
      }
    } catch (err) {
      console.error('Login error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="main-wrapper account-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 mx-auto">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="d-flex flex-column justify-content-between vh-100">
                <div className="mx-auto p-4 text-center">
                  <img loading="eager" src="/assets/img/logo.png" className="img-fluid" alt="Logo" width="150" />
                </div>
                <div className="card">
                  <div className="card-body p-4">
                    <div className="mb-4">
                      <h2 className="mb-2">Welcome</h2>
                      <p className="mb-0">Please enter your details to sign in</p>
                    </div>
                    
                    <div className="mt-4">
                      <div className="d-flex align-items-center justify-content-center flex-wrap">
                        <div className="text-center me-2 flex-fill">
                          <a href="#!" className="bg-primary br-10 p-2 btn btn-primary d-flex align-items-center justify-content-center">
                            <img loading="eager" className="img-fluid m-1" src="/assets/img/icons/facebook-logo.svg" alt="Facebook" />
                          </a>
                        </div>
                        <div className="text-center me-2 flex-fill">
                          <a href="#!" className="br-10 p-2 btn btn-outline-light d-flex align-items-center justify-content-center">
                            <img loading="eager" className="img-fluid m-1" src="/assets/img/icons/google-logo.svg" alt="Google" />
                          </a>
                        </div>
                        <div className="text-center flex-fill">
                          <a href="#!" className="bg-dark br-10 p-2 btn btn-dark d-flex align-items-center justify-content-center">
                            <img loading="eager" className="img-fluid m-1" src="/assets/img/icons/apple-logo.svg" alt="Apple" />
                          </a>
                        </div>
                      </div>
                    </div>
                    
                    <div className="login-or">
                      <span className="span-or">Or</span>
                    </div>

                    <div className="mb-3">
                      {error && (
                        <div className="alert alert-danger">{error}</div>
                      )}
                      
                      <label className="form-label">Email Address</label>
                      <div className="input-icon mb-3 position-relative">
                        <span className="input-icon-addon">
                          <i className="ti ti-mail"></i>
                        </span>
                        <input 
                          type="email" 
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          {...register('email')}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
                      </div>

                      <label className="form-label">Password</label>
                      <div className="pass-group mb-3 position-relative">
                        <input 
                          type={showPassword ? "text" : "password"} 
                          className={`pass-input form-control ${errors.password ? 'is-invalid' : ''}`}
                          {...register('password')}
                        />
                        <span 
                          className={`ti toggle-password ${showPassword ? 'ti-eye' : 'ti-eye-off'}`} 
                          onClick={() => setShowPassword(!showPassword)}
                          style={{ cursor: 'pointer', position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)' }}
                        ></span>
                        {errors.password && <div className="invalid-feedback">{errors.password.message}</div>}
                      </div>
                    </div>

                    <div className="form-wrap form-wrap-checkbox mb-3">
                      <div className="d-flex align-items-center">
                        <div className="form-check form-check-md mb-0">
                          <input className="form-check-input mt-0" type="checkbox" id="rememberMe" />
                        </div>
                        <label className="ms-1 mb-0" htmlFor="rememberMe">Remember Me</label>
                      </div>
                      <div className="text-end">
                        <Link href="#!" className="link-danger">Forgot Password?</Link>
                      </div>
                    </div>

                    <div className="mb-3">
                      <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                      </button>
                    </div>

                    <div className="text-center">
                      <h6 className="fw-normal text-dark mb-0">
                        Don’t have an account? <Link href="/register" className="hover-a">Create Account</Link>
                      </h6>
                    </div>
                  </div>
                </div>
                <div className="p-4 text-center">
                  <p className="mb-0">Copyright &copy; 2026 - MEPSC Design by ClicknGo TechService Pvt.Ltd</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
