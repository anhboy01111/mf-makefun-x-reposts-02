# Retry with a fresh entry signature

HTTP 422 at `entry_signature` is an intake rejection, before `main.ts` runs. The log does not identify which signing input was wrong. This attempt did not count against the daily entry limit. Replace the failing submission command with the wallet-signed command below; changing grader output or replaying the rejected request will not fix it.

1. Replace the `POSTS.json` placeholder with the URLs of your own qualifying X posts. Commit and push the finished entry, then export the required transcripts from the eligible session. Keep the commit and transcript files unchanged through submission.
2. Authenticate as the entrant in the official unpacked kit for `makefun-x-reposts-02`. Use the kit's documented configuration or submit options to select the exact repository URL, final commit SHA, and transcript files. Keep the intended payout wallet's keypair file outside the repository and transcripts. Supply only its path, never its contents.
3. From the entry repository, run `node scripts/submit-entry.mjs /path/to/unpacked-kit /secure/path/wallet-keypair.json`. Use `.` as the first argument if the current directory is the unpacked kit. If your kit needs documented submit options, append `--` followed by those options. Relative paths in forwarded options are interpreted from the kit directory, so use absolute paths for transcript files.

The wrapper runs `node cli/makefun.mjs submit --keypair <file>` from inside the kit. The kit links the signing wallet to the authenticated account if needed, generates a fresh `entry_message` and `entry_signature` for the exact payload, and submits them together. Do not supply or reuse a manually prepared signature.

The request must reach make.fun within 10 minutes of signing and before `2026-11-28T07:30:00.000Z`. Confirm the CLI reports acceptance. If a confirmed refusal requires another attempt, correct the reported issue and rerun the command to sign again. If the request was interrupted and the outcome is unknown, check the entry status before retrying.
