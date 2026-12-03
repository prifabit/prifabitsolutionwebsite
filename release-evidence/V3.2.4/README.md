# V3.2.4 release evidence

Status: **CONDITIONAL PASS — OWNER INPUT REQUIRED** (see `V3.2.4-RELEASE-DECISION.md`). Branch `release/v3.2.4`, from `main` at `fea0f25`. Not merged, pushed or deployed.

Start with `V3.2.4-EXECUTIVE-SUMMARY.md`.

| File | Contents |
|---|---|
| `V3.2.4-EXECUTIVE-SUMMARY.md` | One-page summary for the owner |
| `V3.2.4-CHANGELOG.md` | What changed, by commit |
| `V3.2.4-TECHNICAL-AUDIT.md` | Stage 1 repository audit and Stage 2 compatibility audit |
| `V3.2.4-ROUTER-MIGRATION-REPORT.md` | React Router 7 migration, path guard decision, new QA checks |
| `V3.2.4-SECURITY-REPORT.md` | Security findings, with local versus staging evidence |
| `V3.2.4-DEPENDENCY-AUDIT.md` | Package changes and advisories |
| `V3.2.4-REGRESSION-TEST-REPORT.md` | Every test command and its result |
| `V3.2.4-SUPABASE-STAGING-REPORT.md` | Staging status (blocked) and local database evidence |
| `V3.2.4-HOSTING-READINESS.md` | Deploy workflow, Apache, Netlify and caching review |
| `V3.2.4-PERFORMANCE-REPORT.md` | Bundle, Lighthouse and screenshot comparison with V3.2.3 |
| `V3.2.4-OWNER-INPUT-REGISTER.md` | Decisions and materials only the owner can provide |
| `V3.2.4-RELEASE-DECISION.md` | Final status and conditions |
| `V3.2.4-EXECUTION-JOURNAL.md` | Timeline, decisions and problems met |
| `STAGE-1-REPOSITORY-STATE.md` | The original Stage 1 report |
| `CHANGED-FILES.txt`, `GIT-COMMIT-MANIFEST.txt` | Files and commits changed against `fea0f25` |
| `logs/stage2/`, `logs/stage3/`, `logs/stage4/` | Command output and JSON results |
| `lighthouse/summary.txt` | All 22 Lighthouse runs |

The 22 Lighthouse JSON reports, the screenshots (QA, both visual reviews, logo check), the source ZIP, the git bundle and the SHA-256 manifest are kept outside the repository, in the external evidence package (`prifab-redesign/v3.2.4/` in the project files), to keep large binary files out of git.
