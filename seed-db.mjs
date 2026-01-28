import { drizzle } from 'drizzle-orm/mysql2';
import { profile, projects, skills } from './drizzle/schema.ts';
import mysql from 'mysql2/promise';
import * as dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL is not set');
  process.exit(1);
}

async function seed() {
  try {
    const connection = await mysql.createConnection(DATABASE_URL);
    const db = drizzle(connection);

    console.log('Seeding profile...');
    await db.insert(profile).values({
      name: 'Ali Husnain',
      title: 'Full-Stack Developer',
      tagline: 'Building modern web experiences with clean code',
      summary: 'I am a passionate Full-Stack Developer with 3+ years of experience building scalable web applications. I specialize in React, Node.js, and cloud technologies. I love creating elegant solutions to complex problems and mentoring junior developers.',
      location: 'Pakistan / Remote',
      yearsOfExperience: 3,
      email: 'ali@example.com',
      github: 'https://github.com/alihusnain',
      linkedin: 'https://linkedin.com/in/alihusnain',
      twitter: 'https://twitter.com/alihusnain',
    });

    console.log('Seeding projects...');
    const projectsData = [
      {
        title: 'E-Commerce Platform',
        description: 'A full-stack e-commerce platform built with Next.js and Stripe. Features include product catalog, shopping cart, payment processing, and admin dashboard for inventory management.',
        shortDescription: 'Full-stack e-commerce platform with payment integration',
        category: 'Full-Stack',
        techStack: JSON.stringify(['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL']),
        screenshotUrl: 'https://via.placeholder.com/600x400?text=E-Commerce+Platform',
        githubUrl: 'https://github.com/alihusnain/ecommerce-platform',
        liveUrl: 'https://ecommerce-demo.vercel.app',
        featured: 1,
        order: 1,
      },
      {
        title: 'Task Management App',
        description: 'A collaborative task management application with real-time updates. Built with React and Firebase, it allows teams to create projects, assign tasks, and track progress in real-time.',
        shortDescription: 'Real-time collaborative task management with Firebase',
        category: 'Frontend',
        techStack: JSON.stringify(['React', 'Firebase', 'Tailwind CSS', 'Redux']),
        screenshotUrl: 'https://via.placeholder.com/600x400?text=Task+Management',
        githubUrl: 'https://github.com/alihusnain/task-manager',
        liveUrl: 'https://task-manager-demo.netlify.app',
        featured: 1,
        order: 2,
      },
      {
        title: 'AI Content Generator',
        description: 'An AI-powered content generation tool that uses OpenAI API to create blog posts, social media content, and marketing copy. Features include templates, tone customization, and content history.',
        shortDescription: 'AI-powered content generator using OpenAI API',
        category: 'AI',
        techStack: JSON.stringify(['Next.js', 'OpenAI API', 'Tailwind CSS', 'MongoDB']),
        screenshotUrl: 'https://via.placeholder.com/600x400?text=AI+Content+Generator',
        githubUrl: 'https://github.com/alihusnain/ai-content-gen',
        liveUrl: 'https://ai-content-gen.vercel.app',
        featured: 1,
        order: 3,
      },
    ];

    for (const proj of projectsData) {
      await db.insert(projects).values(proj);
    }

    console.log('Seeding skills...');
    const skillsData = [
      // Frontend
      { name: 'React', category: 'Frontend', proficiency: 95, order: 1 },
      { name: 'TypeScript', category: 'Frontend', proficiency: 90, order: 2 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 92, order: 3 },
      { name: 'Next.js', category: 'Frontend', proficiency: 88, order: 4 },
      { name: 'Vue.js', category: 'Frontend', proficiency: 75, order: 5 },
      // Backend
      { name: 'Node.js', category: 'Backend', proficiency: 93, order: 1 },
      { name: 'Express.js', category: 'Backend', proficiency: 90, order: 2 },
      { name: 'Python', category: 'Backend', proficiency: 85, order: 3 },
      { name: 'REST APIs', category: 'Backend', proficiency: 92, order: 4 },
      { name: 'GraphQL', category: 'Backend', proficiency: 80, order: 5 },
      // Databases
      { name: 'PostgreSQL', category: 'Databases', proficiency: 88, order: 1 },
      { name: 'MongoDB', category: 'Databases', proficiency: 85, order: 2 },
      { name: 'Firebase', category: 'Databases', proficiency: 82, order: 3 },
      { name: 'MySQL', category: 'Databases', proficiency: 80, order: 4 },
      // DevOps/Tools
      { name: 'Docker', category: 'DevOps', proficiency: 82, order: 1 },
      { name: 'Git', category: 'DevOps', proficiency: 95, order: 2 },
      { name: 'AWS', category: 'DevOps', proficiency: 78, order: 3 },
      { name: 'CI/CD', category: 'DevOps', proficiency: 80, order: 4 },
      // AI/Integrations
      { name: 'OpenAI API', category: 'AI', proficiency: 85, order: 1 },
      { name: 'Stripe Integration', category: 'AI', proficiency: 88, order: 2 },
      { name: 'Twilio', category: 'AI', proficiency: 75, order: 3 },
    ];

    for (const skill of skillsData) {
      await db.insert(skills).values(skill);
    }

    console.log('✅ Seeding completed successfully!');
    await connection.end();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();
