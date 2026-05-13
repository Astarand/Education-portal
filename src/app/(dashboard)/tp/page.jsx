'use client';

import { useEffect } from  'react';
import PageHeader from '@/components/common/PageHeader';
import WelcomeCard from '@/components/common/WelcomeCard';
import { useDashboardStore } from  '@/store/dashboard.store';
import { useAuthStore } from  '@/store/auth.store';

export default function PartnerDashboard() {
  const { user } = useAuthStore();
  const { fetchDashboardData, isLoading } = useDashboardStore();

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
        title="Training Partner Dashboard" 
        breadcrumbs={[
          { label: 'Dashboard', href: '/' },
          { label: 'Training Partner Dashboard', active: true }
        ]} 
      />

      <WelcomeCard title={`Welcome, ${user?.name || 'Training Partner'}`} />
    </>
  );
}
