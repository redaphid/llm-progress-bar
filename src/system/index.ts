#!/usr/bin/env npx -y tsx
import { prompt } from './prompt.ts';

const isExecutable = import.meta.url === `file://${process.argv[1]}`;

async function main() {
  // Optional: parse command line args for context
  // Usage: tsx index.ts "<botUserId>" "<userId>" "<channel>" "[threadTs]"
  const botUserId = process.argv[2] || 'U1234567890';
  const userId = process.argv[3] || 'U0987654321';
  const channel = process.argv[4] || '#general';
  const threadTs = process.argv[5];

  const promptText = prompt({
    botUserId,
    user: userId,
    channel,
    threadTs,
  });

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model: 'granite4:micro-h',
      prompt: promptText,
      stream: false,
    }),
  });

  const data = await response.json();
  console.log(data.response);
}

if (isExecutable) {
  main().catch(console.error);
}
