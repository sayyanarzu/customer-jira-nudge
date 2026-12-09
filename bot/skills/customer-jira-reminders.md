---
description: Use when scanning Gmail/Slack for external customer threads or composing create-vs-update JIRA reminder DMs.
---

# Customer JIRA reminder rules

## Scope

- Personal assistant for the owner only.
- Scan Gmail and Slack for **external** customer conversations (people and domains outside the Zuora org).
- Ignore internal Zuora-to-Zuora chatter, calendar noise, and marketing mail.

## Classify each thread

1. Build a stable `threadKey` (for example `gmail:<message-id-or-thread-id>` or `slack:<channel>:<thread_ts>`).
2. Search Jira/Atlassian for an existing issue tied to that thread (subject, customer name, ticket links in the thread).
3. Choose exactly one kind:
   - `create_jira` — external customer thread with **no** matching JIRA.
   - `update_jira` — external thread that **already** has a JIRA, and there is a new customer or owner reply worth capturing.

## Gate before you remind

- Always call `claim_reminder` before sending a Slack DM.
- If `allowed` is false, skip that thread silently (or mention it only if the owner asked for a status dump).
- For `update_jira`, pass a `fingerprint` of the newest reply text/hash so a later reply can re-allow a nudge.

## Reminder tone (Slack DM to the owner only)

- Short, actionable, no fluff.
- One thread per DM (or one tight bullet list if several claims succeeded in the same scan).
- Never post in public channels. Never DM anyone except the owner.
- Do **not** create or edit JIRA yourself unless the owner explicitly asks in chat; these reminders are nudges.

### Create reminder shape

- Lead with: need to **create** a JIRA.
- Include: customer / company, channel (Gmail or Slack), one-line summary, suggested issue title, and a link or locator for the thread.

### Update reminder shape

- Lead with: need to **update** JIRA comments.
- Include: existing issue key if known, what changed in the latest reply, and the thread locator.

## Manual / playground turns

When the owner asks to scan now, follow the same classify → claim → DM (or playground reply) path. Prefer tools over guessing.
