import { spawnSync } from 'node:child_process';
import { accessSync, constants, statSync } from 'node:fs';
import { resolve } from 'node:path';

const usage = 'Usage: node submit.mjs --keypair <file> [make.fun submit options]';

function main([option, keypair, ...submitOptions]) {
  if (option === '--help') {
    console.log(usage);
    return 0;
  }
  if (option !== '--keypair' || !keypair || keypair.startsWith('-')) {
    throw new Error(usage);
  }
  if (submitOptions.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
    throw new Error('Specify --keypair exactly once.');
  }

  const cwd = process.cwd();
  const cli = resolve(cwd, 'cli', 'makefun.mjs');
  if (!statSync(cli, { throwIfNoEntry: false })?.isFile()) {
    throw new Error('Run this command from the root of the official unpacked make.fun kit, where cli/makefun.mjs is located.');
  }

  const walletPath = resolve(cwd, keypair);
  if (!statSync(walletPath, { throwIfNoEntry: false })?.isFile()) {
    throw new Error('--keypair must point to a local wallet keypair file.');
  }
  accessSync(walletPath, constants.R_OK);

  // Let the official CLI link the wallet if needed, then sign and send the same submission in one invocation.
  const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', walletPath, ...submitOptions], {
    cwd,
    stdio: 'inherit',
    shell: false,
  });
  if (result.error) throw result.error;
  if (result.signal) throw new Error(`make.fun submit was terminated by ${result.signal}.`);
  return result.status ?? 1;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(`submit: ${error.message}`);
  process.exitCode = 1;
}
