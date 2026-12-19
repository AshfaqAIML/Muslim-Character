# Course Content Relocation

Active course workspaces now live in the repository-root `courses/` directory.
The curriculum catalogue and project status records remain under
`progress-status/`.

## Migration record

| Metric | Result |
|---|---:|
| Course-workspace files moved from `progress-status/02-books-and-learning-content/textbooks/` | 143 |
| Curriculum course index moved to `courses/README.md` | 1 |
| Total files moved | 144 |
| Original image/SVG assets preserved in `courses/` | 13 |
| Course workspaces | 3 |
| Files merged or removed | 0 |

The [course relocation map](./COURSE-CONTENT-MIGRATION-MAP.tsv) records each
source and destination path. The earlier
[repository migration report](./MIGRATION-REPORT.md) remains the historical
record of the documentation reorganisation that preceded this relocation.

Internal links, manuscript source paths, generated website seed asset URLs, and
the YE-03 reader-sync workflow were updated to use `courses/`. The curriculum
index and progress dashboards remain planning/status resources; their status
claims have not been upgraded as a result of moving files.

Verification found all 144 mapped destinations, confirmed byte-identical
hashes for all 13 moved image/SVG assets, and checked 458 local Markdown links
with zero broken links. The A02, YE-01, and YE-03 website seed extractors ran
successfully against the relocated manuscripts.
