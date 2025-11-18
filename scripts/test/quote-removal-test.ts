#!/usr/bin/env npx tsx

/**
 * Test that quotes are properly removed from LLM responses
 */

import { generateProgressBar } from '../../src/progress-bar/index.js';

// Mock the fetch to simulate LLM response with quotes
const originalFetch = global.fetch;

async function testQuoteRemoval() {
  global.fetch = async (url: string | URL | Request, options?: RequestInit) => {
    return {
      json: async () => ({
        response: '🔮🪄⚗️⚗️💧"brewing magic"🌪️⚡🔥💥🧪✨'
      })
    } as Response;
  };

  const result = await generateProgressBar('Test with quotes', 'llama3.2:1b', 20);

  console.log('Original response (simulated): 🔮🪄⚗️⚗️💧"brewing magic"🌪️⚡🔥💥🧪✨');
  console.log('Result after processing:', result);
  console.log();

  if (result.includes('"') || result.includes('"') || result.includes('"')) {
    console.log('❌ FAIL: Quotes were not removed!');
    process.exit(1);
  } else {
    console.log('✅ PASS: Quotes were successfully removed!');
  }

  global.fetch = originalFetch;
}

testQuoteRemoval().catch(console.error);
