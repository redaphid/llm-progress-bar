#!/usr/bin/env npx -y tsx
import { chromium } from 'playwright';
import * as fs from 'fs/promises';
import * as path from 'path';

const isExecutable = import.meta.url === `file://${process.argv[1]}`;

interface SlackBlock {
  type: string;
  text?: any;
  elements?: any[];
  [key: string]: any;
}

interface SlackMessage {
  blocks: SlackBlock[];
}

function parseInput(input: string): SlackMessage {
  try {
    // Try to parse as JSON first
    const parsed = JSON.parse(input);

    // If it's already a message with blocks, return it
    if (parsed.blocks && Array.isArray(parsed.blocks)) {
      return parsed;
    }

    // If it's just an array of blocks, wrap it
    if (Array.isArray(parsed)) {
      return { blocks: parsed };
    }

    // If it's a single block, wrap it
    if (parsed.type) {
      return { blocks: [parsed] };
    }
  } catch (e) {
    // Not JSON, treat as plain text
  }

  // Default: wrap plain text in a section block
  return {
    blocks: [
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: input,
        },
      },
    ],
  };
}

function renderText(text: any): string {
  if (!text) return '';

  const content = text.text || text;

  if (text.type === 'mrkdwn') {
    return content
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<strong>$1</strong>')
      .replace(/_(.+?)_/g, '<em>$1</em>')
      .replace(/~(.+?)~/g, '<del>$1</del>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  return content.replace(/\n/g, '<br>');
}

function createPreviewHTML(message: SlackMessage): string {
  const blocksHTML = message.blocks
    .map((block) => {
      if (block.type === 'section') {
        const text = block.text ? renderText(block.text) : '';
        const fields = block.fields
          ? `<div class="fields">${block.fields
              .map((f: any) => `<div class="field">${renderText(f)}</div>`)
              .join('')}</div>`
          : '';
        return `<div class="block section">${text}${fields}</div>`;
      } else if (block.type === 'divider') {
        return `<div class="block divider"><hr></div>`;
      } else if (block.type === 'header') {
        return `<div class="block header"><h2>${renderText(block.text)}</h2></div>`;
      } else if (block.type === 'context') {
        const elements = block.elements
          .map((el: any) => {
            if (el.type === 'mrkdwn' || el.type === 'plain_text') {
              return `<span class="context-text">${renderText(el)}</span>`;
            }
            if (el.type === 'image') {
              return `<img src="${el.image_url}" alt="${el.alt_text}" class="context-image">`;
            }
            return '';
          })
          .join(' ');
        return `<div class="block context">${elements}</div>`;
      } else if (block.type === 'actions') {
        const buttons = block.elements
          .map(
            (btn: any) =>
              `<button class="slack-button ${btn.style || ''}">${
                btn.text.text || btn.text
              }</button>`
          )
          .join('');
        return `<div class="block actions">${buttons}</div>`;
      }
      return `<div class="block unknown">${JSON.stringify(block)}</div>`;
    })
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Slack-Lato, Lato, 'Helvetica Neue', Helvetica, Arial, sans-serif;
          margin: 0;
          padding: 20px;
          background: #1a1d21;
        }
        .slack-message-container {
          max-width: 600px;
          background: #1a1d21;
          border-radius: 8px;
          padding: 12px 20px;
          color: #d1d2d3;
        }
        .block {
          margin-bottom: 8px;
        }
        .section {
          font-size: 15px;
          line-height: 1.46668;
          word-wrap: break-word;
        }
        .fields {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 8px;
        }
        .field {
          font-size: 15px;
          line-height: 1.46668;
        }
        .header h2 {
          font-size: 18px;
          font-weight: 900;
          margin: 0;
          line-height: 1.33334;
        }
        .divider hr {
          border: 0;
          border-top: 1px solid #4a4d50;
          margin: 12px 0;
        }
        .context {
          font-size: 12px;
          color: #ababad;
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        .context-image {
          width: 16px;
          height: 16px;
          border-radius: 3px;
        }
        .actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-top: 8px;
        }
        .slack-button {
          padding: 0 12px;
          height: 36px;
          border: 1px solid #4a4d50;
          border-radius: 4px;
          background: transparent;
          color: #d1d2d3;
          cursor: pointer;
          font-size: 15px;
          font-weight: 700;
          transition: all 80ms linear;
        }
        .slack-button:hover {
          background: #4a4d50;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        }
        .slack-button.primary {
          background: #007a5a;
          color: white;
          border-color: #007a5a;
        }
        .slack-button.primary:hover {
          background: #148567;
        }
        .slack-button.danger {
          background: #e01e5a;
          color: white;
          border-color: #e01e5a;
        }
        .slack-button.danger:hover {
          background: #c91d4f;
        }
        code {
          background: #27292d;
          border: 1px solid #4a4d50;
          border-radius: 3px;
          padding: 2px 4px;
          font-size: 12px;
          font-family: Monaco, Menlo, Consolas, 'Courier New', monospace;
        }
        strong {
          font-weight: 700;
        }
        em {
          font-style: italic;
        }
        del {
          text-decoration: line-through;
        }
        .unknown {
          background: #27292d;
          border: 1px solid #4a4d50;
          border-radius: 4px;
          padding: 8px;
          font-size: 12px;
          font-family: monospace;
          color: #ff6b6b;
        }
      </style>
    </head>
    <body>
      <div class="slack-message-container">
        ${blocksHTML}
      </div>
    </body>
    </html>
  `;
}

async function main() {
  const promptName = process.argv[2];
  const input = process.argv[3];

  if (!promptName || !input) {
    console.error('Usage: tsx render/index.ts <prompt-name> "<blocks-json-or-text>"');
    console.error('');
    console.error('Examples:');
    console.error('  tsx render/index.ts test "Hello *world*!"');
    console.error('  tsx render/index.ts test \'{"blocks":[{"type":"section","text":{"type":"mrkdwn","text":"Hello"}}]}\'');
    process.exit(1);
  }

  const message = parseInput(input);

  // Create output path
  const now = new Date();
  const datetime = now.toISOString().replace(/[:.]/g, '-').slice(0, -5);
  const outputDir = path.join(process.cwd(), 'screenshots', promptName);
  const outputPath = path.join(outputDir, `${datetime}.png`);

  await fs.mkdir(outputDir, { recursive: true });

  // Launch browser
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 640, height: 800 },
  });

  try {
    const html = createPreviewHTML(message);
    await page.setContent(html, { waitUntil: 'networkidle' });

    // Take screenshot
    const container = await page.locator('.slack-message-container');
    await container.screenshot({
      path: outputPath,
      type: 'png',
    });

    console.log(`Screenshot saved: ${outputPath}`);
  } finally {
    await browser.close();
  }
}

if (isExecutable) {
  main().catch(console.error);
}
