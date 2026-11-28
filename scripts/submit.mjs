import { spawnSync } from 'node:child_process';
import { statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const usage = 'Usage: node scripts/submit.mjs <unpacked-kit-dir> <payout-keypair-file> [-- <official submit options>...]';

function main(args) {
  if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
    console.log(usage);
    return 0;
  }

  const [kitArg, keypairArg, ...tail] = args;
  if (!kitArg || !keypairArg || (tail.length > 0 && tail[0] !== '--')) {
    console.error(usage);
    return 2;
  }

  const submitArgs = tail.slice(1);
  if (submitArgs.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
    throw new Error('Pass the payout keypair file only as the second argument.');
  }

  const kitDir = resolve(kitArg);
  const cli = join(kitDir, 'cli', 'makefun.mjs');
  const keypair = resolve(keypairArg);
  if (!statSync(cli, { throwIfNoEntry: false })?.isFile()) {
    throw new Error('The unpacked kit directory must contain cli/makefun.mjs.');
  }
  if (!statSync(keypair, { throwIfNoEntry: false })?.isFile()) {
    throw new Error('The payout keypair must be an existing local file.');
  }

  // Let the official CLI link the wallet if needed, then sign and submit the same payload.
  const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', keypair, ...submitArgs], {
    cwd: kitDir,
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status === null) {
    throw new Error(`The make.fun CLI did not exit normally${result.signal ? ` (${result.signal})` : ''}.`);
  }
  return result.status;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(`submit: ${error.message}`);
  process.exitCode = 1;
}
