import {
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  Github,
  GraduationCap,
  Linkedin,
  Mic2,
  Monitor,
  Sparkles,
  Target,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import laptopPadlockPhoto from "@/assets/projects/laptop-padlock.jpg.asset.json";
import onlineShoppingPhoto from "@/assets/projects/online-shopping.jpg.asset.json";
import podcastMicrophonesPhoto from "@/assets/projects/podcast-microphones.jpg.asset.json";

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "featured", label: "Featured" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const socialProfiles: { label: string; href: string; icon: LucideIcon }[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aayushi-malik-629472417",
    icon: Linkedin,
  },
  { label: "GitHub", href: "https://github.com/aayushimalik202-afk", icon: Github },
  { label: "LeetCode", href: "https://leetcode.com/u/Aayushi_Malik/", icon: Code2 },
];

export const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: "Programming", icon: Code2, skills: ["C", "C++", "Java", "Python", "JavaScript", "PHP"] },
  { title: "Frontend", icon: Monitor, skills: ["HTML", "CSS", "React", "Tailwind CSS"] },
  { title: "Backend", icon: BriefcaseBusiness, skills: ["Node.js", "Express.js", "Django"] },
  { title: "Databases", icon: Database, skills: ["MongoDB", "MySQL", "Firebase"] },
  { title: "Tools", icon: Sparkles, skills: ["Git", "GitHub", "VS Code", "Figma"] },
  {
    title: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["Artificial Intelligence", "Machine Learning", "AI tools"],
  },
];

export const projects: {
  title: string;
  description: string;
  label: string;
  href: string;
  image: string;
  imageAlt: string;
}[] = [
  {
    title: "Fluent Voice Garden",
    description: "A voice-focused application project.",
    label: "Voice application",
    href: "https://fluent-voice-garden.vercel.app",
    image: podcastMicrophonesPhoto.url,
    imageAlt: "Two studio microphones on boom arms in a podcast studio",
  },
  {
    title: "Amazon Clone",
    description: "An e-commerce website clone inspired by Amazon.",
    label: "E-commerce",
    href: "https://amazonclone-lime-two.vercel.app",
    image: onlineShoppingPhoto.url,
    imageAlt: "Person holding a payment card while shopping online on a laptop",
  },
  {
    title: "Fake URL Detector",
    description: "An application focused on identifying potentially suspicious URLs.",
    label: "URL safety",
    href: "https://fakeurl-detector.vercel.app",
    image: laptopPadlockPhoto.url,
    imageAlt: "Padlock resting on a laptop keyboard",
  },
];

export const featuredActivities = [
  {
    title: "Binary Club Volunteer & Team Mentor",
    tag: "Leadership & Volunteering",
    description:
      "Served as a core member and event volunteer for the Binary Club at RKGIT, where I also mentored a student team during the club's technical event.",
    image: "binaryClub",
  },
  {
    title: "3rd Place – English Debate Competition",
    tag: "Public Speaking",
    description:
      "Secured 3rd position in an English Debate Competition held at American Institute of English Language, showcasing structured argumentation and public speaking skills.",
    image: "englishDebate",
  },
  {
    title: "Industrial Visit to NASSCOM, Gurugram",
    tag: "Industry Exposure",
    description:
      "Participated in an RKGIT AIML department industrial visit to NASSCOM in Gurugram, gaining firsthand insights into tech industry workflows and emerging trends.",
    image: "nasscomVisit",
  },
  {
    title: "4th Place – Algorithm Odyssey Tech Event",
    tag: "Technical Competition",
    description:
      "Competed in the Algorithm Odyssey technical event with my team, securing 4th place through collaborative problem-solving and algorithmic thinking.",
    image: "algorithmOdyssey",
  },
] as const;

export type FeaturedActivity = (typeof featuredActivities)[number];

export const certifications = [
  "Artificial Intelligence",
  "AI – Data Engineering Analyst",
  "AI DevOps Analyst",
  "Cybersecurity",
  "Full Stack Development",
  "OpenAI Workshop",
  "AI Chatbot Workshop",
  "Tech Heist",
  "Algorithm Odyssey",
  "ChatGPT AI Quiz",
  "English Debate Competition",
  "Binary Hacks 4.0 – Certificate of Appreciation",
];

export const services: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Website Design",
    description: "Modern, responsive and visually appealing websites.",
    icon: Monitor,
  },
  {
    title: "Full Stack Development",
    description: "Frontend and backend development for complete web applications.",
    icon: Code2,
  },
  {
    title: "AI/ML Solutions",
    description: "Intelligent applications and AI-powered solutions.",
    icon: BrainCircuit,
  },
];

export const educationHighlights = [
  { label: "Class 12", value: "80%", icon: GraduationCap },
  { label: "Class 10", value: "91.2%", icon: BadgeCheck },
  { label: "Expected graduation", value: "2029", icon: Award },
];

export const experienceEntries = [
  {
    organization: "InAmigos Foundation",
    role: "AI Intern",
    duration: "31 October – 17 November",
    status: "Completed",
  },
  {
    organization: "Pledge India Foundation",
    role: "No-Code Development Intern",
    duration: "Currently working",
    status: "In progress",
  },
];

export const projectTopics = [
  { label: "Freelancer", icon: BriefcaseBusiness },
  { label: "Web Development", icon: Code2 },
  { label: "App Development", icon: Monitor },
  { label: "AI/ML Enthusiast", icon: BrainCircuit },
  { label: "State-Level Shooter", icon: Target },
  { label: "Binary Club Member", icon: UsersRound },
  { label: "Hackathons & Community", icon: Mic2 },
];
