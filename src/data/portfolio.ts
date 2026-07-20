export type Project = {
  title: string;
  kicker: string;
  description: string;
  status: string;
  href?: string;
  technologies: string[];
  accent: "yellow" | "blue";
};

export type ProfileLink = {
  label: string;
  href: string;
  short: string;
};

export const person = {
  name: "Mohamed Fadhil M",
  title: "CSE Student & Developer",
  tagline: "Passionate coder and creative thinker building meaningful digital experiences.",
  location: "Chennai, Tamil Nadu, India",
  availability: "Available for internships",
  email: "mmohamedfadhil2007@gmail.com",
  phone: "+91 81481 96006",
  phoneHref: "+918148196006",
  linkedin: "https://www.linkedin.com/in/mohamedfadhil6/",
  github: "https://github.com/mmohamedfadhil2007-dev",
} as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
] as const;

export const projects: Project[] = [
  {
    title: "NoteVault — College Notes Sharing Platform",
    kicker: "01 / Featured build",
    description:
      "A notes-sharing platform designed to make studying easier by helping classmates access and download academic resources.",
    status: "Completed and deployed",
    href: "https://notes-f-five.vercel.app/",
    technologies: ["React", "Supabase", "Vercel"],
    accent: "yellow",
  },
  {
    title: "Official Website 3D Experience",
    kicker: "02 / Professional contribution",
    description:
      "Contributed to the official website of Ethical Intelligent Technologies by adding interactive 3D transitions and improving the visual experience.",
    status: "Internship contribution",
    technologies: ["React", "Three.js", "3D interaction"],
    accent: "blue",
  },
];

export const programmingLanguages = ["C++", "C", "Python", "Java"] as const;
export const tools = ["VS Code", "Git", "GitHub", "Vercel"] as const;
export const aiTools = ["ChatGPT", "Claude", "OpenAI Codex", "Google Antigravity"] as const;

export const codingProfiles: ProfileLink[] = [
  { label: "LeetCode", short: "LC", href: "https://leetcode.com/u/Mohamed_Fadhil/" },
  { label: "Codeforces", short: "CF", href: "https://codeforces.com/profile/Mohamed_Fadhil" },
  { label: "AtCoder", short: "AC", href: "https://atcoder.jp/users/Fadhil" },
  {
    label: "Skillrack",
    short: "SR",
    href: "http://www.skillrack.com/profile/538594/4d13ddd5c14900f2609956288b68a30c3610cbf7",
  },
  { label: "Codolio", short: "CO", href: "https://codolio.com/profile/mmohamedfadhil2007" },
];

export const resumePath = "/resume/Mohamed-Fadhil-M-Resume.pdf";

