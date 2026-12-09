---
cron: "30 3,7,11 * * 1-5"
---

Run a personal customer-conversation scan for the owner only.

1. Load the `customer-jira-reminders` skill.
2. Use Gmail and Slack MCP tools to find recent external customer conversations (outside the Zuora org).
3. For each thread, use Jira/Atlassian MCP tools to check whether a JIRA already exists for that conversation.
4. Before any Slack DM, call `claim_reminder` with a stable `threadKey` and the correct `kind`.
5. Only when `claim_reminder` returns `allowed: true`, DM the owner on Slack with the reminder. Never post to public channels. Never message anyone else.
6. Kind `create_jira`: new external customer thread with no JIRA → short summary + remind to create JIRA.
7. Kind `update_jira`: new reply on a thread that already has JIRA → remind to add a JIRA comment; pass a content fingerprint so a newer reply can re-open the gate.
8. Keep the DM concise. Classification and wording follow the skill.
