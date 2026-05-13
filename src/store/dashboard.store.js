import { create } from  'zustand';
  attendance: {
    totalDays: number;
    present: number;
    absent: number;
    halfday: number;
    late: number;
  };
  schedule: Array<{
    id: string;
    type: string;
    time: string;
    status: 'Completed' | 'Inprogress' | 'Pending';
    instructorImage: string;
  }>;
  fetchDashboardData: (role) => Promise<void>;
  isLoading: boolean;
}

export const useDashboardStore = create((set) => ({
  stats: {
    totalStudents: 0,
    totalTeachers,
    activeBatches: 0,
    completedCourses,
  },
  attendance: {
    totalDays: 0,
    present,
    absent: 0,
    halfday,
    late: 0,
  },
  schedule,
  isLoading: false,

  fetchDashboardData: async (role) => {
    set({ isLoading: true });
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock data based on role
    if (role === 'student') {
      set({
        stats: { totalStudents: 1, totalTeachers, activeBatches: 1, completedCourses: 2 },
        attendance: { totalDays: 28, present, absent: 2, halfday, late: 1 },
        schedule: [
          { id: '1', type: 'Lecture: Web Development', time: '09:00 - 11:45 AM', status: 'Completed', instructorImage: '/assets/img/parents/parent-07.jpg' },
          { id: '2', type: 'Break', time: '11:45 - 12:30 PM', status: 'Completed', instructorImage: '/assets/img/parents/parent-02.jpg' },
          { id: '3', type: 'Lab: React Fundamentals', time: '12:30 - 03:30 PM', status: 'Inprogress', instructorImage: '/assets/img/profiles/avatar-17.jpg' },
          { id: '4', type: 'Q&A Session', time: '03:45 - 04:30 PM', status: 'Pending', instructorImage: '/assets/img/profiles/avatar-18.jpg' },
        ],
        isLoading,
      });
    } else if (role === 'admin' || role === 'superadmin') {
      set({
        stats: { totalStudents: 3654, totalTeachers, activeBatches: 24, completedCourses: 150 },
        attendance: { totalDays: 30, present, absent: 500, halfday, late: 54 },
        schedule,
        isLoading: false,
      });
    } else {
      set({
        stats: { totalStudents: 120, totalTeachers, activeBatches: 5, completedCourses: 20 },
        attendance: { totalDays: 30, present, absent: 15, halfday, late: 2 },
        schedule,
        isLoading: false,
      });
    }
  },
}));
