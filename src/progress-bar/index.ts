#!/usr/bin/env npx -y tsx
import { prompt } from "./prompt.ts"

const isExecutable = import.meta.url === `file://${process.argv[1]}`

async function main() {
  const inputText = process.argv[2]

  if (!inputText) {
    console.error('Usage: tsx index.ts "<text to transform>"')
    process.exit(1)
  }

  const promptText = prompt(inputText)

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    body: JSON.stringify({
      model: "qwen2.5:0.5b",
      prompt: promptText,
      stream: false,
      max_tokens: 10,
      temperature: 0,
    }),
  })

  const data = await response.json()
  console.log(data.response)
}

if (isExecutable) {
  main().catch(console.error)
}
