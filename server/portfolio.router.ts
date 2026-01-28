import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getProfile,
  updateProfile,
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getSkills,
  getSkillsByCategory,
  createSkill,
  updateSkill,
  deleteSkill,
  createContactMessage,
  getContactMessages,
  markContactMessageAsRead,
} from "./db";
import { notifyOwner } from "./_core/notification";

export const portfolioRouter = router({
  // Profile endpoints
  profile: router({
    get: publicProcedure.query(async () => {
      return await getProfile();
    }),
    update: protectedProcedure
      .input(
        z.object({
          name: z.string().optional(),
          title: z.string().optional(),
          tagline: z.string().optional(),
          summary: z.string().optional(),
          location: z.string().optional(),
          yearsOfExperience: z.number().optional(),
          email: z.string().email().optional(),
          phone: z.string().optional(),
          github: z.string().optional(),
          linkedin: z.string().optional(),
          twitter: z.string().optional(),
          cvUrl: z.string().optional(),
          cvFileName: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await updateProfile(input);
        return { success: true };
      }),
  }),

  // Project endpoints
  projects: router({
    list: publicProcedure.query(async () => {
      return await getProjects();
    }),
    get: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      return await getProjectById(input.id);
    }),
    create: protectedProcedure
      .input(
        z.object({
          title: z.string(),
          description: z.string(),
          shortDescription: z.string().optional(),
          category: z.string(),
          techStack: z.string(), // JSON string
          screenshotUrl: z.string().optional(),
          screenshotFileName: z.string().optional(),
          githubUrl: z.string().optional(),
          liveUrl: z.string().optional(),
          featured: z.number().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await createProject(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().optional(),
          description: z.string().optional(),
          shortDescription: z.string().optional(),
          category: z.string().optional(),
          techStack: z.string().optional(),
          screenshotUrl: z.string().optional(),
          screenshotFileName: z.string().optional(),
          githubUrl: z.string().optional(),
          liveUrl: z.string().optional(),
          featured: z.number().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateProject(id, data);
        return { success: true };
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteProject(input.id);
        return { success: true };
      }),
  }),

  // Skills endpoints
  skills: router({
    list: publicProcedure.query(async () => {
      return await getSkills();
    }),
    byCategory: publicProcedure
      .input(z.object({ category: z.string() }))
      .query(async ({ input }) => {
        return await getSkillsByCategory(input.category);
      }),
    create: protectedProcedure
      .input(
        z.object({
          name: z.string(),
          category: z.string(),
          proficiency: z.number().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await createSkill(input);
        return { success: true };
      }),
    update: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          name: z.string().optional(),
          category: z.string().optional(),
          proficiency: z.number().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateSkill(id, data);
        return { success: true };
      }),
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteSkill(input.id);
        return { success: true };
      }),
  }),

  // Contact endpoints
  contact: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email(),
          message: z.string().min(10),
        })
      )
      .mutation(async ({ input }) => {
        await createContactMessage(input);
        // Send notification to owner
        await notifyOwner({
          title: `New Contact Form Submission from ${input.name}`,
          content: `Email: ${input.email}\n\nMessage:\n${input.message}`,
        });
        return { success: true };
      }),
    list: protectedProcedure.query(async () => {
      return await getContactMessages();
    }),
    markAsRead: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await markContactMessageAsRead(input.id);
        return { success: true };
      }),
  }),
});
