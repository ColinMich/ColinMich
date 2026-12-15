import { web, backend } from "../assets";
import traffic from "../assets/traffic.png";
import emotion from "../assets/emotion.jpeg";
import eggboiler from "../assets/eggboiler.png";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "work", title: "Projects" },
  { id: "contact", title: "Contact" },
];

export const services = [
  { title: "Full-stack application development", icon: web },
  { title: "AI and machine learning applications", icon: backend },
];

export const technologies = [
  { name: "Frontend Engineering", skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"] },
  { name: "Backend Engineering", skills: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs"] },
  { name: "AI & Machine Learning", skills: ["Machine Learning", "Deep Learning", "LLM applications", "AI integrations"] },
  { name: "Development Tools", skills: ["Git", "GitHub", "Modern development workflows"] },
];

export const experiences = [
  { title: "Software Engineer II", company_name: "Torcue AI", date: "Current", points: [] },
  { title: "Software Engineer I", company_name: "Torcue AI", date: "August 2025", points: [] },
  { title: "Software Engineer Trainee", company_name: "Torcue AI", date: "July 2024", points: [] },
];

export const education = [
  { program: "e-M.Tech in AI, ML & Data Science", institution: "IIIT Kottayam", date: "Currently pursuing" },
  { program: "B.Tech in Computer Science and Engineering", institution: "Rajagiri School of Engineering & Technology, Kochi", detail: "Minor in Robotics and Automation" },
];

export const projects = [
  {
    name: "Adaptive Traffic Signal Optimisation",
    description: "A SUMO and Python simulation exploring adaptive traffic signal timing, including fixed timing and Q-learning strategies.",
    tags: ["Python", "SUMO", "Reinforcement learning"], image: traffic,
    source_code_link: "https://github.com/ColinMich/Adaptive-Traffic-Control",
  },
  {
    name: "Emotion Wellness Partner",
    description: "An emotion detection project using OpenCV and a CNN model, paired with music and activity recommendations.",
    tags: ["Python", "OpenCV", "Deep learning"], image: emotion,
  },
  {
    name: "Interactive Egg Boiler",
    description: "A React timer for soft, medium, and hard boiled eggs, built around interactive state and a real-time countdown.",
    tags: ["React", "JavaScript"], image: eggboiler,
    source_code_link: "https://github.com/ColinMich/eggBoiler",
  },
];
