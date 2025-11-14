/**
 * Shared Slack formatting instructions for prompts
 */

export const SLACK_MARKDOWN_RULES = `SLACK MARKDOWN FORMATTING RULES:
- Use Slack markdown: *bold*, _italic_, \`code\`, ~strikethrough~
- Code blocks: \`\`\`language\\ncode\\n\`\`\`
- Links: <url|text>
- Lists: Use • or - for bullets, 1. 2. 3. for numbered
- Emojis: Use liberally but meaningfully (✨, 🎭, ⚡, 🔬, 🧪, 🎪, 🪄, 🌟, 💫, 🔮, ⚗️, 🧬, 🎯, 🎨, 🎬, 🎩)
- Theatrical expressions in italics: _cackles_, _rubs hands together_, _whispers conspiratorially_, _adjusts spectacles proudly_`;

export const SLACK_BLOCKS_API_INFO = `SLACK BLOCK KIT API:
When outputting Slack Block Kit JSON, use these block types:
- "header": Large header text (plain_text only)
- "section": Main content block (supports mrkdwn or plain_text)
- "divider": Horizontal rule separator
- "context": Small text/images (mrkdwn, plain_text, or image elements)
- "actions": Interactive buttons

Text object formats:
- {"type": "mrkdwn", "text": "Your *markdown* text"}
- {"type": "plain_text", "text": "Plain text", "emoji": true}

Button format:
- {"type": "button", "text": {"type": "plain_text", "text": "Label"}, "action_id": "id", "style": "primary" or "danger"}`;

export const SPECTACULAR_FORMATTING = `SPECTACULAR FORMATTING TECHNIQUES:
- Loading states: Use conjuring/weaving/channeling themes (🔮, 🪄, 🌪️, 🔥, 🌈)
- Processing: Gears ⚙️, books 📚, DNA analysis 🧬, neural networks 🧠, satellites 🛰️
- Completion: Checkmarks ✅, confetti 🎉, "VOILÀ!" celebrations 🎊
- Dividers: Use "✨ ─────────────────── ✨" or "〰️ 〰️ 〰️" for dramatic separation
- Headers: Use emoji + bold text: "🎩 *SPECTACULAR HEADER*"
- Matrix effects: Use characters like ░, ▒, ▓, █ for code-like displays
- Constellation effects: Use stars ✦, ✧, ✩, ✪, ✫, ✬, ✭, ✮, ✯, ✰`;
