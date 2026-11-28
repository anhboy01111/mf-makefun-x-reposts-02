# Retry with a fresh wallet signature

HTTP 422 at `entry_signature` means make.fun rejected the request before running `main.ts`. The log does not identify the exact signing mismatch, and this refusal did not use a daily entry slot. Replace the failed submission step with a fresh signed submit; do not replay the rejected request or change the grader program to address this error.

1. Replace the placeholder in `POSTS.json` with your real qualifying X post URLs. Use one public X account and up to 15 posts, each quoting or directly replying to a different eligible make.fun post. Commit and push the finished entry. Export the required transcripts from an agent session that started at or after the competition opened.
2. Prepare the official unpacked kit for `makefun-x-reposts-02` and authenticate it as the entrant. Use the kit's documented configuration or submit options to select the exact repository URL, pushed commit SHA, and transcript files to submit. Finalize those files before signing. Keep the payout keypair outside the repository and never paste its contents into a transcript.
3. From the entry checkout, run:

   ```sh
   node scripts/submit-signed.mjs "/path/to/unpacked-kit" "/secure/path/to/payout-keypair.json"
   ```

   Append any documented kit submit options if needed. Use absolute paths for transcript options because the CLI runs inside the kit directory. If you are already in the unpacked kit, the equivalent command is:

   ```sh
   node cli/makefun.mjs submit --keypair "/secure/path/to/payout-keypair.json"
   ```

The kit adds the keypair's wallet to the authenticated account if needed, signs a fresh entry message, and submits it with the matching inputs. Check the CLI response for acceptance. The request must arrive within 10 minutes of signing and before `2026-11-28T07:30:00.000Z`, the deadline in the rejection log. If the repository URL, commit, or transcripts change, run the signed submit step again rather than reusing a signature.

If you must submit by hand, fetch `https://make.fun/api/competitions/makefun-x-reposts-02/requirements` and fill every field of `how_to_submit.entry_message_template` for the actual payload. Sign the exact UTF-8 bytes with Ed25519 using an account-linked wallet, with LF line breaks and no trailing newline. Send the unchanged text as `entry_message` and the raw signature encoded in base58 as `entry_signature` in the same request as the matching submission inputs.
