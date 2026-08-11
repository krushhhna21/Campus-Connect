import type {
  User, Student, Faculty, Course, AttendanceRecord,
  Assignment, Submission, Grade, Fee, Announcement,
  Message, LeaveRequest, Notification, DashboardStats,
  AttendanceTrend, CourseAttendance
} from '../types';

export const DEMO_ACCOUNTS = {
  student: { email: 'student@campus.edu', password: 'student123', role: 'student' },
  faculty: { email: 'faculty@campus.edu', password: 'faculty123', role: 'faculty' },
  admin:   { email: 'admin@campus.edu',   password: 'admin123',   role: 'admin'   },
};

export const mockUsers: User[] = [
  { id: 'u1', name: 'Arjun Sharma', email: 'student@campus.edu', role: 'student', department: 'Computer Science', avatarUrl: '', createdAt: '2024-08-01' },
  { id: 'u2', name: 'Dr. Priya Nair', email: 'faculty@campus.edu', role: 'faculty', department: 'Computer Science', avatarUrl: '', createdAt: '2022-06-15' },
  { id: 'u3', name: 'Admin Rajesh Kumar', email: 'admin@campus.edu', role: 'admin', department: 'Administration', avatarUrl: '', createdAt: '2020-01-10' },
  { id: 'u4', name: 'Sneha Patel', email: 'sneha@campus.edu', role: 'student', department: 'Electronics', avatarUrl: '', createdAt: '2024-08-01' },
  { id: 'u5', name: 'Rohit Verma', email: 'rohit@campus.edu', role: 'student', department: 'Computer Science', avatarUrl: '', createdAt: '2024-08-01' },
  { id: 'u6', name: 'Prof. Anil Desai', email: 'anil@campus.edu', role: 'faculty', department: 'Mathematics', avatarUrl: '', createdAt: '2021-07-20' },
];

export const mockStudents: Student[] = [
  { id: 'u1', name: 'Arjun Sharma', email: 'student@campus.edu', role: 'student', department: 'Computer Science', avatarUrl: '', createdAt: '2024-08-01', rollNo: 'CS2024001', semester: 5, section: 'A', cgpa: 8.4 },
  { id: 'u4', name: 'Sneha Patel', email: 'sneha@campus.edu', role: 'student', department: 'Electronics', avatarUrl: '', createdAt: '2024-08-01', rollNo: 'EC2024002', semester: 5, section: 'B', cgpa: 9.1 },
  { id: 'u5', name: 'Rohit Verma', email: 'rohit@campus.edu', role: 'student', department: 'Computer Science', avatarUrl: '', createdAt: '2024-08-01', rollNo: 'CS2024003', semester: 5, section: 'A', cgpa: 7.8 },
];

export const mockCourses: Course[] = [
  { id: 'c1', name: 'Data Structures & Algorithms', code: 'CS301', department: 'Computer Science', credits: 4, facultyId: 'u2', facultyName: 'Dr. Priya Nair' },
  { id: 'c2', name: 'Database Management Systems', code: 'CS302', department: 'Computer Science', credits: 4, facultyId: 'u2', facultyName: 'Dr. Priya Nair' },
  { id: 'c3', name: 'Operating Systems', code: 'CS303', department: 'Computer Science', credits: 3, facultyId: 'u6', facultyName: 'Prof. Anil Desai' },
  { id: 'c4', name: 'Computer Networks', code: 'CS304', department: 'Computer Science', credits: 3, facultyId: 'u2', facultyName: 'Dr. Priya Nair' },
  { id: 'c5', name: 'Discrete Mathematics', code: 'MA301', department: 'Mathematics', credits: 3, facultyId: 'u6', facultyName: 'Prof. Anil Desai' },
  { id: 'c6', name: 'Web Technologies', code: 'CS305', department: 'Computer Science', credits: 2, facultyId: 'u2', facultyName: 'Dr. Priya Nair' },
];

export const mockAttendance: AttendanceRecord[] = [
  { id: 'a1', studentId: 'u1', courseId: 'c1', date: '2025-01-06', status: 'present', courseName: 'Data Structures & Algorithms' },
  { id: 'a2', studentId: 'u1', courseId: 'c1', date: '2025-01-07', status: 'present', courseName: 'Data Structures & Algorithms' },
  { id: 'a3', studentId: 'u1', courseId: 'c1', date: '2025-01-08', status: 'absent', courseName: 'Data Structures & Algorithms' },
  { id: 'a4', studentId: 'u1', courseId: 'c2', date: '2025-01-06', status: 'present', courseName: 'Database Management Systems' },
  { id: 'a5', studentId: 'u1', courseId: 'c2', date: '2025-01-07', status: 'late', courseName: 'Database Management Systems' },
  { id: 'a6', studentId: 'u1', courseId: 'c3', date: '2025-01-06', status: 'present', courseName: 'Operating Systems' },
];

export const mockCourseAttendance: CourseAttendance[] = [
  { courseCode: 'CS301', courseName: 'Data Structures & Algorithms', present: 28, total: 34, percentage: 82 },
  { courseCode: 'CS302', courseName: 'Database Management Systems', present: 32, total: 36, percentage: 89 },
  { courseCode: 'CS303', courseName: 'Operating Systems', present: 25, total: 30, percentage: 83 },
  { courseCode: 'CS304', courseName: 'Computer Networks', present: 20, total: 28, percentage: 71 },
  { courseCode: 'MA301', courseName: 'Discrete Mathematics', present: 29, total: 32, percentage: 91 },
  { courseCode: 'CS305', courseName: 'Web Technologies', present: 18, total: 20, percentage: 90 },
];

export const mockAssignments: Assignment[] = [
  { id: 'asgn1', courseId: 'c1', courseName: 'Data Structures & Algorithms', title: 'Binary Tree Traversal Implementation', description: 'Implement all tree traversal algorithms using C++', dueDate: '2025-02-15', maxMarks: 20 },
  { id: 'asgn2', courseId: 'c2', courseName: 'Database Management Systems', title: 'ER Diagram & Normalization', description: 'Design an ER diagram for a library system and normalize to 3NF', dueDate: '2025-02-10', maxMarks: 25 },
  { id: 'asgn3', courseId: 'c6', courseName: 'Web Technologies', title: 'Build a REST API', description: 'Create a RESTful API using Node.js and Express', dueDate: '2025-02-20', maxMarks: 30 },
  { id: 'asgn4', courseId: 'c4', courseName: 'Computer Networks', title: 'Network Protocol Analysis', description: 'Capture and analyze packets using Wireshark', dueDate: '2025-01-30', maxMarks: 15 },
];

export const mockGrades: Grade[] = [
  { courseId: 'c1', courseName: 'Data Structures & Algorithms', courseCode: 'CS301', credits: 4, grade: 'A', gradePoints: 9, marks: 87, maxMarks: 100, semester: 4 },
  { courseId: 'c2', courseName: 'Database Management Systems', courseCode: 'CS302', credits: 4, grade: 'A+', gradePoints: 10, marks: 94, maxMarks: 100, semester: 4 },
  { courseId: 'c3', courseName: 'Operating Systems', courseCode: 'CS303', credits: 3, grade: 'B+', gradePoints: 8, marks: 78, maxMarks: 100, semester: 4 },
  { courseId: 'c5', courseName: 'Discrete Mathematics', courseCode: 'MA301', credits: 3, grade: 'A', gradePoints: 9, marks: 85, maxMarks: 100, semester: 4 },
  { courseId: 'c6', courseName: 'Web Technologies', courseCode: 'CS305', credits: 2, grade: 'O', gradePoints: 10, marks: 96, maxMarks: 100, semester: 4 },
];

export const mockFees: Fee[] = [
  { id: 'f1', studentId: 'u1', title: 'Tuition Fee - Semester 5', amount: 45000, dueDate: '2025-01-31', status: 'paid', paidAt: '2025-01-15' },
  { id: 'f2', studentId: 'u1', title: 'Library Fee', amount: 2000, dueDate: '2025-01-31', status: 'paid', paidAt: '2025-01-15' },
  { id: 'f3', studentId: 'u1', title: 'Laboratory Fee', amount: 8000, dueDate: '2025-02-28', status: 'pending' },
  { id: 'f4', studentId: 'u1', title: 'Sports & Cultural Fee', amount: 1500, dueDate: '2025-01-20', status: 'overdue' },
];

export const mockAnnouncements: Announcement[] = [
  { id: 'an1', authorId: 'u3', authorName: 'Admin Rajesh Kumar', title: 'Semester Examination Schedule Released', body: 'The timetable for Semester 5 end-semester exams has been published. Exams commence from March 10, 2025. Students are advised to download their hall tickets from the portal by March 1, 2025.', targetRole: 'all', createdAt: '2025-01-20T09:00:00Z', priority: 'high' },
  { id: 'an2', authorId: 'u2', authorName: 'Dr. Priya Nair', title: 'DSA Assignment Deadline Extended', body: 'The deadline for Binary Tree Traversal assignment has been extended to February 20, 2025, due to the upcoming cultural fest. Please submit via the portal.', targetRole: 'student', createdAt: '2025-01-18T14:30:00Z', priority: 'medium' },
  { id: 'an3', authorId: 'u3', authorName: 'Admin Rajesh Kumar', title: 'TechFest 2025 – Registration Open', body: 'Annual TechFest 2025 registrations are now open. Events include Hackathon, Paper Presentation, Code Sprint, and Robotics Challenge. Last date: February 5, 2025.', targetRole: 'all', createdAt: '2025-01-15T11:00:00Z', priority: 'medium' },
  { id: 'an4', authorId: 'u6', authorName: 'Prof. Anil Desai', title: 'Extra Class – Discrete Mathematics', body: 'An extra class for Discrete Mathematics will be held on Saturday, January 25, 2025 at 10:00 AM in Room 304 to cover graph theory topics.', targetRole: 'student', createdAt: '2025-01-14T16:00:00Z', priority: 'low' },
];

export const mockMessages: Message[] = [
  { id: 'm1', senderId: 'u2', senderName: 'Dr. Priya Nair', receiverId: 'u1', content: 'Hi Arjun, please check the updated assignment guidelines I uploaded.', timestamp: '2025-01-20T10:15:00Z', read: true },
  { id: 'm2', senderId: 'u1', senderName: 'Arjun Sharma', receiverId: 'u2', content: 'Thank you, Dr. Nair. I will review it today.', timestamp: '2025-01-20T10:30:00Z', read: true },
  { id: 'm3', senderId: 'u2', senderName: 'Dr. Priya Nair', receiverId: 'u1', content: 'Also, your semester project progress looks great. Keep it up!', timestamp: '2025-01-20T10:32:00Z', read: false },
];

export const mockLeaveRequests: LeaveRequest[] = [
  { id: 'l1', studentId: 'u1', reason: 'Medical appointment and rest due to fever', fromDate: '2025-01-22', toDate: '2025-01-23', status: 'approved', approverId: 'u2', approverName: 'Dr. Priya Nair', createdAt: '2025-01-21T09:00:00Z', comment: 'Approved. Please submit medical certificate.' },
  { id: 'l2', studentId: 'u1', reason: 'Attending inter-college hackathon at IIT Bombay', fromDate: '2025-02-08', toDate: '2025-02-09', status: 'pending', createdAt: '2025-01-28T11:00:00Z' },
  { id: 'l3', studentId: 'u1', reason: 'Family function', fromDate: '2025-01-10', toDate: '2025-01-10', status: 'rejected', approverId: 'u2', approverName: 'Dr. Priya Nair', createdAt: '2025-01-09T08:00:00Z', comment: 'Leave rejected due to upcoming test.' },
];

export const mockNotifications: Notification[] = [
  { id: 'n1', title: 'Assignment Deadline', message: 'Network Protocol Analysis due in 2 days!', type: 'warning', read: false, createdAt: '2025-01-28T08:00:00Z', link: '/academics/assignments' },
  { id: 'n2', title: 'Attendance Alert', message: 'Your attendance in Computer Networks is below 75%', type: 'error', read: false, createdAt: '2025-01-27T14:00:00Z', link: '/attendance' },
  { id: 'n3', title: 'Leave Approved', message: 'Your leave request for Jan 22-23 has been approved.', type: 'success', read: true, createdAt: '2025-01-21T10:00:00Z', link: '/leave' },
  { id: 'n4', title: 'New Announcement', message: 'Semester exam schedule has been released.', type: 'info', read: true, createdAt: '2025-01-20T09:05:00Z', link: '/announcements' },
];

export const mockAttendanceTrends: AttendanceTrend[] = [
  { month: 'Aug', percentage: 92 },
  { month: 'Sep', percentage: 88 },
  { month: 'Oct', percentage: 85 },
  { month: 'Nov', percentage: 79 },
  { month: 'Dec', percentage: 83 },
  { month: 'Jan', percentage: 86 },
];

export const mockStudentDashboardStats: DashboardStats = {
  attendancePercent: 85,
  cgpa: 8.4,
  pendingAssignments: 3,
  feeDue: 9500,
};

export const mockAdminDashboardStats: DashboardStats = {
  attendancePercent: 83,
  totalStudents: 1240,
  totalFaculty: 68,
  totalCourses: 95,
  pendingAssignments: 0,
  feeDue: 0,
  feesCollected: 5620000,
};

export const mockEnrollmentData = [
  { year: '2020', students: 980 },
  { year: '2021', students: 1050 },
  { year: '2022', students: 1120 },
  { year: '2023', students: 1180 },
  { year: '2024', students: 1240 },
];

export const mockDeptData = [
  { name: 'CS', value: 420, color: '#00e5ff' },
  { name: 'EC', value: 280, color: '#7c3aed' },
  { name: 'ME', value: 240, color: '#00ff88' },
  { name: 'Civil', value: 180, color: '#ff6b35' },
  { name: 'IT', value: 120, color: '#ff2d78' },
];
