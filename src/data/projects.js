export const projects = [
  {
    title: "Administrative Management Platform",
    type: "Private real project",
    status: "Completed / locally hosted",
    description:
      "A private MERN + TypeScript administrative platform for managing receipts, certificates, users, validations, statistics, activity logs, A4 printing, advanced search, and role-based workflows.",
    impact:
      "Built for a real Moroccan administrative environment and hosted on a local network server without exposing private data.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "TailwindCSS", "Zustand", "Recharts", "Framer Motion"],
    features: [
      "Secure authentication with SUPER_ADMIN, ADMIN, and AGENT roles",
      "Receipt and certificate management",
      "Advanced search, edit, soft delete, and restore",
      "Statistics dashboard and employee tracking",
      "A4 document generation and printing",
      "Activity logs and validation workflow",
      "LAN hosting for internal administrative use",
    ],
    privacy:
      "Live demo unavailable due to administrative/private data restrictions. Screenshots, blurred data, architecture, and feature overview can be shown safely.",
  },
  {
    title: "Courier Management Applications",
    type: "Real local systems",
    status: "Built and improved",
    description:
      "Local web applications for managing administrative courier workflows in hospital environments, starting with Laravel/React basics and later improving toward MERN-based solutions.",
    stack: ["Laravel", "React", "MERN", "Windows Server", "LAN"],
    features: ["Courier tracking", "Local deployment", "Workflow improvements", "Bug fixing", "Internal administration usage"],
  },
  {
    title: "IT Platform Collaboration",
    type: "Team collaboration",
    status: "In progress / learning collaboration",
    description:
      "Collaboration with a classmate on an IT platform using Next.js, TypeScript, MongoDB, Express, and Better Auth for authentication.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Express", "Better Auth"],
    features: ["Modern frontend", "Authentication", "Team collaboration", "Full-stack architecture practice"],
  },
  {
    title: "Small E-commerce Website",
    type: "Practice project",
    status: "Needs improvement",
    description:
      "Small e-commerce project using Firebase, planned for UI/UX, architecture, and feature improvements.",
    stack: ["React", "Firebase", "TailwindCSS"],
    features: ["Product display", "Firebase usage", "Frontend practice", "Future improvements planned"],
  },
];
