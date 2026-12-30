
export const about = {
  label: "01 / About",
  title: "Building meaningful digital experiences.",
  paragraphs: [
    "I'm a Full Stack Developer with professional experience building web and mobile applications using JavaScript, React.js, React Native, Node.js, and Express.js. My work includes developing responsive interfaces, integrating RESTful APIs, managing application data, and implementing authentication.",
    "I have worked on healthcare applications, financial management solutions, and offline-first mobile application development. I enjoy building reusable components, solving technical challenges, improving application performance, and creating reliable user experiences."
  ],
  stats: [
    { value: "1+", label: "Years of professional experience" },
    { value: "2", label: "Professional roles" },
  ],
};

export const values = [
  {
    title: "Clean & Maintainable Code",
    text: "Writing structured, reusable, and readable code that is easier to maintain and extend.",
  },
  {
    title: "Performance-Focused Development",
    text: "Improving application speed, stability, and responsiveness through practical optimization.",
  },
  {
    title: "User-Centered Experiences",
    text: "Building intuitive interfaces and workflows that make applications simple to use.",
  },
  {
    title: "Reliable API & Device Integrations",
    text: "Connecting applications with backend services, Bluetooth devices, and third-party SDKs.",
  },
];

export const skillCategories = [
  {
    title: "Mobile Development",
    text: "Building cross-platform mobile applications with a focus on Android.",
    icon: "phone",
    tags: ["React Native", "JavaScript", "React Navigation", "React Hooks", "Android"],
  },
  {
    title: "Web Development",
    text: "Developing responsive web applications with reusable components.",
    icon: "web",
    tags: ["React.js", "JavaScript", "HTML5", "CSS3", "Responsive UI", "Reusable Components"],
  },
  {
    title: "Backend & APIs",
    text: "Developing backend services and integrating REST APIs.",
    icon: "api",
    tags: ["Node.js", "Express.js", "REST APIs", "Axios", "CRUD Operations"],
  },
  {
    title: "Database Management",
    text: "Working with relational and NoSQL databases for application data.",
    icon: "tools",
    tags: ["MySQL", "PostgreSQL", "SQLite", "MongoDB"],
  },
  {
    title: "Authentication & State Management",
    text: "Managing application state and implementing secure access workflows.",
    icon: "integrations",
    tags: ["Redux", "Redux Toolkit", "Context API", "JWT", "Google OAuth", "Role-Based Access"],
  },
  {
    title: "Development Tools",
    text: "Using development and testing tools throughout the application lifecycle.",
    icon: "workflow",
    tags: ["Git", "GitHub", "Postman", "VS Code", "Android Studio", "Firebase", "Jest"],
    arrows: true,
  },
];

export const experience = [
  {
    title: "Software Developer",
    company: "eHealth Tech Systems",
    dates: "Nov 2025 – Present",
    meta: "eHealth Tech Systems · Nov 2025 – Present",
    bullets: [
      "Develop and maintain healthcare mobile applications using React Native, JavaScript, Redux Toolkit, and REST APIs.",
      "Build reusable and responsive UI components and implement cross-platform features optimized for Android.",
      "Integrate healthcare devices using Bluetooth Low Energy (BLE) and device-specific SDKs for automated health data collection.",
      "Integrate backend services using Node.js, Express.js, and PostgreSQL for patient management, appointments, and healthcare workflows.",
      "Implement secure authentication, role-based authorization, data validation, and error handling.",
      "Optimize API calls and Redux state management to reduce unnecessary network requests and improve application responsiveness.",
      "Implement lazy loading to improve screen loading performance.",
      "Work on offline healthcare application features using SQLite, NetInfo, and Google Authenticator for local data storage, connectivity detection, and secure authentication.",
    ],
    tags: ["React Native", "JavaScript", "Redux Toolkit", "REST APIs", "BLE", "PostgreSQL", "SQLite", "NetInfo"],
  },
  {
    title: "Full Stack Developer Intern",
    company: "eHealth Tech Systems",
    dates: "Aug 2025 – Oct 2025",
    meta: "eHealth Tech Systems · Aug 2025 – Oct 2025",
    bullets: [
      "Developed and consumed RESTful APIs for user and data management systems, implementing CRUD operations and backend validation.",
      "Assisted in frontend and backend feature development using modern web technologies and frameworks.",
      "Participated in application debugging, testing, and deployment processes for production applications.",
      "Gained practical experience with the software development lifecycle and collaborative Agile development practices.",
    ],
    tags: ["JavaScript", "React", "Node.js", "Express.js", "REST APIs", "CRUD"],
  },
];

export const education = [
  {
    date: "2023",
    title: "Bachelor of Computer Applications (BCA)",
    text: "Dahiwadi College, Shivaji University · CGPA: 7.42",
    school: "Dahiwadi College, Shivaji University",
    detail: "CGPA: 7.42",
  },
];

export const resumeProjects = [
  {
    title: "FinTrack – Financial Tracking & Management Application",
    meta: "Full Stack Project | Web & Android Mobile Application",
    stack: "React.js, React Native, JavaScript, Node.js, MongoDB, Express.js, REST APIs, JWT, Google OAuth, Recharts",
    bullets: [
      "Developed a cross-platform financial management application to help users track income, expenses, transactions, and overall financial status.",
      "Built interactive dashboards with financial summaries, cash flow insights, and category-wise spending analytics.",
      "Implemented income, expense, and transaction management with CRUD operations, search, and filtering.",
      "Integrated REST APIs and secure authentication using JWT and Google OAuth.",
      "Used MongoDB for storing and managing application data.",
      "Deployed the web frontend on Netlify and backend on Render.",
    ],
  },
  {
    title: "Field Visit Tracker – Offline-First Field Operations Application",
    meta: "React Native Mobile Application",
    stack: "React Native, JavaScript (ES6+), SQLite, React Native Nitro SQLite, React Native NetInfo, React Hooks, React Native CLI, Jest",
    bullets: [
      "Developed an offline-first mobile application for recording and managing customer field visits, including customer details, visit locations, contact information, and notes.",
      "Implemented local data persistence using SQLite to store and retrieve field visit records without requiring internet connectivity.",
      "Integrated React Native NetInfo to monitor network connectivity and automatically trigger synchronization when internet access is restored.",
      "Implemented data synchronization workflows with pending and synced statuses, manual synchronization, and automatic retry mechanisms using exponential backoff.",
      "Implemented error handling, unique record identifiers, and idempotent synchronization logic to improve data reliability and prevent duplicate synchronization receipts.",
      "Developed reusable UI components and modular application architecture using React Native and React Hooks.",
    ],
  },
];

export const services = [
  {
    icon: "phone",
    title: "React Native Mobile App Development",
    text: "Cross-platform mobile apps built with React Native.",
    items: ["App build", "State management", "API wiring"],
  },
  {
    icon: "web",
    title: "React Web Development",
    text: "Responsive web interfaces built with React.",
    items: ["Reusable components", "Responsive pages"],
  },
  {
    icon: "api",
    title: "REST API Integration",
    text: "Connecting apps to backend services reliably.",
    items: ["Service layer", "Error handling"],
  },
  {
    icon: "tools",
    title: "Third-Party SDK Integration",
    text: "Adding external SDKs into mobile apps.",
    items: ["SDK setup", "Testing notes"],
  },
  {
    icon: "integrations",
    title: "Mobile Application Optimization",
    text: "Improving speed and stability of existing apps.",
    items: ["Performance review", "Fix list"],
  },
  {
    icon: "workflow",
    title: "Responsive UI Implementation",
    text: "Turning designs into responsive interfaces.",
    items: ["Mobile, tablet, desktop layouts", "Handoff notes"],
  },
];

export const inquiryTypes = [
  "Job Opportunity",
  "Freelance Project",
  "Collaboration",
  "Other",
];

export const resume = {
  summary:
    "Full Stack Developer with professional experience in developing web and mobile applications using JavaScript, React.js, React Native, Node.js, and Express.js. Skilled in frontend development, responsive UI design, RESTful API development, database integration, authentication, and application debugging. Experienced in building healthcare applications and financial management solutions, implementing CRUD operations, and integrating backend services. Strong understanding of application development, API integration, performance optimization, and reusable component architecture.",
  skillGroups: [
    {
      label: "Frontend Development",
      items: "HTML5, CSS3, JavaScript (ES6+), React.js, React Native, Responsive UI Development, Reusable Components",
    },
    {
      label: "Backend Development",
      items: "Node.js, Express.js, RESTful APIs, API Development, API Integration, CRUD Operations, Axios",
    },
    {
      label: "Database Management",
      items: "MySQL, PostgreSQL, SQLite, SQL Fundamentals, MongoDB",
    },
    {
      label: "Authentication & Security",
      items: "JWT Authentication, Google OAuth, Authentication, Authorization, Role-Based Access Control",
    },
    {
      label: "State Management",
      items: "Redux, Redux Toolkit, Context API, React Navigation",
    },
    {
      label: "Development Tools",
      items: "Git, GitHub, Postman, VS Code, Android Studio, Firebase",
    },
    {
      label: "Core Competencies",
      items: "Application Development, Debugging, Error Handling, API Testing, Data Validation, Performance Optimization",
    },
  ],
};
