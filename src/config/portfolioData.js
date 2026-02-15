// Personal Information
export const personalInfo = {
  name: 'Adarsh Gupta',
  title: 'Full Stack Developer',
  subtitle: 'Building scalable web applications with modern technologies',
  bio: 'Passionate about creating elegant solutions to complex problems',
  location: 'India',
  availability: 'Available for freelance projects',
  email: 'aadarshgupta.corp@gmail.com',
  phone: '+91 9026612611',
  resumeUrl: '/assets/resume.pdf'
};

// Professional Summary
export const professionalSummary = {
  overview: `Innovative Full Stack Developer with projects experience in designing and developing user-centric applications. 
  Proficient in modern JavaScript frameworks, backend technologies, and database management. Passionate about writing clean, 
  maintainable code and staying current with emerging technologies. Strong problem-solving abilities with a track record of 
  delivering high-quality solutions on time.`,
  
  highlights: [
    'Expert in React.js ecosystem and modern frontend development',
    'Experienced in building RESTful APIs with Node.js and Express',
    'Strong understanding of responsive design and cross-browser compatibility',
    'Proficient in database design and optimization (SQL & NoSQL)',
    'Committed to writing clean, testable, and maintainable code',
    'Excellent collaboration and communication skills'
  ]
};

// Education
export const education = [
  {
    id: 1,
    degree: 'Bachelor of Science in information technology',
    institution: 'Chhatrapati Sahuji maharaj university, Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    duration: '2021 - 2024',
    grade: '8.7 CGPA',
    achievements: [
      'Dean\'s List for Academic Excellence',
      'Led development team for final year project',
      'Published research paper on web optimization'
    ]
  },
  {
    id: 2,
    degree: 'Master of Computer Applications',
    institution: 'Pranveer Singh Institute of Technology, Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    duration: '2024 - 2026',
    grade: '7.7 CGPA',
    achievements: [
      'Dean\'s List for Academic Excellence',
      'Team lead for final year project',
      'PSIT Tech Fest Winner 2025'
    ]
  }
];

// Technical Skills
export const technicalSkills = {
  frontend: [
    { name: 'HTML5', level: 95, category: 'core' },
    { name: 'CSS3 / SCSS', level: 90, category: 'core' },
    { name: 'JavaScript (ES6+)', level: 90, category: 'core' },
    { name: 'TypeScript', level: 80, category: 'core' },
    { name: 'React.js', level: 88, category: 'framework' },
    { name: 'Next.js', level: 75, category: 'framework' },
    { name: 'Redux / Context API', level: 82, category: 'framework' },
    { name: 'Tailwind CSS', level: 85, category: 'framework' },
    { name: 'Material-UI', level: 80, category: 'framework' }
  ],
  backend: [
    { name: 'Node.js', level: 85, category: 'runtime' },
    { name: 'Express.js', level: 88, category: 'framework' },
    { name: 'Python', level: 75, category: 'language' },
    { name: 'RESTful API', level: 90, category: 'architecture' },
    { name: 'GraphQL', level: 70, category: 'architecture' },
    { name: 'JWT Authentication', level: 85, category: 'security' }
  ],
  database: [
    { name: 'MongoDB', level: 85, category: 'nosql' },
    { name: 'PostgreSQL', level: 80, category: 'sql' },
    { name: 'MySQL', level: 78, category: 'sql' },
    { name: 'Redis', level: 70, category: 'cache' },
    { name: 'Firebase', level: 75, category: 'baas' }
  ],
  tools: [
    { name: 'Git & GitHub', level: 90, category: 'version-control' },
    { name: 'Docker', level: 72, category: 'devops' },
    { name: 'VS Code', level: 95, category: 'ide' },
    { name: 'Antigravity', level: 95, category: 'ide' },
    { name: 'Postman', level: 88, category: 'testing' },
    { name: 'Jest', level: 75, category: 'testing' },
    { name: 'Webpack', level: 70, category: 'build' },
    { name: 'npm/yarn', level: 90, category: 'package-manager' }
  ]
};

// Projects
export const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    tagline: 'Full-featured online shopping experience',
    description: 'Developed a comprehensive e-commerce platform with user authentication, product catalog, shopping cart, order management, and integrated payment gateway. Implemented advanced filtering, search functionality, and real-time inventory updates.',
    longDescription: 'This project showcases a complete e-commerce solution built from scratch. Features include user authentication with JWT, product management with CRUD operations, shopping cart with localStorage persistence, Stripe payment integration, order tracking, and admin dashboard for managing products and orders.',
    image: '/assets/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux', 'Stripe API', 'JWT'],
    features: [
      'User authentication and authorization',
      'Product search and filtering',
      'Shopping cart management',
      'Secure payment processing',
      'Order tracking system',
      'Admin dashboard'
    ],
    challenges: 'Implementing real-time inventory management and ensuring payment security',
    role: 'Full Stack Developer',
    duration: '3 months',
    teamSize: 'Solo Project',
    github: 'https://github.com/adarshgupta72/ecommerce-platform',
    demo: 'https://ecommerce-demo.example.com',
    featured: true,
    status: 'completed',
    metrics: {
      users: '500+',
      transactions: '1000+',
      uptime: '99.9%'
    }
  },
  {
    id: 2,
    title: 'Task Management System',
    tagline: 'Collaborative project management tool',
    description: 'Built a comprehensive task management application enabling teams to collaborate efficiently. Features include drag-and-drop task boards, real-time updates, team collaboration, file attachments, and detailed project analytics.',
    longDescription: 'A Kanban-style project management tool inspired by Trello and Asana. Implemented real-time synchronization using WebSockets, drag-and-drop functionality, user roles and permissions, team workspaces, and detailed reporting dashboards.',
    image: '/assets/projects/taskmanager.jpg',
    technologies: ['React', 'Firebase', 'Material-UI', 'Socket.io', 'Context API', 'React Beautiful DnD'],
    features: [
      'Drag-and-drop task boards',
      'Real-time collaboration',
      'Team workspaces',
      'File attachments',
      'Progress tracking',
      'Activity timeline'
    ],
    challenges: 'Implementing real-time synchronization across multiple users',
    role: 'Frontend Developer',
    duration: '2 months',
    teamSize: '2 developers',
    github: 'https://github.com/adarshgupta72/task-manager',
    demo: 'https://taskmanager-demo.example.com',
    featured: true,
    status: 'completed'
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    tagline: 'Real-time weather analytics',
    description: 'Created an interactive weather dashboard providing real-time weather data, forecasts, and beautiful visualizations. Integrated with OpenWeather API for accurate data and implemented location-based search.',
    longDescription: 'A comprehensive weather application featuring current conditions, hourly and weekly forecasts, interactive charts, and weather maps. Includes geolocation support, favorite locations, and weather alerts.',
    image: '/assets/projects/weather.jpg',
    technologies: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS', 'Axios', 'Geolocation API'],
    features: [
      '7-day weather forecast',
      'Hourly predictions',
      'Weather visualizations',
      'Location search',
      'Favorite locations',
      'Weather alerts'
    ],
    challenges: 'Creating intuitive data visualizations and handling API rate limits',
    role: 'Full Stack Developer',
    duration: '1 month',
    teamSize: 'Solo Project',
    github: 'https://github.com/adarshgupta72/weather-dashboard',
    demo: 'https://weather-demo.example.com',
    featured: false,
    status: 'completed'
  },
  {
    id: 4,
    title: 'Blog Platform',
    tagline: 'Modern content management system',
    description: 'Developed a feature-rich blogging platform with markdown support, user authentication, rich text editor, commenting system, and social sharing. Implemented SEO optimization and responsive design.',
    longDescription: 'A full-featured blogging platform with WYSIWYG editor, markdown support, image uploads, tagging system, search functionality, and user profiles. Built with focus on performance and SEO.',
    image: '/assets/projects/blog.jpg',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'JWT', 'React Quill', 'AWS S3'],
    features: [
      'Rich text editor',
      'Markdown support',
      'Image uploads',
      'Comment system',
      'Tag-based search',
      'User profiles'
    ],
    challenges: 'Implementing efficient content search and image optimization',
    role: 'Full Stack Developer',
    duration: '2 months',
    teamSize: 'Solo Project',
    github: 'https://github.com/adarshgupta72/blog-platform',
    demo: 'https://blog-demo.example.com',
    featured: false,
    status: 'completed'
  },
  {
    id: 5,
    title: 'Chat Application',
    tagline: 'Real-time messaging platform',
    description: 'Built a real-time chat application with private messaging, group chats, file sharing, and typing indicators. Implemented WebSocket for instant message delivery and offline message queue.',
    longDescription: 'A modern chat application featuring one-on-one messaging, group chats, file sharing, emoji support, message search, and user presence indicators. Built with scalability in mind.',
    image: '/assets/projects/chat.jpg',
    technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'Redis', 'JWT'],
    features: [
      'Real-time messaging',
      'Group chats',
      'File sharing',
      'Typing indicators',
      'Message history',
      'User presence'
    ],
    challenges: 'Managing WebSocket connections and ensuring message delivery',
    role: 'Full Stack Developer',
    duration: '2.5 months',
    teamSize: 'Solo Project',
    github: 'https://github.com/adarshgupta72/chat-app',
    demo: 'https://chat-demo.example.com',
    featured: true,
    status: 'completed'
  },
  {
    id: 6,
    title: 'Portfolio Website',
    tagline: 'Personal brand showcase',
    description: 'Designed and developed a modern, responsive portfolio website showcasing projects, skills, and professional experience. Implemented smooth animations, dark mode, and optimized for performance.',
    longDescription: 'A professional portfolio website built with React, featuring smooth animations, dark mode toggle, contact form, and optimized performance. Achieved 95+ Lighthouse score.',
    image: '/assets/projects/portfolio.jpg',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'EmailJS', 'React Router'],
    features: [
      'Responsive design',
      'Dark mode toggle',
      'Smooth animations',
      'Contact form',
      'Project showcase',
      'Skills visualization'
    ],
    challenges: 'Creating engaging animations while maintaining performance',
    role: 'Frontend Developer',
    duration: '3 weeks',
    teamSize: 'Solo Project',
    github: 'https://github.com/adarshgupta72/portfolio',
    demo: 'https://Adarshgupta.dev',
    featured: false,
    status: 'completed'
  }
];

// Work Experience (if applicable)
export const workExperience = [
  {
    id: 1,
    position: 'Full Stack Developer',
    company: 'Tech Company Name',
    location: 'City, State',
    duration: 'Jan 2023 - Present',
    type: 'Full-time',
    description: 'Developing and maintaining web applications using React and Node.js',
    responsibilities: [
      'Developed responsive web applications using React.js and modern CSS',
      'Built RESTful APIs using Node.js and Express.js',
      'Collaborated with cross-functional teams using Agile methodology',
      'Optimized application performance, reducing load time by 40%',
      'Mentored junior developers and conducted code reviews'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker']
  }
  // Add more experiences as needed
];

// Certifications
export const certifications = [
  {
    id: 1,
    name: 'React - The Complete Guide',
    issuer: 'Udemy',
    date: '2023',
    credentialUrl: '#'
  },
  {
    id: 2,
    name: 'Node.js Developer Certification',
    issuer: 'MongoDB University',
    date: '2023',
    credentialUrl: '#'
  }
];

// Testimonials (optional)
export const testimonials = [
  {
    id: 1,
    name: 'John Doe',
    position: 'Project Manager',
    company: 'Tech Corp',
    message: 'Adarsh is an exceptional developer who consistently delivers high-quality work.',
    avatar: '/assets/testimonials/john.jpg'
  }
];

export default {
  personalInfo,
  professionalSummary,
  education,
  technicalSkills,
  projects,
  workExperience,
  certifications
};
