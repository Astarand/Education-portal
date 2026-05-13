'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TraineeIndex() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/trainee/dashboard');
  }, [router]);
  return null;
}
