import { describe, it, expect } from "vitest"
import { generateProgressBar } from "./index.js"

describe("Igor's Progress Bar Generator", () => {
  it("should generate a coherent emoji story with quoted narration", async () => {
    const result = await generateProgressBar("Deploy to production", "gemma2:2b", 40)

    const conversation = {
      messages: [
        {
          role: "system",
          content:
            "You are evaluating whether an AI-generated emoji progress bar makes sense. It should tell a coherent story from start to completion with emojis and brief quoted text.",
        },
        {
          role: "user",
          content: `The prompt was: "Deploy to production". Evaluate this generated progress bar:\n\n${result}`,
        },
        {
          role: "assistant",
          content:
            "I will check if this tells a coherent progression story with emojis and quoted snippets.",
        },
      ],
    }

    await expect(conversation).toMakeSense({
      model: "gemma2:2b",
      temperature: 0.3,
    })
  }, 60000) // 60 second timeout for LLM generation

  it("should create sensible progress for brewing a potion", async () => {
    const result = await generateProgressBar("Brewing a magical potion", "gemma2:2b", 30)

    const conversation = {
      messages: [
        {
          role: "system",
          content:
            "Evaluate if this emoji progress bar tells a logical story with emojis and quoted narration for brewing a magical potion.",
        },
        {
          role: "user",
          content: `Task: "Brewing a magical potion"\nGenerated: ${result}`,
        },
      ],
    }

    await expect(conversation).toMakeSense({
      model: "gemma2:2b",
      temperature: 0.3,
    })
  }, 60000)
})
