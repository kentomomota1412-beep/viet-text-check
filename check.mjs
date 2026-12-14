#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const messages = new Map([
  ['\u200b', 'ZERO_WIDTH_SPACE'],
  ['\ufeff', 'INTERIOR_BOM'],
  ['\ufffd', 'REPLACEMENT_CHARACTER'],
  ['\u00ad', 'SOFT_HYPHEN'],
  ['\u0000', 'NUL']
]);

export function inspect(bytes) {
  let text;
  try {
    // Drop one optional leading UTF-8 signature. Report any remaining BOM.
    text = new TextDecoder('utf-8', {fatal:true}).decode(bytes);
  } catch {
    return [{code:'INVALID_UTF8'}];
  }
  const findings = [];
  const lines = text.split(/\r\n|[\r\n]/u);
  lines.forEach((line, index) => {
    const normalized = line.normalize('NFC');
    // Report one location per non-NFC line, counting Unicode code points.
    if (line !== normalized) {
      const target = normalized[Symbol.iterator]();
      let column = 1;
      for (const char of line) {
        if (char !== target.next().value) break;
        column++;
      }
      findings.push({line:index + 1, column, code:'NON_NFC'});
    }
    let column = 1;
    for (const char of line) {
      if (messages.has(char)) {
        findings.push({line:index + 1, column, code:messages.get(char)});
      }
      column++;
    }
  });
  return findings;
}

export function run(args) {
  const files = [];
  let json = false, literal = false;
  const usage = 'Usage: node check.mjs [--json] [--] FILE...';
  for (const arg of args) {
    if (!literal && arg === '--') literal = true;
    else if (!literal && arg === '--json') json = true;
    else if (!literal && arg === '--help') {
      console.log(usage);
      return 0;
    } else if (!literal && arg.startsWith('-')) {
      console.error(usage);
      return 2;
    } else files.push(arg);
  }
  if (!files.length) {
    console.error(usage);
    return 2;
  }
  const results = [];
  let exit = 0;
  for (const file of files) {
    let findings;
    try {
      findings = inspect(readFileSync(file));
      if (findings.length) exit = Math.max(exit, 1);
    } catch (error) {
      findings = [{code:'READ_ERROR', reason:error.code || 'UNKNOWN'}];
      exit = 2;
    }
    results.push({file, findings});
    if (!json) {
      const path = JSON.stringify(file);
      if (!findings.length) console.log(path + ' OK');
      for (const item of findings) {
        const at = item.line ? ':' + item.line + ':' + item.column : '';
        console.log(path + at + ' ' + item.code + (item.reason ? ' ' + item.reason : ''));
      }
    }
  }
  if (json) console.log(JSON.stringify(results, null, 2));
  return exit;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = run(process.argv.slice(2));
}
