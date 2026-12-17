export const profile = {
  name: 'Amit Dwivedi',
  role: 'Freelance MERN Stack Developer',
  location: 'Rewa, Madhya Pradesh',
  email: 'damit9963@gmail.com',
  phone: '+91 62666 06443',
  phoneHref: 'tel:+916266606443',
  linkedin: 'https://www.linkedin.com/in/amit-dwivedi-developer',
  github: 'https://github.com/amit-duby',
  resume: '/Amit-Dwivedi-Resume.pdf',
}

export const nav = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#projects', id: 'projects', label: 'Projects' },
  { href: '#skills', id: 'skills', label: 'Skills' },
  { href: '#education', id: 'education', label: 'Education' },
  { href: '#contact', id: 'contact', label: 'Contact' },
]

export const experience = [
  {
    role: 'Freelance MERN Stack Developer',
    company: 'Independent',
    location: 'Rewa, Madhya Pradesh',
    period: '2026 — Present',
    dateTime: '2026',
    points: [
      'Build web and mobile products for clients with React, Node.js, MongoDB, and React Native.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'UNICX Pvt. Ltd.',
    location: 'Indore, Madhya Pradesh',
    period: 'May 2025 — Jun 2026',
    dateTime: '2025-05',
    points: [
      'Developed and maintained a full-stack corporate web platform with React.js, Node.js, and MongoDB.',
      'Focused on performance, scalability, and secure data management.',
    ],
  },
  {
    role: 'MERN Stack Developer, Intern',
    company: 'Maksoft',
    location: 'Rewa, Madhya Pradesh',
    period: 'Jul 2024 — Jan 2025',
    dateTime: '2024-07',
    points: [
      'Developed MERN full-stack applications.',
      'Created secure REST APIs with JWT authentication and role-based access control.',
      'Built responsive web and mobile interfaces.',
    ],
  },
]

export const projects = [
  {
    title: 'Company Portfolio & Service Platform',
    kind: 'Live project',
    lead: 'A live platform for company services, products, and business information.',
    points: [
      'Showcased services, products, and business information in one place.',
      'Built backend APIs so website content can be managed efficiently.',
      'Improved engagement with a responsive, easy-to-use interface.',
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'DoctorDekho',
    kind: 'Organization project',
    lead: 'A mobile app for finding doctors, booking appointments, and managing care.',
    points: [
      'Built and maintained the appointment system between patients and doctors.',
      'Implemented real-time doctor availability and appointment scheduling.',
      'Added search and filters for specialization, location, and availability.',
    ],
    stack: ['React Native', 'Expo', 'CSS', 'React.js', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Student App',
    kind: 'GitHub project',
    lead: 'A mobile app for academics, assignments, attendance, and communication with teachers and classmates.',
    points: [
      'Overview of attendance, upcoming assignments, and exam schedules.',
      'View, submit, and track assignments with deadlines.',
      'Daily and weekly class timetables.',
      'Attendance percentage, with alerts when it is low.',
      'Grades, report cards, and performance analytics.',
      'Updates for school events, holidays, and exams.',
      'Pending fees and payment history.',
      'Real-time updates for assignments, results, attendance, and announcements.',
    ],
    stack: ['React Native', 'Expo', 'Firebase', 'React.js'],
  },
]

export const skillGroups = [
  {
    title: 'Frontend',
    items: ['React', 'React Native'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js'],
  },
  {
    title: 'Database',
    items: ['MongoDB'],
  },
  {
    title: 'Tools',
    items: ['VS Code', 'Postman', 'GitHub'],
  },
]

export const education = {
  school: 'Indira Gandhi Engineering College',
  place: 'Sagar, Madhya Pradesh',
  degree: 'Bachelor of Technology in Information Technology',
  period: 'Jul 2020 — Jun 2024',
  dateTime: '2020-07',
  score: 'CGPA 7.2 / 10',
  coursework: [
    'Data Structures',
    'Object-Oriented Programming',
    'Algorithms',
    'Databases',
    'Computer Networks',
    'Operating Systems',
    'Artificial Intelligence',
    'Blockchain',
    'Machine Learning',
    'Information Security',
  ],
}
