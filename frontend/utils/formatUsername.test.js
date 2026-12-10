// Simple test runner for formatUsername utilities
const { formatUsername, cleanUsername } = require('./formatUsername.js');

let passed = 0;
let failed = 0;

function test(description, fn) {
  try {
    fn();
    console.log(`✓ ${description}`);
    passed++;
  } catch (error) {
    console.log(`✗ ${description}`);
    console.log(`  ${error.message}`);
    failed++;
  }
}

function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`Expected "${expected}" but got "${actual}"`);
      }
    }
  };
}

console.log('\n=== Testing formatUsername ===\n');

test('adds @ symbol to username without it', () => {
  expect(formatUsername('john')).toBe('@john');
});

test('keeps @ symbol if already present', () => {
  expect(formatUsername('@john')).toBe('@john');
});

test('trims whitespace', () => {
  expect(formatUsername('  john  ')).toBe('@john');
});

test('handles empty string', () => {
  expect(formatUsername('')).toBe('');
});

test('handles null or undefined', () => {
  expect(formatUsername(null)).toBe('');
  expect(formatUsername(undefined)).toBe('');
});

test('handles non-string input', () => {
  expect(formatUsername(123)).toBe('');
});

console.log('\n=== Testing cleanUsername ===\n');

test('removes @ symbol from username', () => {
  expect(cleanUsername('@john')).toBe('john');
});

test('keeps username without @ symbol unchanged', () => {
  expect(cleanUsername('john')).toBe('john');
});

test('trims whitespace', () => {
  expect(cleanUsername('  @john  ')).toBe('john');
});

test('handles empty string', () => {
  expect(cleanUsername('')).toBe('');
});

test('handles null or undefined', () => {
  expect(cleanUsername(null)).toBe('');
  expect(cleanUsername(undefined)).toBe('');
});

test('handles non-string input', () => {
  expect(cleanUsername(123)).toBe('');
});

console.log(`\n=== Test Results ===`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);
console.log(`Total: ${passed + failed}\n`);

if (failed > 0) {
  process.exit(1);
}
