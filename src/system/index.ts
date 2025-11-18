#!/usr/bin/env npx -y tsx
import { prompt, type SystemPromptParams } from './prompt.js';

/**
 * Generate comprehensive system prompt with context
 * @param params - Context parameters (botUserId, user, channel, threadTs)
 * @param model - Ollama model to use (default: granite4:micro-h)
 * @returns System prompt with context
 */
export async function generateSystemPrompt(
  params?: SystemPromptParams,
  model = 'granite4:micro-h'
): Promise<string> {
  const promptText = prompt(params);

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
  // Optional: parse command line args for context
  // Usage: tsx index.ts "<botUserId>" "<userId>" "<channel>" "[threadTs]"
  const botUserId = process.argv[2] || 'U1234567890';
  const userId = process.argv[3] || 'U0987654321';
  const channel = process.argv[4] || '#general';
  const threadTs = process.argv[5];

  const result = await generateSystemPrompt({
    botUserId,
    user: userId,
    channel,
    threadTs,
  });
  console.log(result);
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`;
if (isExecutable) {
  main().catch(console.error);
}
