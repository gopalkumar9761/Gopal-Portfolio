// Edit all your details here. You do not need to touch any other file.

export const profile = {
  name: "Gopal Kumar",
  initials: "GK",
  role: "Java Backend & Full-Stack Developer",
  headline: "I build reliable backend systems and clean web apps.",
  summary:
    "Third-year B.Tech CSE student at ACET Aligarh. I work with Java, Spring Boot, MySQL and React, and I have deployed three full-stack projects.",
  location: "Aligarh, India",
  email: "your.email@example.com", // replace
  github: "https://github.com/your-username", // replace
  linkedin: "https://linkedin.com/in/your-username", // replace
  leetcode: "https://leetcode.com/your-username", // replace
  resume: "/resume.pdf", // put resume.pdf in the /public folder
  photo: "", // example: "/photo.jpg" (file in /public). Leave empty to show initials.
};

export const stats = [
  { value: "450+", label: "LeetCode problems solved in Java" },
  { value: "3", label: "Full-stack projects deployed" },
  { value: "7.5", label: "CGPA in B.Tech CSE" },
  { value: "3rd yr", label: "ACET Aligarh" },
];

export const about = [
  "I am a Computer Science student who enjoys turning real problems into working software. My main focus is Java backend and full-stack development.",
  "I work with Core Java, Spring Boot, REST APIs, MySQL and React.js. To keep my problem-solving sharp, I practise Data Structures and Algorithms in Java every week and have solved over 450 problems on LeetCode.",
  "Outside of code, I read books. It improves my focus, mindset and the way I learn new things.",
];

export const skills = [
  { group: "Backend", items: ["Core Java", "Spring Boot", "REST APIs", "Spring Data JPA", "OOP"] },
  { group: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3"] },
  { group: "Database", items: ["MySQL", "SQL", "Schema design"] },
  { group: "Foundations", items: ["Data Structures", "Algorithms", "Git & GitHub", "Problem solving"] },
];

export const projects = [
  {
    title: "Online Exam Management System",
    type: "Full-stack web application",
    desc: "A platform where admins create exams and students take them online, with results generated automatically.",
    points: [
      "Separate flows for admins and students",
      "Exam creation, timed attempts and automatic scoring",
      "REST API on Spring Boot with MySQL storage",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "React"],
    live: "#", // replace with deployed link
    code: "#", // replace with GitHub link
  },
  {
    title: "AI Resume Reviewer",
    type: "AI-powered web application",
    desc: "Upload a resume and get structured AI feedback on content, clarity and improvements.",
    points: [
      "Resume upload and analysis through a backend API",
      "Clear, actionable suggestions for each section",
      "Responsive React interface",
    ],
    stack: ["Spring Boot", "React", "REST API", "AI"],
    live: "#",
    code: "#",
  },
  {
    title: "Notes Hub",
    type: "Student platform",
    desc: "A single place for students to upload, find and share study notes instead of searching through chat groups.",
    points: [
      "Upload and browse notes by subject",
      "Simple, fast search and clean layout",
      "Deployed and used by real students",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "React"],
    live: "#",
    code: "#",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering",
  school: "ACET Aligarh",
  detail: "Currently in 3rd year. CGPA: 7.5",
};
