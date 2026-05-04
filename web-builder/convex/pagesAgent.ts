"use node";

import { v } from "convex/values";
import { Agent, run, type JsonSchemaDefinition } from "@openai/agents";
import { setDefaultOpenAIKey } from "@openai/agents-openai";
import { action } from "./_generated/server";
import { internal } from "./_generated/api";

const pagesOutputSchema: JsonSchemaDefinition = {
  type: "json_schema",
  name: "website_pages",
  strict: true,
  schema: {
    type: "object",
    properties: {
      pages: {
        type: "array",
        items: {
          type: "object",
          properties: {
            slug: { type: "string", description: "URL path segment, lowercase, hyphenated" },
            title: { type: "string" },
            purpose: { type: "string", description: "One sentence: why this page exists" },
          },
          required: ["slug", "title", "purpose"],
          additionalProperties: false,
        },
      },
    },
    required: ["pages"],
    additionalProperties: false,
  },
};

export const generatePages = action({
  args: {
    userId: v.string(),
    projectId: v.id("projects"),
    resolvedPrompt: v.string(),
    modelId: v.string(),
  },
  handler: async (ctx, args) => {
    const key = process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error(
        "OPENAI_API_KEY is not set. Add it in the Convex dashboard under Settings → Environment Variables.",
      );
    }
    setDefaultOpenAIKey(key);

    const agent = new Agent({
      name: "Pages planner",
      instructions:
        "You plan website pages for a business. Output must strictly match the JSON schema. Use concise, practical page lists (typically 5–15 pages) unless the user asks otherwise.",
      model: args.modelId,
      outputType: pagesOutputSchema,
    });

    try {
      const result = await run(agent, args.resolvedPrompt);
      const out = result.finalOutput as { pages?: unknown } | undefined;
      const json = JSON.stringify(out ?? {}, null, 2);
      await ctx.runMutation(internal.projects.recordPagesRun, {
        userId: args.userId,
        projectId: args.projectId,
        resultJson: json,
        error: undefined,
      });
      return { ok: true as const, pagesJson: json };
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      await ctx.runMutation(internal.projects.recordPagesRun, {
        userId: args.userId,
        projectId: args.projectId,
        resultJson: undefined,
        error: message,
      });
      throw e;
    }
  },
});
