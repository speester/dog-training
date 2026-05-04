/* eslint-disable */
/**
 * Generated `api` utility.
 * Regenerate with `npx convex dev` after adding functions.
 */
import type { ApiFromModules, FilterApi, FunctionReference } from "convex/server";
import { anyApi } from "convex/server";
import type * as projects from "../projects.js";
import type * as pagesAgent from "../pagesAgent.js";

const fullApi: ApiFromModules<{
  projects: typeof projects;
  pagesAgent: typeof pagesAgent;
}> = anyApi as any;

export const api: FilterApi<typeof fullApi, FunctionReference<any, "public">> = anyApi as any;
export const internal: FilterApi<typeof fullApi, FunctionReference<any, "internal">> = anyApi as any;
