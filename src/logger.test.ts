import { expect, test } from 'bun:test';
import { resolveLogDestination } from './logger';

test('logger sends stdio transport logs to stderr', () => {
  expect(resolveLogDestination({ MCP_TRANSPORT: 'stdio' })).toBe(2);
});

test('logger keeps non-stdio transport logs on stdout', () => {
  expect(resolveLogDestination({ MCP_TRANSPORT: 'http' })).toBe(1);
  expect(resolveLogDestination({})).toBe(1);
});
