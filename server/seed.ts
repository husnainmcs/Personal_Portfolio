import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import { profile, projects, skills } from "../drizzle/schema";

async function seed() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL not set. Please create a .env file with DATABASE_URL.");
    process.exit(1);
  }

  const db = drizzle(process.env.DATABASE_URL);

  console.log("Seeding database...");

  // Seed profile
  try {
    await db.insert(profile).values({
      name: "Ali Husnain",
      title: "Full-Stack Developer",
      tagline: "Building modern web experiences with clean code and innovative solutions",
      summary: "I am a passionate Full-Stack Developer with 3+ years of experience building scalable web applications. I specialize in React, Node.js, TypeScript, and cloud technologies. I love creating elegant solutions to complex problems and am committed to writing clean, maintainable code.",
      location: "Pakistan / Remote",
      yearsOfExperience: 3,
      email: "ali@example.com",
      github: "https://github.com/alihusnain",
      linkedin: "https://linkedin.com/in/alihusnain",
      twitter: "https://twitter.com/alihusnain",
    });
    console.log("Profile seeded successfully");
  } catch (e: any) {
    if (e.code === "ER_DUP_ENTRY") {
      console.log("Profile already exists, skipping...");
    } else {
      console.error("Error seeding profile:", e.message);
    }
  }

  // Seed demo projects
  const demoProjects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with product management, shopping cart, payment integration, and admin dashboard. Built with modern technologies for optimal performance and user experience.",
      shortDescription: "Full-stack e-commerce solution with payment integration",
      category: "Full-Stack",
      techStack: JSON.stringify(["React", "Node.js", "PostgreSQL", "Stripe", "Redux", "Tailwind CSS"]),
      githubUrl: "https://github.com/alihusnain/ecommerce-platform",
      liveUrl: "https://demo-ecommerce.example.com",
      featured: 1,
      order: 1,
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat application with AI-powered features including smart replies, sentiment analysis, and language translation. Uses WebSocket for instant messaging and OpenAI API for AI capabilities.",
      shortDescription: "Real-time chat with AI-powered smart features",
      category: "AI",
      techStack: JSON.stringify(["Next.js", "OpenAI API", "Socket.io", "MongoDB", "TypeScript"]),
      githubUrl: "https://github.com/alihusnain/ai-chat-app",
      liveUrl: "https://ai-chat.example.com",
      featured: 1,
      order: 2,
    },
    {
      title: "Task Management Dashboard",
      description: "A comprehensive task management application with drag-and-drop functionality, team collaboration features, real-time updates, and detailed analytics. Perfect for agile teams.",
      shortDescription: "Collaborative task management with real-time updates",
      category: "Frontend",
      techStack: JSON.stringify(["React", "TypeScript", "Firebase", "DnD Kit", "Chart.js"]),
      githubUrl: "https://github.com/alihusnain/task-dashboard",
      liveUrl: "https://tasks.example.com",
      featured: 1,
      order: 3,
    },
  ];

  for (const project of demoProjects) {
    try {
      await db.insert(projects).values(project);
      console.log(`Project "${project.title}" seeded successfully`);
    } catch (e: any) {
      if (e.code === "ER_DUP_ENTRY") {
        console.log(`Project "${project.title}" already exists, skipping...`);
      } else {
        console.error(`Error seeding project "${project.title}":`, e.message);
      }
    }
  }

  // Seed skills
  const demoSkills = [
    // Frontend
    { name: "React", category: "Frontend", proficiency: 95, order: 1 },
    { name: "TypeScript", category: "Frontend", proficiency: 90, order: 2 },
    { name: "Next.js", category: "Frontend", proficiency: 88, order: 3 },
    { name: "Tailwind CSS", category: "Frontend", proficiency: 92, order: 4 },
    { name: "Vue.js", category: "Frontend", proficiency: 75, order: 5 },
    // Backend
    { name: "Node.js", category: "Backend", proficiency: 90, order: 1 },
    { name: "Express.js", category: "Backend", proficiency: 88, order: 2 },
    { name: "Python", category: "Backend", proficiency: 80, order: 3 },
    { name: "GraphQL", category: "Backend", proficiency: 78, order: 4 },
    { name: "REST APIs", category: "Backend", proficiency: 95, order: 5 },
    // Databases
    { name: "PostgreSQL", category: "Databases", proficiency: 85, order: 1 },
    { name: "MongoDB", category: "Databases", proficiency: 82, order: 2 },
    { name: "MySQL", category: "Databases", proficiency: 80, order: 3 },
    { name: "Redis", category: "Databases", proficiency: 75, order: 4 },
    // DevOps
    { name: "Docker", category: "DevOps", proficiency: 80, order: 1 },
    { name: "AWS", category: "DevOps", proficiency: 75, order: 2 },
    { name: "Git", category: "DevOps", proficiency: 95, order: 3 },
    { name: "CI/CD", category: "DevOps", proficiency: 78, order: 4 },
    // AI
    { name: "OpenAI API", category: "AI", proficiency: 82, order: 1 },
    { name: "LangChain", category: "AI", proficiency: 70, order: 2 },
    { name: "Machine Learning", category: "AI", proficiency: 65, order: 3 },
  ];

  for (const skill of demoSkills) {
    try {
      await db.insert(skills).values(skill);
      console.log(`Skill "${skill.name}" seeded successfully`);
    } catch (e: any) {
      if (e.code === "ER_DUP_ENTRY") {
        console.log(`Skill "${skill.name}" already exists, skipping...`);
      } else {
        console.error(`Error seeding skill "${skill.name}":`, e.message);
      }
    }
  }

  console.log("\nSeeding completed!");
  process.exit(0);
}

seed().catch((e) => {
  console.error("Seeding failed:", e);
  process.exit(1);
});
