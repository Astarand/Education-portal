'use client'
import { useEffect } from  'react'
import Topbar from './Topbar'
import { useSidebarStore } from  '@/store/sidebarStore'

export default function DashboardWrapper({ children, sidebar }) {
  const { isOpen } = useSidebarStore()

  useEffect(() => {
    // Robust check for document and body to prevent "Cannot read properties of null (reading 'classList')"
    if (typeof document !== 'undefined' && document.body) {
      try {
        if (!isOpen) {
          document.body.classList.add('mini-sidebar');
        } else {
          document.body.classList.remove('mini-sidebar');
        }
      } catch (err) {
        console.error("Error manipulating document.body.classList:", err);
      }
    }
  }, [isOpen]);

  return (
    <div className={`main-wrapper ${!isOpen ? 'slide-nav' : ''}`}>
      <Topbar />
      {sidebar}
      <div className="page-wrapper" style={{ marginLeft: isOpen ? '252px' : '80px', paddingLeft: '0px' }}>
        <div className="content">
          {children}
        </div>
      </div>
    </div>
  )
}
