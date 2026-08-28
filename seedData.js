// Seed Data for Placement Management System Database

export const INITIAL_DATA = {
  students: [
    { id: 1, name: 'Aarav Sharma', email: 'aarav@college.edu', dept: 'CSE', branch: 'Computer Science', cgpa: 8.9, backlogs: 0, skills: 'Java, Python, React, Spring Boot', status: 'Placed', company: 'Google India', salary: '32 LPA', phone: '9876543210', year: 2026, rollNo: 'CS22001', batch: '2022-2026', tenth: 92, twelfth: 88, dob: '2004-05-15', linkedin: 'linkedin.com/in/aaravsharma', emailVerified: true, verifiedAt: '2025-01-10' },
    { id: 4, name: 'Sneha Reddy', email: 'sneha@college.edu', dept: 'CSE', branch: 'AI & ML', cgpa: 8.5, backlogs: 0, skills: 'Python, ML, TensorFlow, PyTorch', status: 'Placed', company: 'Microsoft India', salary: '28 LPA', phone: '9876543213', year: 2026, rollNo: 'CS22004', batch: '2022-2026', tenth: 90, twelfth: 87, dob: '2004-08-30', linkedin: 'linkedin.com/in/snehareddy', emailVerified: true, verifiedAt: '2025-01-12' },
    { id: 6, name: 'Ananya Iyer', email: 'ananya@college.edu', dept: 'CSE', branch: 'Software Eng', cgpa: 9.5, backlogs: 0, skills: 'React, TypeScript, AWS, GraphQL', status: 'Placed', company: 'Amazon India', salary: '30 LPA', phone: '9876543215', year: 2026, rollNo: 'CS22006', batch: '2022-2026', tenth: 97, twelfth: 94, dob: '2004-01-12', linkedin: 'linkedin.com/in/ananyaiyer', emailVerified: true, verifiedAt: '2025-01-15' },
    { id: 9, name: 'Arjun Das', email: 'arjun@college.edu', dept: 'CSE', branch: 'Computer Science', cgpa: 7.6, backlogs: 0, skills: 'Flutter, Dart, Firebase, Android', status: 'Unplaced', company: '', salary: '—', phone: '9876543218', year: 2026, rollNo: 'CS22009', batch: '2022-2026', tenth: 82, twelfth: 79, dob: '2004-07-18', linkedin: '', emailVerified: false },
    { id: 11, name: 'Rahul Verma', email: 'rahul@college.edu', dept: 'CSE', branch: 'Cybersecurity', cgpa: 8.2, backlogs: 0, skills: 'Ethical Hacking, Kali Linux, Python, CTF', status: 'Placed', company: 'Deloitte India', salary: '14 LPA', phone: '9876543220', year: 2026, rollNo: 'CS22011', batch: '2022-2026', tenth: 86, twelfth: 83, dob: '2004-09-05', linkedin: 'linkedin.com/in/rahulverma', emailVerified: true, verifiedAt: '2025-01-18' },
    { id: 12, name: 'Pooja Krishnan', email: 'pooja@college.edu', dept: 'CSE', branch: 'Data Science', cgpa: 9.1, backlogs: 0, skills: 'R, Python, SQL, Tableau, Spark', status: 'Placed', company: 'Flipkart', salary: '24 LPA', phone: '9876543221', year: 2026, rollNo: 'CS22012', batch: '2022-2026', tenth: 93, twelfth: 90, dob: '2004-02-28', linkedin: 'linkedin.com/in/poojakrishnan', emailVerified: true, verifiedAt: '2025-01-20' },
    { id: 3, name: 'Rohan Gupta', email: 'rohan@college.edu', dept: 'IT', branch: 'Information Tech', cgpa: 7.8, backlogs: 1, skills: 'JavaScript, Node.js, Vue.js', status: 'Unplaced', company: '', salary: '—', phone: '9876543212', year: 2026, rollNo: 'IT22003', batch: '2022-2026', tenth: 85, twelfth: 80, dob: '2004-11-10', linkedin: 'linkedin.com/in/rohangupta', emailVerified: false },
    { id: 8, name: 'Divya Menon', email: 'divya@college.edu', dept: 'IT', branch: 'Information Tech', cgpa: 8.7, backlogs: 0, skills: 'Django, PostgreSQL, REST API, Redis', status: 'Placed', company: 'Infosys', salary: '8 LPA', phone: '9876543217', year: 2026, rollNo: 'IT22008', batch: '2022-2026', tenth: 89, twelfth: 85, dob: '2004-03-11', linkedin: 'linkedin.com/in/divyamenon', emailVerified: true, verifiedAt: '2025-01-22' },
    { id: 2, name: 'Priya Patel', email: 'priya@college.edu', dept: 'ECE', branch: 'Electronics & Comm', cgpa: 9.2, backlogs: 0, skills: 'C++, VLSI, Embedded C, SystemVerilog', status: 'Placed', company: 'Intel India', salary: '22 LPA', phone: '9876543211', year: 2026, rollNo: 'EC22002', batch: '2022-2026', tenth: 95, twelfth: 91, dob: '2004-03-22', linkedin: 'linkedin.com/in/priyapatel', emailVerified: true, verifiedAt: '2025-01-25' },
    { id: 5, name: 'Vikram Singh', email: 'vikram@college.edu', dept: 'ME', branch: 'Mechanical Eng', cgpa: 7.2, backlogs: 2, skills: 'AutoCAD, SolidWorks, ANSYS', status: 'Unplaced', company: '', salary: '—', phone: '9876543214', year: 2026, rollNo: 'ME22005', batch: '2022-2026', tenth: 78, twelfth: 75, dob: '2004-12-05', linkedin: '', emailVerified: false }
  ],
  companies: [
    { id: 1, name: 'TCS (Tata Consultancy Services)', industry: 'IT Services', website: 'tcs.com', pkg: '7-11 LPA', contact: 'campus@tcs.com', visitDate: '2026-03-10', status: 'Active', emailVerified: true, domainVerified: true },
    { id: 2, name: 'Infosys', industry: 'IT Services', website: 'infosys.com', pkg: '6-10 LPA', contact: 'campus@infosys.com', visitDate: '2026-03-12', status: 'Active', emailVerified: true, domainVerified: true },
    { id: 3, name: 'Wipro', industry: 'IT Services', website: 'wipro.com', pkg: '6.5-10 LPA', contact: 'campus@wipro.com', visitDate: '2026-03-15', status: 'Active', emailVerified: true, domainVerified: true },
    { id: 11, name: 'Google India', industry: 'Product / Tech', website: 'google.com', pkg: '30-50 LPA', contact: 'campus@google.com', visitDate: '2026-01-15', status: 'Active', emailVerified: true, domainVerified: true },
    { id: 12, name: 'Microsoft India', industry: 'Product / Tech', website: 'microsoft.com', pkg: '28-45 LPA', contact: 'campus@microsoft.com', visitDate: '2026-01-20', status: 'Active', emailVerified: true, domainVerified: true },
    { id: 13, name: 'Amazon India', industry: 'E-Commerce / Cloud', website: 'amazon.in', pkg: '30-48 LPA', contact: 'campus@amazon.com', visitDate: '2026-02-05', status: 'Active', emailVerified: true, domainVerified: true }
  ],
  jobs: [
    { id: 1, title: 'Assistant System Engineer', companyId: 1, dept: 'CSE, IT', minCgpa: 6.0, type: 'Full-time', deadline: '2026-04-10', status: 'Active', desc: 'Application development & maintenance, TCS NQT required' },
    { id: 2, title: 'Systems Engineer', companyId: 2, dept: 'CSE, IT, ECE', minCgpa: 6.5, type: 'Full-time', deadline: '2026-04-12', status: 'Active', desc: 'Software development in Infosys Digital vertical' },
    { id: 11, title: 'Software Engineer (SWE)', companyId: 11, dept: 'CSE, IT', minCgpa: 8.5, type: 'Full-time', deadline: '2026-02-01', status: 'Active', desc: 'Google SWE — data structures, algorithms, distributed systems' },
    { id: 12, title: 'Software Development Engineer', companyId: 12, dept: 'CSE, IT', minCgpa: 8.0, type: 'Full-time', deadline: '2026-02-10', status: 'Active', desc: 'Microsoft SDE — cloud, Azure, productivity engineering' },
    { id: 13, title: 'SDE I — AWS / Alexa', companyId: 13, dept: 'CSE, IT', minCgpa: 8.0, type: 'Full-time', deadline: '2026-02-20', status: 'Active', desc: 'Amazon SDE I — backend, microservices, AWS platform' }
  ],
  applications: [
    { id: 1, studentId: 1, jobId: 1, status: 'Placed', appliedDate: '2026-01-10' },
    { id: 2, studentId: 2, jobId: 2, status: 'Placed', appliedDate: '2026-01-12' },
    { id: 3, studentId: 4, jobId: 1, status: 'Placed', appliedDate: '2026-01-11' },
    { id: 4, studentId: 6, jobId: 3, status: 'Placed', appliedDate: '2026-02-01' }
  ],
  users: [
    { id: 1, name: 'Placement Officer', email: 'admin@shell.edu', password: 'admin123', role: 'admin', emailVerified: true, verifiedAt: '2025-01-01' },
    { id: 2, name: 'Aarav Sharma', email: 'aarav@college.edu', password: 'student123', role: 'student', studentId: 1, emailVerified: true, verifiedAt: '2025-01-10' },
    { id: 3, name: 'Google Recruiter', email: 'recruiter@google.com', password: 'recruiter123', role: 'recruiter', companyId: 11, emailVerified: true, verifiedAt: '2025-01-12' }
  ],
  placedStudents: [
    { id: 1, name: 'Aarav Sharma', regNo: 'CS22001', dept: 'CSE', company: 'Google', salary: '32 LPA', placedDate: '2026-01-15', photo: '' },
    { id: 2, name: 'Priya Patel', regNo: 'EC22002', dept: 'ECE', company: 'Intel', salary: '22 LPA', placedDate: '2026-01-20', photo: '' },
    { id: 3, name: 'Sneha Reddy', regNo: 'CS22004', dept: 'CSE', company: 'Microsoft', salary: '28 LPA', placedDate: '2026-01-22', photo: '' }
  ],
  alumni: [
    { id: 1, name: 'Rahul Kumar', batch: '2018-2022', dept: 'CSE', company: 'Amazon', role: 'SDE II', experience: '3 years', photo: '' },
    { id: 2, name: 'Nisha Verma', batch: '2017-2021', dept: 'ECE', company: 'Qualcomm', role: 'VLSI Engineer', experience: '4 years', photo: '' }
  ],
  interviews: [
    { id: 1, studentId: 1, companyId: 11, jobId: 11, title: 'Google SWE Technical Round', date: '2026-03-05', time: '11:00 AM', meetUrl: 'https://meet.google.com/abc-defg-hij', interviewer: 'Google Hiring Team', status: 'Scheduled', notes: 'System Design & Coding algorithms round' },
    { id: 2, studentId: 4, companyId: 12, jobId: 12, title: 'Microsoft SDE HR Interview', date: '2026-03-06', time: '02:30 PM', meetUrl: 'https://meet.google.com/xyz-uvwx-rst', interviewer: 'Microsoft Talent Lead', status: 'Scheduled', notes: 'Culture fit & behavioral assessment' },
    { id: 3, studentId: 6, companyId: 13, jobId: 13, title: 'Amazon AWS SDE Round 1', date: '2026-03-08', time: '10:00 AM', meetUrl: 'https://meet.google.com/pqr-stuv-wxy', interviewer: 'Amazon Engineering Lead', status: 'Scheduled', notes: 'Leadership Principles & Microservices' }
  ]
};
