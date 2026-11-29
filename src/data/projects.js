export const projects = [
  {
    id: "level-ops-platform",
    title: "Level Logistics Platform",
    category: "Full Stack · Logistics · 3PL",
    summary:
      "Internal 3PL operations platform covering inventory, operations, dispatch scheduling, quality, and transport.",
    problem:
      "Critical processes were spread across Excel sheets, Apps Script, and AppSheet, with manual tasks covered by overtime. The platform brings them into one system with reliable data, controlled access, and automation, reducing errors and operating times.",
    solution:
      "A Next.js 16 platform that combines BigQuery analytics with Firestore operational data, three-axis access control on Firebase Auth, and AI features for inventory capture, documentation search, and data querying. This portfolio version runs on mocked data.",
    highlights: [
      "Dashboards and KPIs per area, with analytics data from BigQuery and operational data from Firestore",
      "Three-axis access control built on Firebase Auth",
      "AI inventory: an app reads label photos with Gemini on Vertex AI and extracts their data",
      "RPA for critical manual processes, saving 3–8 hours of work per day",
      "RAG agent that answers questions about company documentation",
      "Data assistant with tool calling that queries BigQuery",
      "Automations: transactional emails, Google Calendar integration, and image processing",
      "AI-assisted SDD, automated testing, and CI/CD all the way to production",
    ],
    stack: [
      "Next.js 16",
      "TypeScript",
      "TanStack Query / Table",
      "BigQuery",
      "Firebase",
      "Gemini + Vertex AI",
      "Playwright / Cloud Run",
      "Cloud Scheduler / Resend",
    ],
    image: "/level_platform_img.svg",
    alt: "Level Logistics operations platform dashboard preview",
    repo: "",
    demo: "",
  },
  {
    id: "finance-tracker",
    title: "Personal Finance Tracker",
    category: "Full Stack · Data",
    summary:
      "Web app to record income and expenses, organize transactions by category, and explore financial data through interactive dashboards.",
    problem:
      "Personal finance data is often scattered across spreadsheets, which makes spending patterns and category totals hard to see.",
    solution:
      "A Flask application with SQLAlchemy models, category-based transactions, and Chart.js dashboards for a clear view of the data.",
    highlights: [
      "Create, edit, and delete income and expense records",
      "Organize transactions by category",
      "Interactive Chart.js dashboards",
      "SQLite persistence through SQLAlchemy",
    ],
    stack: ["Python", "Flask", "SQLAlchemy", "SQLite", "Chart.js", "JavaScript"],
    image: "/finance_tracker_img_1.JPG",
    alt: "Personal Finance Tracker dashboard",
    repo: "https://github.com/adrianzir/finance-tracker-app",
    demo: "",
  },
  {
    id: "gym-routines",
    title: "Gym Routines App",
    category: "Full Stack",
    summary:
      "Web app to create, edit, and delete Push/Pull/Legs workout routines with dynamically added exercises.",
    problem:
      "Tracking workout routines and exercises flexibly usually means manual notes or rigid templates that are hard to update.",
    solution:
      "A Flask and Jinja2 app with dynamic JavaScript forms and JSON persistence for routines and their exercises.",
    highlights: [
      "Create, edit, and delete workout routines",
      "Add multiple exercises dynamically",
      "Push/Pull/Legs routine structure",
      "JSON-based data persistence",
    ],
    stack: ["Python", "Flask", "Jinja2", "JavaScript", "JSON"],
    image: "/gym_app_img_1.JPG",
    alt: "Gym Routines App landing page",
    repo: "",
    demo: "https://gym-app-u2d1.onrender.com",
  },
  {
    id: "ensurance-co",
    title: "Ensurance Co. Portal",
    category: "Full Stack · Insurance",
    summary:
      "Insurance platform to browse products, register, purchase policies online, and manage them from a customer dashboard.",
    problem:
      "Insurance purchasing is often a manual, branch-dependent process with little self-service visibility for customers.",
    solution:
      "A Django application with a product catalog, authentication, a complete purchase flow, and a personalized policy dashboard.",
    highlights: [
      "Insurance product catalog",
      "Registration and login",
      "Online policy purchase flow",
      "Customer dashboard for policy management",
      "Responsive Django templates",
    ],
    stack: ["Python", "Django", "SQLite", "HTML5", "CSS3"],
    image: "/frontal_seguros_img_1.JPG",
    alt: "Ensurance Co. Portal landing page",
    repo: "https://github.com/adrianzir/ensurance-co-app",
    demo: "",
  },
  {
    id: "wild-store",
    title: "Wildd Store",
    category: "Frontend · E-commerce",
    summary:
      "E-commerce storefront to browse clothing products and add items to a shopping cart.",
    problem:
      "Small clothing stores need a simple, responsive storefront without the weight of a full e-commerce platform.",
    solution:
      "A responsive frontend with product browsing, cart interactions, and SASS-based styling.",
    highlights: [
      "Product browsing experience",
      "Add-to-cart interactions",
      "Responsive layout for mobile and desktop",
      "SASS-based styling",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "SASS", "Responsive Design"],
    image: "/wild_store_img.JPG",
    alt: "Wildd Store storefront",
    repo: "",
    demo: "",
  },
  {
    id: "football-app",
    title: "Football Stats App",
    category: "Frontend · API",
    summary:
      "Football statistics explorer built with React and Vite, consuming the APIFootball REST API.",
    problem:
      "Football statistics are spread across APIs and are hard to browse without a focused, fast interface.",
    solution:
      "A React single-page app that fetches countries, competitions, and top scorers, with client-side routing and hooks for async state.",
    highlights: [
      "APIFootball REST API integration",
      "Browse countries and competitions",
      "Top scorers view",
      "React Router client-side navigation",
      "Async data handling with React hooks",
    ],
    stack: ["React", "Vite", "JavaScript", "React Router", "REST API"],
    image: "/futbol_app_img_1.JPG",
    alt: "Football Stats App screenshot",
    repo: "https://github.com/adrianzir/futbol-app",
    demo: "",
  },
];
