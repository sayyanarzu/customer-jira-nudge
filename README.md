# customer-jira-nudge

Personal Agent SDK assistant that scans Gmail and Slack for external (non-Zuora)
customer conversations, checks for an existing JIRA, and DMs the owner to create
or update the ticket.

## What it does

- Periodic weekday scans (`bot/schedules/customer-scan.md`)
- Reminder 1: new external thread → summarize + remind to create JIRA
- Reminder 2: reply on a threaded issue → remind to update JIRA comments
- Dedupe via `claim_reminder` / `get_reminder_state` (`ctx.host.kv`)

## Local checks (no Cursor credential)

```bash
npx --yes "@grok/agent-sdk@0.7.8" validate --dir .
npx --yes "@grok/agent-sdk@0.7.8" info --dir . --json
npx --yes "@grok/agent-sdk@0.7.8" tool call claim_reminder --dir . --input '{"threadKey":"gmail:demo","kind":"create_jira","source":"gmail"}'
npx --yes "@grok/agent-sdk@0.7.8" eval --dir . --list
npx tsc --noEmit -p .
```

## Still needed before it can run for real

1. **Hosted deploy** (ask before running `cursor-agent-sdk` deploy) so Cursor
   account MCP connectors can attach.
2. **OAuth / Connect** on the Deployed Agents page for the owner's
   **Gmail**, **Slack**, and **Jira/Atlassian** connectors (`bot/mcp-connections/account.ts`).
   Rename entries in `servers` if the dashboard labels differ.
3. **Slack Socket Mode app** with a personal Cursor login (Cloud Agents cannot
   finish the wizard without that credential):

   ```bash
   npx --yes "@grok/agent-sdk@0.7.8" login
   npx --yes "@grok/agent-sdk@0.7.8" slack create --dir . --name "Customer Jira Nudge"
   ```

   Tokens land in `.env.local` as `CUSTOMER_JIRA_NUDGE_SLACK_*` (see `env.example`).

## Package

Agent SDK `@grok/agent-sdk@0.7.8`. Model: `grok-4.7` with `reasoning_effort=high` and `fast=true`.
