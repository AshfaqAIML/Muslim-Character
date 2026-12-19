# Pending workflow files

GitHub refuses pushes that create or update files in `.github/workflows/`
when the pushing credential is a Personal Access Token without the
`workflow` scope. The file below is complete and verified, but could not
ride along with the 18 December 2026 delivery (`7fb5caf`..`773deaf`).

## Activate CI (repository owner)

```bash
cp .github/workflows-pending/sync-ye04-reader.yml .github/workflows/sync-ye04-reader.yml
git add .github/workflows/sync-ye04-reader.yml
git commit -m "ci(ye-04): activate the sync-and-verify workflow"
git push
```

(Or run the same copy from the GitHub web editor — the file content is
byte-identical to the one in commit `8d1f495`.)

## What it does

`sync-ye04-reader.yml` — continuous integration for the YE-04 reader
sync: on YE-04 manuscript/seed changes it regenerates the seed and the
planned-books catalogue, builds/migrates/seeds a real PostgreSQL 17
service, runs the phase-7 and planned-catalogue verifiers against the
running reader, and commits any regenerated seeds back to `main`. All
these steps were verified locally against PostgreSQL 17 on 18 December
2026 (see PLAT-01 in `progress-status/09-progress-tracking/PENDING-WORK.md`
for the production deployment blockers that remain).
