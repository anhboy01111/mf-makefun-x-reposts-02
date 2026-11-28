# Retry with a fresh entry signature

HTTP 422 at `entry_signature` means make.fun rejected the submission before running `main.ts`. The log does not identify which signing input was wrong. This refusal did not count against the daily entry limit. Changing the grader output does not fix it; the submission step must sign the final payload.

1. Replace the `POSTS.json` placeholder with your own qualifying X post URLs. Commit and push the finished entry, including this repair, and export the required transcripts from the eligible session. Keep the transcript files unchanged while submitting.
2. Authenticate as the entrant in the official unpacked kit for `makefun-x-reposts-02`. Use the kit's documented configuration or submit options to select the exact repository URL, final commit SHA, and transcript files you intend to send. Keep the intended payout wallet's keypair file outside the repository and transcripts. Pass only its file path, never its contents.
3. From this repository, run the signed submit helper with your local paths:

   ```sh
   node scripts/submit.mjs "/absolute/path/to/unpacked-kit" "/absolute/path/to/payout-keypair.json"
   ```

   If your kit requires additional submit options, append them after `--`. They are passed to the official CLI, which runs from the kit directory, so use absolute paths for any transcript file arguments. Alternatively, from inside the configured kit, run `node cli/makefun.mjs submit --keypair "$PAYOUT_KEYPAIR_FILE"` instead, with that variable set to the local file path.

The official CLI links the wallet to the authenticated account if needed, then signs a fresh entry message and sends it with the matching payload. Submit within 10 minutes of signing and before `2026-11-28T07:30:00.000Z`. If a signed input changes or the signature expires, rerun the command with the final inputs rather than replaying the rejected request. Applying this patch alone does not submit an entry.
