import { spawnSync } from 'node:child_process';
import { accessSync, constants, statSync } from 'node:fs';
import { resolve } from 'node:path';

function isReadableFile(path) {
  try {
    if (!statSync(path).isFile()) return false;
    accessSync(path, constants.R_OK);
    return true;
  } catch {
    return false;
  }
}

function main() {
  const [kitArg, keypairArg, ...submitArgs] = process.argv.slice(2);
  if (!kitArg || !keypairArg || submitArgs.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
    console.error('Usage: node scripts/submit-signed.mjs <unpacked-kit-directory> <payout-keypair-file> [kit submit options]');
    return 2;
  }

  const kitDir = resolve(kitArg);
  // Resolve the keypair from the caller's directory before changing the CLI's working directory.
  const keypair = resolve(keypairArg);
  if (!isReadableFile(resolve(kitDir, 'cli', 'makefun.mjs'))) {
    console.error('Expected cli/makefun.mjs in the official unpacked make.fun kit.');
    return 2;
  }
  if (!isReadableFile(keypair)) {
    console.error('Expected a readable payout keypair file.');
    return 2;
  }

  // The kit builds and signs the entry message for the exact payload it submits.
  const result = spawnSync(process.execPath, ['cli/makefun.mjs', 'submit', '--keypair', keypair, ...submitArgs], {
    cwd: kitDir,
    stdio: 'inherit',
    shell: false,
  });
  if (result.error) {
    console.error('Could not launch the official make.fun kit CLI.');
    return 1;
  }
  if (result.signal) {
    console.error(`make.fun submit was interrupted by ${result.signal}.`);
    return 1;
  }
  return result.status ?? 1;
}

process.exitCode = main();
