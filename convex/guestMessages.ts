import { paginationOptsValidator } from "convex/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const MAX_MESSAGE_LENGTH = 280;
const MAX_EXPLICIT_LINES = 8;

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
    const lineCount = content.split(/\r\n|\r|\n/).length;
    if (
      content.length === 0 ||
      content.length > MAX_MESSAGE_LENGTH ||
      lineCount > MAX_EXPLICIT_LINES
    ) {
      throw new Error("Ucapan harus berisi 1–280 karakter dan maksimal 8 baris.");
    }

    return await ctx.db.insert("guestMessages", {
      content,
      submittedAt: Date.now(),
    });
  },
});
