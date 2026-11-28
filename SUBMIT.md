# Retry with a fresh wallet signature

HTTP 422 at `entry_signature` means make.fun rejected the request before it ran `main.ts`. The log does not identify which signing input was wrong, and the refused attempt did not use a daily entry slot. Replace the failed submit step with a fresh wallet-signed submission; changing grader output or replaying the rejected request will not fix it.

1. Replace the placeholder in `POSTS.json` with the URLs of your own qualifying public X posts. Commit and push the finished entry. Export the required transcripts from a session that started at or after the competition opened.
2. In the official unpacked kit for `makefun-x-reposts-02`, authenticate as the entrant. Use the kit's documented configuration or submit options to select the exact repository URL, pushed commit SHA, and transcript files you intend to submit. Do not swap or edit those inputs after signing.
3. From inside that kit, run the signed submit launcher. Keep the intended payout wallet's keypair file outside the checkout and transcripts; supply its path, not its contents.

   ```sh
   cd /path/to/unpacked/makefun-kit
   node /path/to/entry/scripts/submit-entry.mjs --keypair /secure/payout-keypair.json
   ```

   If your kit requires options to select the submission inputs, append `--` followed by those documented submit options. The launcher calls `node cli/makefun.mjs submit --keypair <file>` in the kit. The kit links that wallet to the authenticated account first if needed, then creates and sends a newly signed entry for the selected inputs. Do not supply a saved message or signature.

4. Check the CLI response. The signed request must reach make.fun within 10 minutes of signing and before `2026-11-28T07:30:00.000Z`. If you change any submission input or the signature expires, run the launcher again to sign fresh. Merely linking a wallet does not fix an invalid signature.

If signing by hand instead, fetch `GET /api/competitions/makefun-x-reposts-02/requirements` and fill in every field of `how_to_submit.entry_message_template` for the exact submission. Use LF line breaks and no trailing newline. Sign those exact UTF-8 bytes with Ed25519 using a wallet linked to the entrant's account, and send the unchanged text as `entry_message` and the base58-encoded signature as `entry_signature`.
