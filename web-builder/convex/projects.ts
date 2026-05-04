import { v } from "convex/values";
import { internalMutation, mutation, query } from "./_generated/server";
import { coreFieldsValidator } from "./lib/coreValidators";

export const list = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    return await ctx.db
      .query("projects")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();
  },
});

export const create = mutation({
  args: { userId: v.string(), name: v.string() },
  handler: async (ctx, { userId, name }) => {
    const now = Date.now();
    const projectId = await ctx.db.insert("projects", {
      userId,
      name: name.trim() || "Untitled project",
      updatedAt: now,
    });

    const { emptyCore } = await import("./lib/defaultCore");
    await ctx.db.insert("projectData", {
      projectId,
      userId,
      core: emptyCore(),
      pagesPrompt: "",
      selectedModelId: "gpt-5.4",
      lastPagesResultJson: undefined,
      lastRunError: undefined,
      lastRunAt: undefined,
    });

    return projectId;
  },
});

export const rename = mutation({
  args: {
    userId: v.string(),
    projectId: v.id("projects"),
    name: v.string(),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== args.userId) {
      throw new Error("Project not found");
    }
    await ctx.db.patch(args.projectId, {
      name: args.name.trim() || project.name,
      updatedAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: { userId: v.string(), projectId: v.id("projects") },
  handler: async (ctx, { userId, projectId }) => {
    const project = await ctx.db.get(projectId);
    if (!project || project.userId !== userId) {
      throw new Error("Project not found");
    }
    const data = await ctx.db
      .query("projectData")
      .withIndex("by_project", (q) => q.eq("projectId", projectId))
      .unique();
    if (data) {
      await ctx.db.delete(data._id);
    }
    await ctx.db.delete(projectId);
  },
});

export const getWithData = query({
  args: { userId: v.string(), projectId: v.id("projects") },
  handler: async (ctx, { userId, projectId }) => {
    const project = await ctx.db.get(projectId);
    if (!project || project.userId !== userId) {
      return null;
    }
    const data = await ctx.db
      .query("projectData")
      .withIndex("by_project", (q) => q.eq("projectId", projectId))
      .unique();
    return { project, data };
  },
});

export const updateCore = mutation({
  args: {
    userId: v.string(),
    projectId: v.id("projects"),
    core: coreFieldsValidator,
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== args.userId) {
      throw new Error("Project not found");
    }
    const data = await ctx.db
      .query("projectData")
      .withIndex("by_project", (q) => q.eq("projectId", args.projectId))
      .unique();
    if (!data || data.userId !== args.userId) {
      throw new Error("Project data not found");
    }
    await ctx.db.patch(data._id, { core: args.core });
    await ctx.db.patch(args.projectId, { updatedAt: Date.now() });
  },
});

export const updateSetup = mutation({
  args: {
    userId: v.string(),
    projectId: v.id("projects"),
    pagesPrompt: v.string(),
    selectedModelId: v.string(),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== args.userId) {
      throw new Error("Project not found");
    }
    const data = await ctx.db
      .query("projectData")
      .withIndex("by_project", (q) => q.eq("projectId", args.projectId))
      .unique();
    if (!data || data.userId !== args.userId) {
      throw new Error("Project data not found");
    }
    await ctx.db.patch(data._id, {
      pagesPrompt: args.pagesPrompt,
      selectedModelId: args.selectedModelId,
    });
    await ctx.db.patch(args.projectId, { updatedAt: Date.now() });
  },
});

export const recordPagesRun = internalMutation({
  args: {
    userId: v.string(),
    projectId: v.id("projects"),
    resultJson: v.optional(v.string()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.projectId);
    if (!project || project.userId !== args.userId) {
      return;
    }
    const data = await ctx.db
      .query("projectData")
      .withIndex("by_project", (q) => q.eq("projectId", args.projectId))
      .unique();
    if (!data || data.userId !== args.userId) {
      return;
    }
    await ctx.db.patch(data._id, {
      lastPagesResultJson: args.resultJson,
      lastRunError: args.error,
      lastRunAt: Date.now(),
    });
    await ctx.db.patch(args.projectId, { updatedAt: Date.now() });
  },
});
