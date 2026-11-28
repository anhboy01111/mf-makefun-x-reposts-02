# Retry the rejected make.fun entry

HTTP 422 at `entry_signature` is a rejection of the submission request, before the grader runs `main.ts`. The refusal does not establish which signature input was wrong. Changing the grader output or replaying the rejected request will not fix it.

1. If `POSTS.json` still contains the starter placeholder, replace it with the real URLs of your own qualifying X posts. Commit and push the final repository contents, and prepare the eligible session transcripts for that exact submission.
2. From the root of the official unpacked kit for `makefun-x-reposts-02`, authenticate as the entrant. Keep your payout wallet keypair file outside the repository and transcripts. Run the following **instead of** the previous submission command or HTTP request:

   ```sh
   node submit.mjs --keypair "/absolute/path/to/wallet.json"
   ```

   Append any official `submit` options needed to select your repository, commit, and transcripts. If `submit.mjs` lives outside the kit, invoke it by absolute path while keeping the kit as your working directory. The equivalent direct command is `node cli/makefun.mjs submit --keypair "/absolute/path/to/wallet.json"`.
3. The official CLI links the wallet to the authenticated account if needed, then signs a fresh `entry_message` over the exact repository, commit, and transcripts it submits. Submit within 10 minutes of signing and **before `2026-11-28T07:30:00.000Z`**. If any signed input changes or the signature expires, run the command again rather than reusing the old `entry_message` and `entry_signature`.
