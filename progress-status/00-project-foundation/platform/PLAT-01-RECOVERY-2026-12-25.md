# PLAT-01 Recovery Record — Production Database Restored and Verified Live

**Date:** 25 December 2026
**Task lineage:** deployment retry jobs 577866 → 578873 → 579949 → 580907 (scheduled 2026-12-21 16:35 IST; executed 2026-12-25 ~13:05 IST after a queue delay)
**Disposition:** outage portion RESOLVED and verified live (38/38); deployment-automation portion remains OPEN pending owner action.

## What happened

- The production database was restored between the 2026-12-20 16:35 IST retry (live verification 6/37; `/` and `/library` serving cached `__next_error__` shells; `/admin/login` fine) and this check. Every public route now renders real content.
- `website/scripts/verify-planned-live.py` scored 36/37 against production with the prior assertions. The single failure — "YE-03 keeps its 6 planned outline rows clearly planned" — was a stale expectation, not a regression: the YE-03 book now carries **all twelve chapters as editorial drafts** (chapters 7–12 upgraded from planned rows with the full first-draft delivery; the workspace's `chapters_outline.md` records "12/12 committed; reader seed CI-verified", and `website/prisma/seed-data/ye03-book.ts` has carried twelve DRAFT chapters since commit `c3ffb87a`, 2026-12-17).

## Verifier refresh (commit 9f5177f4, pushed to main)

- YE-03 book page: all twelve drafted chapter rows asserted (including the chapter-7 reader link `trials-in-makkah-and-migration-to-abyssinia`), zero Planned rows on the page, chapter-7 Urdu title present.
- New reader probe: drafted chapter 7 opens 200 with the honest editorial-draft banner and its Urdu title.
- Honesty gate relabelled accurately: the probed not-drafted slug `trials-in-makkah-and-hijrah-to-abyssinia` still never opens in the reader (branded not-found body inside the PPR 200 shell).
- Verified against production before the push and again after the watch window: **38 passed, 0 failed**.

## Deployment-pipeline evidence (recorded honestly)

- The FAILED deployment `dpl_Uu587CvWGfGud8b1jrJMJYmRRwz5` on commit `ef13576` (status posted 2026-12-18T08:35:22Z) remains the **last** Vercel status on any commit.
- Every later commit — including the `website/`-touching `8246dbf0` (2026-12-19, file-mode restore) and `9f5177f4` (watched for over ten minutes after the push) — carries zero status contexts. The repository's GitHub deployments list is empty.
- Because the 12-draft YE-03 seed predates the outage, the production recovery required **only the database restoration** — the pre-outage deployment already carried the seed. No new deployment can be confirmed from the repository side, and none was needed for the recovery.

## Remaining open items

1. **Deployment automation (PLAT-01 remainder):** the Vercel↔GitHub integration has posted nothing since 2026-12-18; whether pushes still trigger production builds cannot be observed from this environment. Owner: verify the Vercel for GitHub app connection in the Vercel dashboard (project `muslim-character`, team `ai-ml-eng`) and/or restore the sandbox tokens (`cache/github-pat`, `cache/vercel-token`).
2. **`verify-phase8-live.py`:** could not run from the ops sandbox — it requires `ADMIN_ACCESS_KEY` (env or `cache/admin-env.txt`), which is absent. Admin CRUD live verification remains pending that key.
3. **Documentation follow-up:** `CHANGELOG.md` (now ~250 KB), `PENDING-WORK.md` (~600 KB, restructured into the chapter production ledger that no longer tracks PLAT-01) and the roadmap's change-log table could not be updated from this environment — the GitHub contents API requires transmitting the full replacement file and no git-push credential exists here. This record file is the canonical PLAT-01 recovery entry; a future sandbox run with push credentials can prepend the corresponding CHANGELOG section and roadmap row.

The scheduled retry job is set once more (2026-12-26 16:35 IST) to re-check `9f5177f4`'s commit status, re-run the live verifiers, and close the pipeline question when evidence exists.

## Postscript — 2026-12-26 rechecks (job 580907 wrap-up + follow-up job 586575)

Morning (~10:55 IST, job 580907 wrap-up):

- Production re-verified with the current main verifier (`website/scripts/verify-planned-live.py`, blob `e50f6774`, byte-identical to the copy that ran): **38 passed, 0 failed**.
- `9f5177f4` (touches `website/`, ~27 h after its push) still carried zero status contexts; the then-newest main commit `c16b5467` (owner push 2026-12-25 21:01 UTC) also carried none; the deployments list remained empty.
- `ADMIN_ACCESS_KEY` remained unavailable to the ops sandbox (`.env` holds only `DATABASE_URL`), so `verify-phase8-live.py` stayed unrun.
- Sandbox housekeeping: the four unpushed local commits from the 2026-12-20 token-less runs were disposed — their verifier refresh was already superseded by `9f5177f4`; the two scripts unique to them (`scripts/validate_a01_delivery.py`, `scripts/count_master_manuscripts.py`, both absent from remote main) were archived in the ops sandbox only, deliberately not pushed; the sandbox branch was reset to origin/main.

16:35 IST follow-up (cron job 586575; evidence file `PLAT-01-FOLLOWUP-2026-12-26.md`, commit `e09c03a8`):

- Production re-verified again: **38 passed, 0 failed**.
- Combined status of the main tip `361258ff9` (owner push 2026-12-26 11:06 UTC) and of `9f5177f4` (~33 h after its push): zero status contexts on both; the GitHub deployments list is still empty. **No Vercel context exists on any commit checked after `ef13576`** (2026-12-18, FAILED `dpl_Uu587CvWGfGud8b1jrJMJYmRRwz5`).
- Sandbox credentials remain absent (no `cache/github-pat`, `.git-credentials`, `cache/vercel-token` or `cache/admin-env.txt`; no `ADMIN_ACCESS_KEY` / `VERCEL_TOKEN` env vars), so the Vercel API could not be queried directly and phase 8 live admin verification remains pending.
- Conclusion unchanged: push-to-deploy automation appears disconnected and needs owner action (Vercel dashboard → project `muslim-character`, team `ai-ml-eng`; reconnect the Vercel GitHub App and/or restore a sandbox token). One FINAL scheduled recheck is set (cron id 587603, 2027-01-02 16:35 IST); if it also finds no contexts, rescheduling stops and the item remains a documented owner action.

*Live verification confirms editorial-draft states only; first-draft completion remains not publication — every workstream still owes printed-source collation and its scholarly, educational, editorial, accessibility and safeguarding review gates.*
