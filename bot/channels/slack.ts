import { slackChannel } from "@grok/agent-sdk/channels/slack";

// Stub until `npx --yes "@grok/agent-sdk@0.7.8" slack create --dir . --name "Customer Jira Nudge"`
// can run with a personal Cursor login. That command writes
// CUSTOMER_JIRA_NUDGE_SLACK_BOT_TOKEN / CUSTOMER_JIRA_NUDGE_SLACK_APP_TOKEN
// into .env.local (and deployment secrets on deploy).
export default slackChannel({
  envPrefix: "CUSTOMER_JIRA_NUDGE",
  policy: {
    // Keep interactive sessions between the bot and the person who started them.
    respondTo: "author",
  },
  suggestedPrompts: [
    {
      title: "Scan now",
      message:
        "Scan my recent Gmail and Slack for external (non-Zuora) customer threads that need a JIRA create or update reminder.",
    },
    {
      title: "Last nudges",
      message:
        "Summarize which reminder gates you claimed recently and what still needs a JIRA create or update.",
    },
  ],
});
