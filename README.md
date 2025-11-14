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
- `index.ts` - Executable CLI + exportable function

### CLI Usage

```bash
# Animate text
npx tsx src/animate/index.ts "Your text here"

# Test personalities
npx tsx src/personality-brief/index.ts
npx tsx src/personality/index.ts

# System prompt with context
npx tsx src/system/index.ts "<botId>" "<userId>" "<channel>"
```

### Programmatic Usage

```typescript
import { animate } from './src/animate/index.ts';
import { generateSystemPrompt } from './src/system/index.ts';
import { generateFullPersonality } from './src/personality/index.ts';

// Generate animated text
const result = await animate("Deploy successful!", "granite4:micro-h");

// Generate system prompt with context
const sysPrompt = await generateSystemPrompt({
  botUserId: "U123",
  user: "U456",
  channel: "#general"
});
```

## Slack Block Rendering

The `render` script takes Slack blocks (JSON or plain text) and generates PNG screenshots using the **slack-blocks-to-jsx** library for authentic Slack rendering.

### Features

- ✅ **Real Slack styling** via slack-blocks-to-jsx React components
- ✅ **Supports all major block types**: header, section, divider, context, actions
- ✅ **Full markdown support**: bold, italic, strikethrough, code, lists
- ✅ **Proper button styling**: primary (green), danger (red)
- ✅ **Auto-parses input**: JSON blocks or plain text

### CLI Usage

```bash
# To file with timestamp
npx tsx src/render/index.ts <prompt-name> "Hello *world*!"
npx tsx src/render/index.ts <prompt-name> '[{"type":"section","text":{"type":"mrkdwn","text":"Hello"}}]'

# To stdout (for piping)
npx tsx src/render/cli.ts "Hello *world*!" > output.png
npx tsx src/render/cli.ts "$(cat blocks.json)" > output.png
```

### Programmatic Usage

```typescript
import { renderSlackBlocks } from './src/render/index.ts';

// Render to buffer
const buffer = await renderSlackBlocks("Hello *world*!");
const buffer2 = await renderSlackBlocks({ blocks: [...] });

// Render to file
await renderSlackBlocks("Hello *world*!", { outputPath: './output.png' });
```

### Examples

```bash
# Simple text with markdown
npx tsx src/render/index.ts test "Hello *bold* _italic_ and \`code\`"

# Complex Slack blocks from file
cat > blocks.json << 'EOF'
{
  "blocks": [
    {
      "type": "header",
      "text": {"type": "plain_text", "text": "✨ Deployment Complete"}
    },
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "_cackles with glee_ Success!\n\n*Results:*\n• All systems operational\n• Time: 2.3 seconds"
      }
    },
    {
      "type": "divider"
    },
    {
      "type": "actions",
      "elements": [
        {
          "type": "button",
          "text": {"type": "plain_text", "text": "View Logs"},
          "style": "primary",
          "action_id": "logs"
        },
        {
          "type": "button",
          "text": {"type": "plain_text", "text": "Rollback"},
          "style": "danger",
          "action_id": "rollback"
        }
      ]
    }
  ]
}
EOF

npx tsx src/render/index.ts showcase "$(cat blocks.json)"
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
