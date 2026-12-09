import { prompt } from "@grok/agent-sdk";
import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

const Kind = z.enum(["create_jira", "update_jira"]);

type ReminderRecord = {
  kind: "create_jira" | "update_jira";
  threadKey: string;
  source?: "gmail" | "slack";
  fingerprint?: string;
  claimedAt: string;
  exp: number;
};

export default defineTool({
  description: prompt`
    Read whether a reminder was already claimed for a customer thread.
    Use this to inspect prior gates without claiming a new reminder.
  `,
  effect: "read",
  inputSchema: z.object({
    threadKey: z.string().min(1),
    kind: Kind,
  }),
  async execute({ threadKey, kind }, ctx) {
    const key = `nudge:${kind}:${threadKey}`;
    const now = Date.now();
    const existing = (await ctx.host.kv.get(key)) as ReminderRecord | undefined;

    if (!existing) {
      return { found: false as const, key };
    }

    if (existing.exp < now) {
      await ctx.host.kv.delete(key);
      return { found: false as const, key, expired: true as const };
    }

    return {
      found: true as const,
      key,
      kind: existing.kind,
      threadKey: existing.threadKey,
      source: existing.source,
      fingerprint: existing.fingerprint,
      claimedAt: existing.claimedAt,
      exp: existing.exp,
    };
  },
});
