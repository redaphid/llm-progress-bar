#!/usr/bin/env npx -y tsx
import { prompt } from './prompt.js';

/**
 * Generate brief Henchman personality guidance
 * @param model - Ollama model to use (default: granite4:micro-h)
 * @returns Personality guidance text
 */
export async function generateBriefPersonality(model = 'granite4:micro-h'): Promise<string> {
  const promptText = prompt();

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
  const result = await generateBriefPersonality();
  console.log(result);
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`;
if (isExecutable) {
  main().catch(console.error);
}
