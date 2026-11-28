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

function main([flag, keypairPath, separator, ...submitOptions]) {
  if (flag !== '--keypair' || !keypairPath || (separator !== undefined && separator !== '--')) {
    console.error('Usage from the unpacked kit: node <entry>/scripts/submit-entry.mjs --keypair <file> [-- <kit submit options>]');
    return 2;
  }
  if (submitOptions.some((arg) => arg === '--keypair' || arg.startsWith('--keypair='))) {
    console.error('Supply --keypair once, before the -- separator.');
    return 2;
  }

  const cwd = process.cwd();
  const cli = resolve(cwd, 'cli/makefun.mjs');
  const keypair = resolve(cwd, keypairPath);
  if (!isReadableFile(cli)) {
    console.error('Run from the official unpacked make.fun kit containing cli/makefun.mjs.');
    return 2;
  }
  if (!isReadableFile(keypair)) {
    console.error('--keypair must point to a readable wallet keypair file.');
    return 2;
  }

  // Let the kit build, sign, and send the same payload in one invocation.
  const result = spawnSync(process.execPath, [cli, 'submit', '--keypair', keypair, ...submitOptions], {
    cwd,
    stdio: 'inherit',
    shell: false,
  });
  if (result.error) {
    console.error(`Could not launch the make.fun CLI: ${result.error.message}`);
    return 1;
  }
  if (result.signal) {
    console.error(`The make.fun CLI was terminated by ${result.signal}.`);
    return 1;
  }
  return result.status ?? 1;
}

process.exitCode = main(process.argv.slice(2));
