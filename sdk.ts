import { query } from "@anthropic-ai/claude-agent-sdk";

const prompt = "list the files in the current directory and their sizes";

for await (const message of query({
  prompt,
  // options: { allowedTools: ["Read", "Glob"] },
})) {
  console.log(JSON.stringify(message, null, 2));
}
