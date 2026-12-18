
export const profile = {
  name: "Lucas Taborda",
  photo: "/me.jpg",
  role: "Software Developer",
  bio: "Focused on Java, Spring Boot, microservices and backend development. Interested in software architecture, distributed systems and building clean, maintainable applications.",
  links: [
    { label: "GitHub", href: "https://github.com/LucasTaborda99" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lucas-taborda-dev/" },
  ],
};

export const experiences = [
  {
    role: "Developer",
    company: "Grupo Fertipar",
    period: "Sep 2022 - Present",
    description:
      "Develop and maintain RESTful APIs and microservices using Java and Spring Boot.\n\nContribute to front-end development with Next.js and mobile application development with Flutter.\n\nWork with containerization and orchestration technologies, including Docker, Kubernetes, ArgoCD and Longhorn, as well as database management using PL/SQL. Use GitLab for version control, CI/CD and collaborative development.",
    stack: [
      "Java",
      "Spring Boot",
      "React",
      "Next.js",
      "Flutter",
      "Docker",
      "Kubernetes",
      "PL/SQL",
    ],
  },
  {
    role: "Intern - Analysis",
    company: "Go On Associated",
    period: "Jan 2022 - Sep 2022",
    description:
      "Supported process improvement initiatives alongside clients and the technology team.\n\nAssisted with software development, Oracle database management, and business system operations using JD Edwards and Oracle Orchestrator.",
    stack: [
      "Oracle Database",
      "JD Edwards",
      "Oracle Orchestrator",
    ],
  },
];

export const projects = [
  {
    title: "Food Ordering System (In Progress)",
    description:
      "A microservices-based food ordering system developed while following a Udemy course, focusing on enterprise-level software architecture and distributed systems.\n\nExploring concepts such as Domain-Driven Design (DDD), Clean Architecture, Hexagonal Architecture, SAGA, Outbox, CQRS, and event-driven communication with Apache Kafka.",
    stack: [
      "Java 17",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "Apache Kafka",
      "Kubernetes",
      "Microservices",
    ],
    repo: "https://github.com/LucasTaborda99/food-ordering-system",
    demo: "",
  },
  {
    title: "Stock Analysis API with AI",
    description:
      "Backend application that fetches real-time Brazilian stock market data from the BRAPI API and uses an AI model (Mistral via OpenRouter) to generate financial analysis and risk assessments.\n\nIncludes RESTful endpoints documented with Swagger.",
    stack: [
      "Java 17",
      "Spring Boot",
      "MySQL",
      "JUnit",
      "Mockito",
      "MapStruct",
    ],
    repo: "https://github.com/LucasTaborda99/investimentos",
    demo: "",
  },
];

export const posts = [
  {
    title: "Unit Testing and GitLab CI/CD: Catching Bugs Before Deployment",
    date: "2026-12-18",
    readTime: "3 min read",
    summary:
      "How I integrated JUnit and Mockito tests into a GitLab CI/CD pipeline and verified that they could catch regressions before deployment.",
    href: "/blog/unit-testing-gitlab-ci-cd",
  },
  {
    title: "Understanding DDD: Ubiquitous Language and Value Objects",
    date: "2026-11-11",
    readTime: "5 min read",
    summary:
      "Two DDD concepts I'm learning: using the business language in code and creating objects that represent real concepts.",
    href: "/blog/ddd-ubiquitous-language-value-objects",
  },
  {
    title: "What I learned from my Kubernetes training",
    date: "2026-09-10",
    readTime: "4 min read",
    summary:
      "Some things I learned about Docker, Kubernetes and how to manage containerized applications.",
    href: "/blog/finished-kubernetes-training",
  },
];

export const courses = [
  {
    title: "Kubernetes training",
    school: "Ambiente Livre",
    year: "2026",
    href: "",
  },
  {
    title: "Postgraduate: Artificial Intelligence and Data Science",
    school: "UniCuritiba",
    year: "2025 - 2026",
    href: "",
  },
  {
    title: "Technology in Analysis and Systems Development",
    school: "UniCesumar",
    year: "2021 - 2024",
    href: "",
  },
];
