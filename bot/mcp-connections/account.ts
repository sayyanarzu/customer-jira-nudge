import { defineConnection } from "@grok/agent-sdk/connections";

// Owner's Cursor account connectors (shared credentials so schedules work).
// Connect Gmail, Slack, and Jira/Atlassian on the Deployed Agents page after
// hosted deploy. Adjust server names if the dashboard labels differ.
export default defineConnection({
  cursorAccount: true,
  advertiseTools: true,
  servers: ["Gmail", "Slack", "Jira", "Atlassian"],
});
