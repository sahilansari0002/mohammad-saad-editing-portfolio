import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    projectType: v.string(),
    message: v.string(),
    submittedAt: v.number(),
  }),
  
  projects: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(),
    tags: v.array(v.string()),
    thumbnailUrl: v.optional(v.string()),
    videoUrl: v.optional(v.string()),
    views: v.optional(v.number()),
    featured: v.boolean(),
  }).index("by_category", ["category"])
    .index("by_featured", ["featured"]),

  testimonials: defineTable({
    clientName: v.string(),
    rating: v.number(),
    testimonial: v.string(),
    projectType: v.optional(v.string()),
    featured: v.boolean(),
  }).index("by_featured", ["featured"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
