#!/usr/bin/env npx -y tsx
import { prompt } from './prompt.ts';

/**
 * Generate animated progress bar with mad-science emojis
 * @param text - Message to meditate on
 * @param model - Ollama model to use (default: qwen2.5:0.5b)
 * @returns 10-line emoji progress animation
 */
export async function generateProgressBar(text: string, model = 'qwen2.5:0.5b'): Promise<string> {
  const promptText = prompt(text);

  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    body: JSON.stringify({
      model,
      prompt: promptText,
      stream: false,
      max_tokens: 100,
      temperature: 0,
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

  const result = await generateProgressBar(inputText);
  console.log(result);
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`;
if (isExecutable) {
  main().catch(console.error);
}
