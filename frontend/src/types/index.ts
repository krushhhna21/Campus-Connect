export type Role = 'student' | 'faculty' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Student extends User {
  rollNo: string;
  semester: number;
  section: string;
  cgpa: number;
}

export interface Faculty extends User {
  department: string;
  designation: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  department: string;
  credits: number;
  facultyId?: string;
  facultyName?: string;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName?: string;
  courseId: string;
  courseName?: string;
  date: string;
  status: 'present' | 'absent' | 'late';
}

export interface Assignment {
  id: string;
  courseId: string;
  courseName?: string;
  title: string;
  description: string;
  dueDate: string;
  fileUrl?: string;
  maxMarks: number;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  studentName?: string;
  fileUrl?: string;
  grade?: number;
  submittedAt: string;
  status: 'submitted' | 'graded' | 'late';
}

export interface Grade {
  courseId: string;
  courseName: string;
  courseCode: string;
  credits: number;
  grade: string;
  gradePoints: number;
  marks: number;
  maxMarks: number;
  semester: number;
}

export interface Fee {
  id: string;
  studentId: string;
  title: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  paidAt?: string;
  receiptUrl?: string;
}

export interface Announcement {
  id: string;
  authorId: string;
  authorName?: string;
  title: string;
  body: string;
  targetRole?: Role | 'all';
  createdAt: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface Message {
  id: string;
  senderId: string;
  senderName?: string;
  senderAvatar?: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface LeaveRequest {
  id: string;
  studentId: string;
  studentName?: string;
  reason: string;
  fromDate: string;
  toDate: string;
  status: 'pending' | 'approved' | 'rejected';
  approverId?: string;
  approverName?: string;
  createdAt: string;
  comment?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface DashboardStats {
  attendancePercent: number;
  cgpa?: number;
  pendingAssignments: number;
  feeDue: number;
  totalStudents?: number;
  totalFaculty?: number;
  totalCourses?: number;
  feesCollected?: number;
}

export interface AttendanceTrend {
  month: string;
  percentage: number;
}

export interface CourseAttendance {
  courseCode: string;
  courseName: string;
  present: number;
  total: number;
  percentage: number;
}
