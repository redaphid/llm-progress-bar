#!/usr/bin/env npx -y tsx
import { chromium } from 'playwright';
import * as fs from 'fs/promises';
import * as path from 'path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { Message } from 'slack-blocks-to-jsx';

interface SlackBlock {
  type: string;
  text?: any;
  elements?: any[];
  [key: string]: any;
}

interface SlackMessage {
  blocks: SlackBlock[];
}

export interface RenderOptions {
  /** Output path for screenshot. If not provided, returns buffer */
  outputPath?: string;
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

async function createPreviewHTML(message: SlackMessage): Promise<string> {
  // Read the CSS from slack-blocks-to-jsx
  const cssPath = path.join(
    process.cwd(),
    'node_modules',
    'slack-blocks-to-jsx',
    'dist',
    'style.css'
  );
  const slackCSS = await fs.readFile(cssPath, 'utf-8');

  // Render the Message component to HTML string (without logo to avoid empty src warning)
  const messageHTML = renderToString(
    React.createElement(Message, {
      blocks: message.blocks,
      name: 'Bot',
      logo: 'https://via.placeholder.com/40/1a1d21/fff?text=B',
      time: new Date(),
    })
  );

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        ${slackCSS}
        body {
          margin: 0;
          padding: 20px;
          background: #f8f8f8;
        }
      </style>
    </head>
    <body>
      ${messageHTML}
    </body>
    </html>
  `;
}

/**
 * Render Slack blocks to PNG screenshot
 * @param input - Slack blocks (object/array/string) or plain text
 * @param options - Render options including optional output path
 * @returns Buffer if no outputPath, otherwise void
 */
export async function renderSlackBlocks(
  input: any,
  options: RenderOptions = {}
): Promise<Buffer | void> {
  const message = typeof input === 'string' ? parseInput(input) : parseInput(JSON.stringify(input));

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    const html = await createPreviewHTML(message);
    await page.setContent(html, { waitUntil: 'networkidle' });

    // Wait a moment for fonts/styling to load
    await page.waitForTimeout(1000);

    // Take screenshot of the message component
    const messageElement = await page.locator('.sbk-message').first();

    let screenshot: Buffer;
    if ((await messageElement.count()) === 0) {
      // Fallback to body if message element not found
      screenshot = await page.screenshot({ type: 'png' });
    } else {
      screenshot = await messageElement.screenshot({ type: 'png' });
    }

    if (options.outputPath) {
      const outputDir = path.dirname(options.outputPath);
      await fs.mkdir(outputDir, { recursive: true });
      await fs.writeFile(options.outputPath, screenshot);
      return;
    }

    return screenshot;
  } finally {
    await browser.close();
  }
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

  // Create output path
  const now = new Date();
  const datetime = now.toISOString().replace(/[:.]/g, '-').slice(0, -5);
  const outputDir = path.join(process.cwd(), 'screenshots', promptName);
  const outputPath = path.join(outputDir, `${datetime}.png`);

  await renderSlackBlocks(input, { outputPath });
  console.log(`Screenshot saved: ${outputPath}`);
}

const isExecutable = import.meta.url === `file://${process.argv[1]}`;
if (isExecutable) {
  main().catch(console.error);
}
