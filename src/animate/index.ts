#!/usr/bin/env npx -y tsx
import { prompt } from './prompt.js';

/**
 * Generate animated theatrical Slack markdown from plain text
 * @param text - Input text to transform
 * @param model - Ollama model to use (default: granite4:micro-h)
 * @returns Transformed Slack markdown
 */
export async function animate(text: string, model = 'granite4:micro-h'): Promise<string> {
  const promptText = prompt(text);

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model,
      prompt: promptText,
      stream: false,
    }),
  });

  const data = await response.json();
  return data.response;
}

async function main() {
  const inputText = process.argv[2];

  if (!inputText) {
    console.error('Usage: tsx index.ts "<text to transform>"');
    process.exit(1);
  }

  const result = await animate(inputText);
  console.log(result);
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`;
if (isExecutable) {
  main().catch(console.error);
}
