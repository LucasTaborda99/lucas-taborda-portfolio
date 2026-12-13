// Edit this file only: all site content lives here.
export const profile = {
  name: "Lucas Taborda",
  photo: "/me.jpg",
  role: "Software Developer",
  bio: "I build websites and applications, love learning new technologies and care about writing clean code. Based in Curitiba, Brazil.",
  learning: "Currently learning: Kubernetes, AI and data science",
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
      "Develop RESTful APIs and microservices in Java with Spring, plus front-end work in React and mobile apps in Flutter. Work with Docker and Kubernetes, and use Git and GitLab for version control.",
    stack: ["Java", "Spring Boot", "React", "Flutter", "Docker", "Kubernetes", "PL/SQL"],
  },
  {
    role: "Intern - Analysis",
    company: "Go On Associated",
    period: "Jan 2022 - Sep 2022",
    description:
      "Followed improvement actions with customers and the technology team, supported software development, fed the Oracle database and worked with JD Edwards and Oracle Orchestrator.",
    stack: ["SQL", "Oracle", "Python", "Groovy", "C#"],
  },
];

export const projects = [
  {
    title: "Stock Analysis API with AI",
    description:
      "Backend that fetches real-time Brazilian stock prices from the BRAPI API and asks an AI model (Mistral, via OpenRouter) for a text analysis and risk rating. Documented with Swagger.",
    stack: ["Java 17", "Spring Boot", "MySQL", "JUnit", "Mockito", "MapStruct"],
    repo: "https://lnkd.in/dkAegBKb",
    demo: "",
  },
  {
    title: "Employee Registration",
    description:
      "University project: an employee registration system built with the MERN stack (MongoDB, Express, React and Node.js).",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    repo: "https://github.com/LucasTaborda99",
    demo: "",
  },
];

export const posts = [
  {
    title: "DDD basics: Ubiquitous Language and Value Objects",
    date: "2026-12-12",
    summary: "Two of the first Domain-Driven Design ideas I’m learning: speaking the business’s language in code, and modeling small concepts as immutable objects.",
    href: "/blog/ddd-ubiquitous-language-value-objects",
  },
  {
    title: "Finished my Kubernetes training",
    date: "2026-08-24",
    summary: "What I learned about container management and orchestration with my team at Grupo Fertipar.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7497655522221957120/",
  },
  {
    title: "Postgraduate degree in AI and Data Science",
    date: "2026-06-19",
    summary: "Finishing my postgraduate degree at UniCuritiba and what comes next.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7473800447170887682/",
  },
  {
    title: "Backend project with Java, Spring Boot and AI",
    date: "2025-06-18",
    summary: "How I integrated real stock market data with automated AI analysis.",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7341182085488869378/",
  },
];

export const courses = [
  { title: "Postgraduate: Artificial Intelligence and Data Science", school: "UniCuritiba", year: "2025 - 2026", href: "" },
  { title: "Kubernetes training", school: "Ambiente Livre", year: "2026", href: "" },
  { title: "Technology in Analysis and Systems Development", school: "UniCesumar", year: "2021 - 2024", href: "" },
];