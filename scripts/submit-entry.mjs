import { accessSync, constants, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const usage = 'Usage: node scripts/submit-entry.mjs <unpacked-kit-dir> <wallet-keypair-file> [-- <kit submit options>...]';

function isReadableFile(path) {
  try {
    if (!statSync(path).isFile()) return false;
    accessSync(path, constants.R_OK);
    return true;
  } catch {
    return false;
  }
}

function main(argv) {
  const [kitArg, keypairArg, separator, ...submitOptions] = argv;
  if (argv.length === 1 && kitArg === '--help') {
    console.log(usage);
    return 0;
  }
  if (!kitArg || !keypairArg || (argv.length > 2 && separator !== '--')) {
    console.error(usage);
    return 2;
  }
  if (submitOptions.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
    console.error('Specify the payout keypair file only once, as the second argument.');
    return 2;
  }

  // Resolve paths before running the child from the kit directory.
  const kitDir = resolve(kitArg);
  const cli = resolve(kitDir, 'cli', 'makefun.mjs');
  const keypair = resolve(keypairArg);
  if (!isReadableFile(cli)) {
    console.error('Cannot read cli/makefun.mjs. Point the first argument at the official unpacked kit.');
    return 2;
  }
  if (!isReadableFile(keypair)) {
    console.error('The second argument must point to a readable wallet keypair file.');
    return 2;
  }

  // Let the kit sign and send the same payload in one invocation.
  const { status, signal, error } = spawnSync(
    process.execPath,
    [cli, 'submit', '--keypair', keypair, ...submitOptions],
    { cwd: kitDir, stdio: 'inherit', shell: false },
  );
  if (error) {
    console.error(`Could not start the make.fun CLI: ${error.code ?? 'unknown error'}.`);
    return 1;
  }
  if (signal) {
    console.error(`The make.fun CLI was interrupted by ${signal}. Check the entry status before retrying.`);
    return 1;
  }
  return status ?? 1;
}

process.exitCode = main(process.argv.slice(2));
