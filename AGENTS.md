# customer-jira-nudge

Agent SDK project (`@grok/agent-sdk`). This file is
for coding agents editing the project. The served agent's prompt is
`bot/instructions.md`.

## Loop

```bash
npx --yes "@grok/agent-sdk@0.7.8" validate --dir .
npx --yes "@grok/agent-sdk@0.7.8" info --dir . --json
npx --yes "@grok/agent-sdk@0.7.8" run --dir . --message "..."
npx --yes "@grok/agent-sdk@0.7.8" eval --dir .
npm run check
```

Run the CLI under Node, never Bun.

## Layout

- `bot/instructions.md` is the always-on prompt. Keep it short.
- `bot/tools/<name>.ts` is one tool per file. The filename is the tool name.
- `bot/skills/customer-jira-reminders.md` owns create-vs-update tone and rules.
- `bot/mcp-connections/account.ts` is the Cursor account connector file (never `cursor.ts`).
- `bot/channels/slack.ts` is a stub until `slack create` runs with a personal login.
- `bot/schedules/customer-scan.md` is the weekday scan cron (UTC).
- `bot/lib/` is shared code. Never discovered.
- `evals/` is filesystem evals (`evals/evals.config.ts` required).
  Not `bot/evals/`. That path is ignored.

## Do not

- Grow host TypeScript for formatting, classification, or reply composition.
  That stays in instructions/skills. Host code owns auth, idempotency,
  evidence seeding, and side-effect gates.
- Add npm deps on a first cut. Stick to what `@grok/agent-sdk` already ships.
- Point `serve` at a parent folder during bring-up. It mounts every sibling.
- Deploy until the owner confirms.

## Pointers

- Package loop: `node_modules/@grok/agent-sdk/AGENTS.md`
- Skills: `node_modules/@grok/agent-sdk/skills/`
- Docs: `npx @grok/agent-sdk docs`
