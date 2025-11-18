#!/usr/bin/env npx -y tsx
import { prompt } from "./prompt.js"

/**
 * Generate animated progress bar with mad-science emojis
 * @param text - Message to meditate on
 * @param model - Ollama model to use (default: llama3.2:1b)
 * @param length - Length of progress bar in emojis (default: 40)
 * @returns Single line emoji progress bar
 */
export async function generateProgressBar(text: string, model = "llama3.2:1b", length = 40): Promise<string> {
  const promptText = prompt(text, length)

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    body: JSON.stringify({
      model,
      prompt: promptText,
      stream: false,
      options: {
        temperature: 0.1,
        num_predict: length,
      },
    }),
  })

  const data = await response.json() as { response: string }
  return data.response
}

async function main() {
  const inputText = process.argv[2]

  if (!inputText) {
    console.error('Usage: tsx index.ts "<text to transform>"')
    process.exit(1)
  }

  const result = await generateProgressBar(inputText)
  console.log(result)
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`
if (isExecutable) {
  main().catch(console.error)
}
