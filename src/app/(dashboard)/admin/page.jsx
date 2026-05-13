'use client';

import { useEffect } from  'react';
import PageHeader from '@/components/common/PageHeader';
import WelcomeCard from '@/components/common/WelcomeCard';
import { useDashboardStore } from  '@/store/dashboard.store';
import { useAuthStore } from  '@/store/auth.store';

export default function AdminDashboard() {
  const { user } = useAuthStore();
  const { stats, fetchDashboardData, isLoading } = useDashboardStore();

  useEffect(() => {
    if (user?.role) {
      fetchDashboardData(user.role);
    }
  }, [user?.role, fetchDashboardData]);

  if (isLoading) {
    return <div className="text-center p-5"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;
  }

  return (
    <>
      <PageHeader 
        title="Admin Dashboard" 
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Admin Dashboard', active: true }
        ]} 
      />

      <WelcomeCard title={`Welcome Back, ${user?.name || 'Admin'}`} />

      <div className="row">
        {/* Total Students */}
        <div className="col-xxl-3 col-sm-6 d-flex">
          <div className="card flex-fill animate-card border-0">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="avatar avatar-xl bg-danger-transparent me-2 p-1">
                  <img loading="lazy" src="/assets/img/icons/student.svg" alt="img" />
                </div>
                <div className="overflow-hidden flex-fill">
                  <div className="d-flex align-items-center justify-content-between">
                    <h2 className="counter">{stats.totalStudents}</h2>
                    <span className="badge bg-danger">1.2%</span>
                  </div>
                  <p>Total Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* We can add Total Teachers, etc. based on the stats in the future */}
      </div>
    </>
  );
}
