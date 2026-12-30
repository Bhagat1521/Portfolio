
import dashboardImage from "../assets/dashboard.png";

export const PLACEHOLDER_DETAIL = "Placeholder — add verified details here.";

export const projectFilters = [
  { id: "all", label: "All Projects" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "web", label: "Web Development" },
  // { id: "int", label: "Integrations" },
];

export const projects = [
  {
    slug: "fintrack",
    gallery: true,
    title: "FinTrack – Personal Finance Management",
    categories: ["web"],
    cover: dashboardImage,
    preview: "bar",
    tone: "b",
    tag: "Featured · Personal project",
    label: "Personal project",
    summary: "Full-stack personal finance management application",
    tags: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
    links: [
      { label: "View details", to: "/projects/fintrack" },
    ],
    description:
      "FinTrack is a full-stack personal finance management application designed to help users manage income, expenses, and transactions in one place. It provides a dashboard with financial summaries, spending insights, and analytics to help users understand their financial activity.",

    problem:
      "Managing personal finances becomes difficult when income, daily expenses, and transactions are recorded in different places. Without a clear view of where money comes from and where it goes, understanding spending patterns and tracking savings can become a manual and confusing process. FinTrack addresses this by bringing essential financial information into one organized workspace.",

    goals: [
      "Create a single dashboard that gives users a clear picture of their financial activity.",
      "Make income and expense recording straightforward and easy to manage.",
      "Provide transaction history to help users review their financial records.",
      "Present category-wise spending and payment method insights.",
      "Visualize monthly cash flow to make financial patterns easier to understand.",
      "Build a secure authentication flow with standard login and Google Sign-In.",
      "Keep the interface responsive and accessible across different screen sizes.",
    ],

    architecture:
      "FinTrack follows a client-server architecture. The React frontend handles the user interface, navigation, dashboard views, and financial management screens. It communicates with a Node.js and Express.js backend through REST APIs, with Axios managing HTTP requests. MongoDB is used to store application data. Authentication is handled through the application's login flow, JWT-based access, and Google Sign-In integration. The frontend organizes API communication into service modules so that screens can use backend data without mixing request logic into the presentation layer.",

    challenges: [
      {
        title: "Connecting the frontend with backend services",
        description:
          "Financial screens depend on accurate data from multiple API endpoints. I organized API communication into service modules and connected the relevant screens to backend responses, keeping data-fetching logic separate from the UI.",
      },
      {
        title: "Implementing authentication",
        description:
          "The application needed to support both regular account access and Google Sign-In. I integrated the authentication flow with the backend and connected successful login to the application's protected user experience.",
      },
      {
        title: "Presenting financial information clearly",
        description:
          "Income, expenses, and transaction records can become difficult to interpret when displayed only as raw values. I used dashboard summaries, category breakdowns, payment method analytics, and monthly charts to make the information easier to understand.",
      },
      {
        title: "Maintaining a consistent application experience",
        description:
          "The dashboard and financial management screens needed to work together as one application. I focused on reusable frontend components, centralized API communication, and a responsive layout to maintain consistency across the experience.",
      },
    ],
    outcomes:
      "FinTrack brings income management, expense tracking, transaction history, and financial analytics into one application. The project demonstrates my ability to develop a full-stack application, connect a React frontend with backend services, implement authentication, and turn financial records into clear dashboard insights.",
    features: [
      "User registration and login",
      "Google Sign-In authentication",
      "Financial dashboard with income and expense summaries",
      "Income management",
      "Expense management",
      "Transaction history and tracking",
      "Category-wise expense breakdown",
      "Payment method analytics",
      "Monthly cash-flow visualization",
      "Financial health and savings rate insights",
      "Responsive web interface",
    ],
    role:
      "Full-stack Developer. Responsible for developing the frontend, backend API integration, authentication flow, dashboard, and income and expense management features.",
    stack: [
      "React",
      "JavaScript",
      "React Router",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Axios",
      "JWT",
      "Google Sign-In",
      "Recharts",
      "Git and GitHub",
    ],
  },

  {
    slug: "field-visit-tracker",
    title: "Field Visit Tracker – Offline-First Field Operations",
    categories: ["mobile"],
    preview: "phone",
    tone: "g",
    tag: "Featured · Mobile application",
    label: "Personal project",
    summary: "Offline-first mobile application for recording and synchronizing field visits",
    tags: [
      "React Native",
      "JavaScript",
      "SQLite",
      "NetInfo",
      "Offline-First",
      "Data Synchronization",
    ],
    links: [
      { label: "View details", to: "/projects/field-visit-tracker" },
    ],
    description:
      "Field Visit Tracker is an offline-first React Native mobile application for recording and managing customer field visits. It allows field employees to save customer details, visit locations, contact information, and notes locally, without depending on an active internet connection. Pending records can be synchronized when connectivity becomes available.",
    problem:
      "Field employees may work in locations with unreliable or unavailable internet access. Applications that depend entirely on a live connection can interrupt data entry and risk losing visit information. This project addresses that challenge by storing visit records locally and providing a workflow to synchronize pending records when connectivity returns.",
    goals: [
      "Allow field employees to create and review visit records without internet connectivity.",
      "Persist visit information locally using SQLite.",
      "Monitor network connectivity and identify when synchronization can be attempted.",
      "Provide pending and synced states for visit records.",
      "Support manual synchronization and automatic retry after failures.",
      "Keep the codebase modular by separating screens, reusable components, hooks, storage, and synchronization services.",
    ],
    architecture:
      "The application uses a modular React Native architecture. Screens and reusable components provide the user interface, while a custom hook coordinates visit data and connectivity state. A SQLite database accessed through React Native Nitro SQLite provides local persistence. React Native NetInfo monitors network connectivity, and a dedicated synchronization service processes pending records. The current synchronization flow uses a local simulated API receipt rather than a production remote backend.",
    challenges: [
      {
        title: "Supporting data entry without connectivity",
        description:
          "The application stores visit records in SQLite so users can create and retrieve records even when the device is offline. Newly created records are marked as pending until the synchronization workflow processes them.",
      },
      {
        title: "Detecting when synchronization can run",
        description:
          "React Native NetInfo monitors network connectivity. The application uses connectivity changes to trigger synchronization attempts when an internet connection becomes available.",
      },
      {
        title: "Handling synchronization failures and retries",
        description:
          "The synchronization service records errors and retains records that have not been synchronized. It uses exponential backoff for automatic retry attempts and supports manual synchronization.",
      },
      {
        title: "Avoiding overlapping and duplicate synchronization work",
        description:
          "A shared in-flight synchronization promise prevents concurrent synchronization runs. Stable visit identifiers support idempotent handling of simulated synchronization receipts.",
      },
    ],
    outcomes:
      "The application demonstrates offline data capture, SQLite persistence, connectivity monitoring, and a structured synchronization workflow with retry and error-handling mechanisms. Synchronization is currently demonstrated through a local simulated API receipt; a production backend integration is not yet implemented.",
    features: [
      "Create and save customer field visit records",
      "View locally stored visit records",
      "SQLite-based offline data persistence",
      "Online and offline connectivity status",
      "Pending and synced record statuses",
      "Automatic synchronization trigger when connectivity returns",
      "Manual synchronization",
      "Exponential-backoff retry handling",
      "Synchronization error recording",
      "Protection against concurrent synchronization runs",
    ],
    role:
      "Mobile Application Developer. Developed the React Native screens and reusable components, implemented SQLite local storage, integrated network connectivity monitoring, and built the synchronization service and retry workflow.",
    stack: [
      "React Native 0.89.1",
      "React 19.3.0",
      "JavaScript (ES6+)",
      "React Native Nitro SQLite 9.2.2",
      "SQLite",
      "React Native NetInfo 11.4.1",
      "React Hooks",
      "React Native CLI",
      "Jest",
      "Git and GitHub",
    ],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug) {
  return projects.filter((project) => project.slug !== slug);
}
