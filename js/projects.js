/**
 * ============================================================================
 * CENTRALIZED PROJECT DATA (Single Source of Truth)
 * ============================================================================
 * How to add a new project:
 * 1. Copy one object block below.
 * 2. Paste it into the `projects` array (separated by a comma).
 * 3. Update the fields (`id`, `title`, `category`, `description`, etc.).
 * 4. Optional fields:
 *    - `image`: Path to screenshot (e.g., "images/my-project.jpg"). Leave "" if none.
 *    - `githubUrl`: Link to GitHub repo. Leave "" if private or unavailable.
 *    - `liveUrl`: Link to live website. Leave "" if not deployed yet.
 *    - `featured`: Set to `true` to highlight the project and span full width on desktop.
 * ============================================================================
 */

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
}
];
