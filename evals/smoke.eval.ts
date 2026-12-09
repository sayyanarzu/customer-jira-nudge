import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description:
    "claim_reminder gates a create_jira nudge for a new customer thread.",
  async test(t) {
    await t.send(
      [
        "A new external customer email thread needs a JIRA create reminder.",
        'Call claim_reminder with threadKey "gmail:smoke-thread-1",',
        'kind "create_jira", and source "gmail".',
        "Do not call get_reminder_state. Do not send Slack messages.",
      ].join(" "),
    );
    t.succeeded();
    t.calledTool("claim_reminder", {
      input: {
        threadKey: "gmail:smoke-thread-1",
        kind: "create_jira",
      },
    });
    t.notCalledTool("get_reminder_state");
  },
});
