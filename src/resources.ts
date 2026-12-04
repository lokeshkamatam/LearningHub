export type Resource = {
  id: number;
  title: string;
  category: string;
  description: string;
  detail: string;
  icon: string;
  featured?: boolean;
  url: string;
};

// Add your SuperProfile URLs in the url field.
// Keep url as an empty string until you have the correct link.
export const resources: Resource[] = [
  {
    id: 1,
    title: "Java Playbook",
    category: "Java Programming",
    description: "Core Java concepts explained with examples and interview-focused notes.",
    detail: "Java",
    icon: "☕",
    featured: true,
    url: ""
  },
  {
    id: 2,
    title: "SQL Playbook",
    category: "SQL",
    description: "Learn SQL queries, database concepts and practical examples.",
    detail: "SQL",
    icon: "▤",
    featured: true,
    url: ""
  },
  {
    id: 3,
    title: "DSA Master Notes",
    category: "Data Structures & Algorithms",
    description: "A structured guide to problem-solving and essential DSA topics.",
    detail: "DSA",
    icon: "⌘",
    featured: true,
    url: ""
  },
  {
    id: 4,
    title: "Aptitude Mastery",
    category: "Aptitude Preparation",
    description: "Quantitative aptitude, logical reasoning and verbal ability resources.",
    detail: "APT",
    icon: "∑",
    url: ""
  },
  {
    id: 5,
    title: "HR Interview Questions",
    category: "Interview Preparation",
    description: "Common HR interview questions with clear, professional answers.",
    detail: "HR",
    icon: "◎",
    url: ""
  },
  {
    id: 6,
    title: "Spring Boot Playbook",
    category: "Spring Boot",
    description: "Understand Spring Boot fundamentals, REST APIs and key concepts.",
    detail: "SB",
    icon: "✳",
    url: ""
  },
  {
    id: 7,
    title: "Web Development Notes",
    category: "Web Development",
    description: "Explore the foundations of modern frontend and web development.",
    detail: "WEB",
    icon: "⌘",
    url: ""
  },
  {
    id: 8,
    title: "Placement Preparation",
    category: "Placement Preparation",
    description: "Organized preparation resources for technical and placement rounds.",
    detail: "JOB",
    icon: "↗",
    url: ""
  }
];

export const categories = [
  "All Resources",
  "Java Programming",
  "SQL",
  "Data Structures & Algorithms",
  "Aptitude Preparation",
  "Interview Preparation",
  "Spring Boot",
  "Web Development",
  "Placement Preparation"
];