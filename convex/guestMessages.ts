import { paginationOptsValidator } from "convex/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) =>
    await ctx.db
      .query("guestMessages")
      .withIndex("by_submittedAt")
      .order("asc")
      .paginate(args.paginationOpts),
});

export const submit = mutation({
  args: { content: v.string() },
  handler: async (ctx, args) => {
    const content = args.content.trim();
    if (content.length === 0) {
      throw new Error("Ucapan tidak boleh kosong.");
    }

    return await ctx.db.insert("guestMessages", {
      content,
      submittedAt: Date.now(),
    });
  },
});
