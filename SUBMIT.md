# Retry the rejected make.fun entry

HTTP 422 at `entry_signature` means make.fun rejected the request before running `main.ts`. The trace does not establish which signature input was wrong. The rejected attempt did not count against the daily limit. Changing the grader output or replaying the rejected request will not fix it.

1. Replace the starter placeholder in `POSTS.json`, if it is still there, with the URLs of your own qualifying X posts. Commit and push the final entry, including any changes from this repair. Prepare the required transcripts from the eligible session that produced the entry.
2. Open the official unpacked kit for `makefun-x-reposts-02` and authenticate as the entrant. Keep your payout wallet keypair file outside the repository and transcripts. Confirm that the kit's submit configuration or documented options select the exact repository URL, final commit SHA, and transcript files you mean to submit.
3. From the unpacked kit root, run:

   ```sh
   node cli/makefun.mjs submit --keypair "/absolute/path/to/wallet.json"
   ```

   Include the kit's documented selection options if its defaults don't select your entry. This invocation adds the wallet to the authenticated account if needed, signs a fresh entry message for the selected inputs, and submits it. The request must arrive within 10 minutes of signing and before `2026-11-28T07:30:00.000Z`. If you change the repository URL, commit, or transcripts, run the command again to sign the new inputs. Do not reuse the rejected signature.

## Run from outside the kit

The included launcher runs the same official command with the unpacked kit as its working directory. From this repository, run:

```sh
node submit.mjs "/absolute/path/to/unpacked-kit" --keypair "/absolute/path/to/wallet.json"
```

Append the official submit options as needed. Use absolute paths for any files referenced in those options so they resolve correctly from the kit directory. The launcher does not select entry files or generate a signature itself.

## If submitting over HTTP directly

Fetch `GET /api/competitions/makefun-x-reposts-02/requirements` and fill every field of `how_to_submit.entry_message_template` using the final request's values. Sign the exact UTF-8 message bytes with Ed25519 using a wallet linked to the authenticated account. Use LF line breaks and no trailing newline. Send the unchanged text as `entry_message` and the raw signature encoded as base58 as `entry_signature`, alongside the exact inputs that were signed. The same signing window and deadline apply.
