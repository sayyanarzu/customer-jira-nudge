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

const TTL_MS = 7 * 24 * 60 * 60 * 1000;

function storageKey(kind: string, threadKey: string): string {
  return `nudge:${kind}:${threadKey}`;
}

export default defineTool({
  description: prompt`
    Gate a Slack DM reminder so the same customer thread is not nudged twice.
    Call this before sending any reminder. If allowed is false, do not DM.
    For update_jira, a new fingerprint may re-allow a nudge after prior claim.
  `,
  effect: "idempotent",
  inputSchema: z.object({
    threadKey: z
      .string()
      .min(1)
      .describe("Stable id for the email or Slack thread"),
    kind: Kind,
    source: z.enum(["gmail", "slack"]).optional(),
    fingerprint: z
      .string()
      .optional()
      .describe(
        "Optional content fingerprint; a new value can re-allow update_jira nudges",
      ),
  }),
  async execute(input, ctx) {
    const key = storageKey(input.kind, input.threadKey);
    const now = Date.now();
    const existing = (await ctx.host.kv.get(key)) as ReminderRecord | undefined;

    if (existing?.exp != null && existing.exp < now) {
      await ctx.host.kv.delete(key);
    } else if (existing) {
      const fingerprintChanged =
        input.kind === "update_jira" &&
        Boolean(input.fingerprint) &&
        Boolean(existing.fingerprint) &&
        input.fingerprint !== existing.fingerprint;

      if (!fingerprintChanged) {
        return {
          allowed: false as const,
          reason: "already_claimed" as const,
          key,
          claimedAt: existing.claimedAt,
          kind: existing.kind,
        };
      }
    }

    const record: ReminderRecord = {
      kind: input.kind,
      threadKey: input.threadKey,
      source: input.source,
      fingerprint: input.fingerprint,
      claimedAt: new Date(now).toISOString(),
      exp: now + TTL_MS,
    };
    await ctx.host.kv.put(key, record);

    return {
      allowed: true as const,
      reason: "claimed" as const,
      key,
      claimedAt: record.claimedAt,
    };
  },
});
