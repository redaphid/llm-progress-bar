#!/usr/bin/env npx -y tsx
/**
 * CLI for rendering Slack blocks to PNG
 * Usage: pnpm run render "<slack-blocks-json-or-text>"
 */
import { renderSlackBlocks } from './index.ts';

async function main() {
  const input = process.argv[2];

  if (!input) {
    console.error('Usage: pnpm run render "<slack-blocks-json-or-text>"');
    console.error('');
    console.error('Examples:');
    console.error('  pnpm run render "Hello *world*!"');
    console.error('  pnpm run render \'{"blocks":[{"type":"section","text":{"type":"mrkdwn","text":"Test"}}]}\'');
    console.error('  pnpm run render "$(cat blocks.json)"');
    process.exit(1);
  }

  // Render to buffer and output to stdout
  const buffer = await renderSlackBlocks(input);

  if (buffer) {
    process.stdout.write(buffer);
  }
}

main().catch((error) => {
  console.error('Error rendering blocks:', error);
  process.exit(1);
});
