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
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(slug) {
  return projects.filter((project) => project.slug !== slug);
}