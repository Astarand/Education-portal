'use client'

export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout-wrapper" style={{ 
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', 
      minHeight: '100vh' 
    }}>
      {children}
      <style jsx global>{`
        body {
          background: #f5f7fa !important;
        }
        .account-page {
          background: transparent !important;
        }
      `}</style>
    </div>
  )
}
