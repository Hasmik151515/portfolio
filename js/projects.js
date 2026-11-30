

const projects = [
  {
    id: "varorditun",
    title: "VarordiTun.am",
    category: "Web Application",
    description:
      "A comprehensive driving theory preparation web application featuring interactive practice tests, structured road rules, and user progress tracking.",
    image: "images/varorditun.jpg",
    technologies: ["HTML5", "CSS3", "JavaScript", "Firebase", "Firebase Authentication", "Firestore"],
    liveUrl: "https://varorditun.am",
    githubUrl: "",
    featured: true,
    details:
      "VarordiTun.am is a web platform designed to help learners study traffic rules and prepare effectively for driving theory exams. It combines clean, distraction-free navigation with interactive test modules, user account authentication, and cloud-backed data storage.",
    features: [
      "Interactive driving theory practice tests with instant feedback",
      "Structured traffic regulations and visual road sign study sections",
      "User account sign-in and session management via Firebase Authentication",
      "Persistent user progress and test data stored in Cloud Firestore",
      "Responsive interface optimized for both desktop and mobile study"
    ]
  },
  {
    id: "codequiz",
    title: "CodeQuiz",
    category: "Interactive Web App",
    description:
      "An interactive programming quiz web application built to reinforce core web development and logic concepts through structured challenges.",
    image: "images/codequiz.jpg",
    technologies: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
    liveUrl: "",
    githubUrl: "",
    featured: false,
    details:
      "CodeQuiz provides developers and learners with an interactive environment to test their knowledge of programming fundamentals. Designed with clear visual hierarchy and immediate answer validation, it turns self-assessment into a focused learning workflow.",
    features: [
      "Topic-based coding questions with instant answer evaluation",
      "Clean score tracking and post-quiz review summary",
      "Responsive layout styled for fast, focused readability",
      "Modular JavaScript question bank for straightforward expansion"
    ]
  },
  {
    id: "personal-portfolio",
    title: "Hasmik Vardazaryan — Personal Portfolio",
    category: "Personal Project",
    description: "A personal portfolio website designed and developed to showcase my skills, selected projects, and professional identity.",
    image: "images/portfolio.png",
    technologies: [
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "JavaScript",
        "EmailJS"
    ],
    liveUrl: "",
    githubUrl: "",
    featured: true,
    details: "Featuring an editorial dark aesthetic, champagne accents, responsive layouts, interactive project presentations, smooth animations, and a contact form integrated with EmailJS."
},
{
  id: "finora",
  title: "Finora",
  category: "Web Application",
  featured: true,

  description: "A modern personal finance management application designed to help users track income, manage expenses, set monthly budgets, and understand their financial activity through interactive analytics.",

  details: "Finora is a comprehensive personal finance management application built with React and TypeScript. It allows users to manage their financial activities through an intuitive dashboard, organize transactions, monitor budgets, and analyze spending habits. Firebase Authentication provides user registration and login, while Cloud Firestore stores user-specific financial data. The application also includes interactive charts, CSV export, multi-currency support, and a responsive interface with dark and light themes.",

  image: "images/finora.png",

  features: [
    "Dashboard with balance, income, and expenses overview",
    "Add, edit, and delete income and expense transactions",
    "Interactive financial analytics and charts",
    "Monthly budget creation and tracking",
    "Monthly and yearly financial reports",
    "User registration and login with Firebase Authentication",
    "Secure user-specific data storage with Cloud Firestore",
    "Dark and Light mode",
    "Responsive design for mobile and desktop",
    "Search and transaction filters",
    "CSV export",
    "Multi-currency support",
    "Expense categories",
    "Profile and account settings"
  ],

  technologies: [
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Firebase Authentication",
    "Cloud Firestore",
    "Recharts",
    "React Router"
  ],

  live: "",
  github: ""
}
];
