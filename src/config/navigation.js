import { Role } from  '@/types/auth.types';

export ;
  children?: NavItem[];
}

export 

export type NavigationConfig = Record<Role, NavGroup[]>;

export const navigation= {
  superadmin: [
    {
      header: 'Main',
      items: [
        { title: 'Dashboard', href: '/superadmin', icon: 'ti ti-layout-dashboard' },
      ],
    },
  ],
  admin: [
    {
      header: 'Main',
      items: [
        { title: 'Dashboard', href: '/admin', icon: 'ti ti-layout-dashboard' },
      ],
    },
    {
      header: '👨‍🎓 Trainees',
      items: [
        { title: 'Trainee List', href: '/admin/students', icon: 'ti ti-users' },
        { title: 'Enrollment', href: '#', icon: 'ti ti-user-plus' },
        { title: 'Attendance Marking', href: '#', icon: 'ti ti-calendar-check' },
      ],
    },
  ],
  tp: [
    {
      header: 'Main',
      items: [
        { title: 'Dashboard', href: '/tp', icon: 'ti ti-layout-dashboard' },
      ],
    },
  ],
  tc: [
    {
      header: 'Main',
      items: [
        { title: 'Dashboard', href: '/tc', icon: 'ti ti-layout-dashboard' },
      ],
    },
    {
      header: '🏫 Centre Management',
      items: [
        { title: 'Centre Profile', href: '#', icon: 'ti ti-building' },
        { title: 'Infrastructure', href: '#', icon: 'ti ti-home-cog' },
        { title: 'Accreditation Status', href: '#', icon: 'ti ti-award' },
        { title: 'Inspection Schedule', href: '#', icon: 'ti ti-calendar-event' },
      ],
    },
    {
      header: '📚 Batches & Training',
      items: [
        {
          title: 'Batches',
          icon: 'ti ti-layout-grid',
          children: [
            { title: 'Batch List', href: '#' },
            { title: 'Create Batch', href: '#' },
            { title: 'Batch Schedule', href: '#' },
            { title: 'Batch Performance', href: '#' },
          ],
        },
        {
          title: 'Courses',
          icon: 'ti ti-book',
          children: [
            { title: 'Course Catalog', href: '#' },
            { title: 'Curriculum', href: '#' },
          ],
        },
        {
          title: 'Training Delivery',
          icon: 'ti ti-presentation',
          children: [
            { title: 'Online Sessions', href: '#' },
            { title: 'Offline Sessions', href: '#' },
            { title: 'Training Logs', href: '#' },
          ],
        },
      ],
    },
    {
      header: '👨‍🎓 Trainees',
      items: [
        { title: 'Trainee List', href: '/admin/students', icon: 'ti ti-users' },
        { title: 'Enrollment', href: '#', icon: 'ti ti-user-plus' },
        { title: 'Attendance Marking', href: '#', icon: 'ti ti-calendar-check' },
        { title: 'Attendance Reports', href: '#', icon: 'ti ti-report' },
        { title: 'Dropout Tracking', href: '#', icon: 'ti ti-user-minus' },
      ],
    },
    {
      header: '👩‍🏫 Trainers',
      items: [
        { title: 'Trainer List', href: '#', icon: 'ti ti-user-check' },
        { title: 'Trainer Allocation', href: '#', icon: 'ti ti-user-cog' },
        { title: 'Trainer Schedule', href: '#', icon: 'ti ti-calendar-time' },
        { title: 'Trainer Documents', href: '#', icon: 'ti ti-file-certificate' },
      ],
    },
  ],
  teacher: [
    {
      header: 'Main',
      items: [
        { title: 'Dashboard', href: '/teacher', icon: 'ti ti-layout-dashboard' },
      ],
    },
  ],
  student: [
    {
      header: 'Dashboard',
      items: [
        { title: 'Overview', href: '/student', icon: 'ti ti-layout-dashboard' },
        { title: 'Notice', href: '#', icon: 'ti ti-speakerphone', badge: { text: 'NEW', class: 'bg-danger text-white ms-2' } },
      ],
    },
    {
      header: 'My Learning',
      items: [
        { title: 'My Courses', href: '#', icon: 'ti ti-book' },
        { title: 'My Batch', href: '#', icon: 'ti ti-layout-grid' },
        { title: 'Training Schedule', href: '#', icon: 'ti ti-calendar-time' },
      ],
    },
    {
      header: 'Attendance & Progress',
      items: [
        { title: 'Attendance Records', href: '#', icon: 'ti ti-calendar-check' },
        { title: 'Progress Tracking', href: '#', icon: 'ti ti-chart-line' },
      ],
    },
    {
      header: 'Assessments & Exams',
      items: [
        { title: 'Assessments', href: '#', icon: 'ti ti-file-check' },
        { title: 'Exams', href: '#', icon: 'ti ti-clipboard-check' },
        { title: 'Results', href: '#', icon: 'ti ti-star' },
      ],
    },
    {
      header: 'Certification',
      items: [
        { title: 'My Certificates', href: '#', icon: 'ti ti-certificate' },
      ],
    },
    {
      header: 'Career & Placement',
      items: [
        { title: 'Job Opportunities', href: '#', icon: 'ti ti-briefcase-2' },
        { title: 'My Applications', href: '#', icon: 'ti ti-file-text' },
        { title: 'Placement Status', href: '#', icon: 'ti ti-chart-dots' },
      ],
    },
    {
      header: 'Documents',
      items: [
        { title: 'My Documents', href: '#', icon: 'ti ti-folder' },
      ],
    },
    {
      header: 'Profile & Settings',
      items: [
        { title: 'My Profile', href: '#', icon: 'ti ti-user' },
        { title: 'Notification Settings', href: '#', icon: 'ti ti-bell' },
        { title: 'Change Password', href: '#', icon: 'ti ti-lock' },
      ],
    },
    {
      header: 'Support',
      items: [
        { title: 'Helpdesk', href: '#', icon: 'ti ti-help' },
        { title: 'My Tickets', href: '#', icon: 'ti ti-ticket' },
      ],
    },
  ],
};
