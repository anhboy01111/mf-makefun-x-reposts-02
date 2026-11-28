import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';

const usage = 'Usage: node submit.mjs <unpacked-kit-dir> --keypair <file> [official submit options]';

function fail(message, code = 1) {
  console.error(message);
  process.exit(code);
}

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

const args = process.argv.slice(2);
if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
  console.log(usage);
  process.exit(0);
}

const [kitArg, keypairFlag, keypairArg, ...options] = args;
if (!kitArg || keypairFlag !== '--keypair' || !keypairArg) fail(usage, 2);
if (options.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
  fail('Supply --keypair only once, immediately after the kit directory.', 2);
}

const kitDir = resolve(kitArg);
const cli = resolve(kitDir, 'cli', 'makefun.mjs');
// Resolve the keypair relative to the caller before changing the child's cwd.
const keypair = resolve(keypairArg);
if (!isFile(cli)) fail(`Official CLI not found or inaccessible at ${cli}. Use the official unpacked kit.`, 2);
if (!isFile(keypair)) fail('The --keypair path must point to an accessible keypair file.', 2);

const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', keypair, ...options], {
  cwd: kitDir,
  stdio: 'inherit',
  shell: false,
});
if (result.error) fail(`Could not launch the official CLI: ${result.error.message}`);
if (result.signal) fail(`The official CLI was terminated by ${result.signal}.`);
process.exitCode = result.status ?? 1;
