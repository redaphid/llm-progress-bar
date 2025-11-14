#!/usr/bin/env npx -y tsx
import { prompt } from './prompt.ts';

const isExecutable = import.meta.url === `file://${process.argv[1]}`;

async function main() {
  const promptText = prompt();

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
