# Neural Carousel 🎪

A vibrant testing ground for Ollama prompts with Slack Block rendering capabilities.

## Structure

```
src/
├── animate/          # Transform text into theatrical Slack markdown
├── personality-brief/# Lightweight Henchman personality
├── personality/      # Full Henchman system prompt
├── system/          # Comprehensive system prompt with context
└── render/          # Slack Block Kit renderer
```

## Prompt Testing

Each prompt folder contains:
- `prompt.ts` - Function that generates the prompt
- `index.ts` - Executable that calls Ollama

### Usage

```bash
# Animate text
npx tsx src/animate/index.ts "Your text here"

# Test personalities
npx tsx src/personality-brief/index.ts
npx tsx src/personality/index.ts

# System prompt with context
npx tsx src/system/index.ts "<botId>" "<userId>" "<channel>"
```

## Slack Block Rendering

The `render` script takes Slack blocks (JSON or plain text) and generates PNG screenshots.

### Usage

```bash
# Plain text (auto-wrapped in section block)
npx tsx src/render/index.ts <prompt-name> "Hello *world*!"

# Slack blocks array
npx tsx src/render/index.ts <prompt-name> '[{"type":"section","text":{"type":"mrkdwn","text":"Hello"}}]'

# Full message object
npx tsx src/render/index.ts <prompt-name> '{"blocks":[...]}'
```

### Examples

```bash
# Simple text with markdown
npx tsx src/render/index.ts test "Hello *bold* _italic_ ~strike~ and \`code\`"

# Complex Slack blocks
npx tsx src/render/index.ts demo '{
  "blocks": [
    {
      "type": "header",
      "text": {"type": "plain_text", "text": "✨ Header"}
    },
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "Section with *formatting*"}
    },
    {
      "type": "divider"
    },
    {
      "type": "actions",
      "elements": [
        {
          "type": "button",
          "text": {"type": "plain_text", "text": "Primary"},
          "style": "primary",
          "action_id": "btn1"
        }
      ]
    }
  ]
}'
```

### Output

Screenshots are saved to: `screenshots/<prompt-name>/<datetime>.png`

## Configuration

- **Model**: `granite4:micro-h` (via Ollama)
- **Package Manager**: pnpm 10.x
- **TypeScript**: ES2022 modules

## Development

```bash
# Install dependencies
pnpm install

# Install Playwright browsers (for rendering)
npx playwright install chromium
```
