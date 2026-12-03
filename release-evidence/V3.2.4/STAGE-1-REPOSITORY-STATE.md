# V3.2.4 Stage 1: repository and branch state

Date: 3 December 2026, 18:05 UTC. This was a read-only inspection. **Nothing was changed:** no branch, commit, file, install or build.

## 1. Baseline check against the brief

| Item | Brief says | Repository shows | Match |
|---|---|---|---|
| Current branch | (main) | `main` | Yes |
| V3.2.3 main | `fea0f25` | `fea0f25fa5ea98aa97cc4731f043ebd9c50d5296` | Yes |
| V3.2.2 baseline | `ac4f11f` | An ancestor of `main`, 7 commits back | Yes |
| Trial branch | `trial/react-router-7` at `0c73d83`, React Router 7.18.7 | Same commit. Lockfile has `react-router` and `react-router-dom` at 7.18.7 | Yes |
| Router on main | 6.30.6 | Lockfile and installed `node_modules`: `react-router-dom` 6.30.6, `react-router` 6.30.6, `@remix-run/router` 1.23.4 | Yes |
| Working tree | clean | `git status`: 0 changes, 0 untracked | Yes |

Other checks:
- **Integrity:** `git fsck` reports no problems.
- **Refs:** no remote, no tags, no stashes, one worktree.
- **Package match:** the branch heads match the V3.2.3 bundle in project files.
  - ZIP SHA-256: `e8840b7aedb5792d8acc5f9e2f6b365742068c0ddad1a30cae289514a3c28dd4`
  - Bundle SHA-256: `5224e079eaa5d0012086253cf592da68cb96f59e022da18a73ee07e26fca5272`
- **Ignored local files:** `.env.local` (dummy values), `dist/`, `dist-ssr/`, `qa-output/`, `node_modules/`, and `.tmp/` (three old scratch scripts). None of them is tracked.

**There is no discrepancy with the brief.** One structural finding (section 2) affects how V3.2.4 must be built.

## 2. History

`ac4f11f..main` (V3.2.3):
```
d075026 non-breaking dependency security fixes
34480c9 URL path guard before React Router matching
3d5b130 GA4 consent edge cases and regression tests      <- trial branches here
fa598c4 Supabase permission tests, local concurrency test, staging kit
20c8633 form field limits match the database; form regression checks
2ca3d68 route storage audit script, cookie audit, logo notes
fea0f25 remediation report, QA results, register section K
```
`main..trial/react-router-7` is one commit: `0c73d83` "TRIAL (not for release): React Router 7.18.7".

### Finding: the trial branch predates the last four V3.2.3 commits

The trial was cut from `3d5b130`. That was before the Supabase kit, the form field limits and their 9 form checks, the route audit, and the final docs.

- **The direct diff looks like deletions.** Comparing `main` with the trial directly lists 22 files, eight of them as "deleted": the staging kit, `local-postgres.test.sh`, `route-storage-audit.mjs` and two docs. The trial did not delete them. It branched before they existed.
- **The trial's 150/150 QA result ran without the form changes and the 9 form checks.** It does not validate the final V3.2.3 code.
- **Consequence:** V3.2.4 must be built from `fea0f25`, applying only the trial's own change. Checking out or fast-forwarding to the trial branch would drop V3.2.3 work.

## 3. What the trial commit itself changes (3 files)

| File | Change |
|---|---|
| `package.json` | `"react-router-dom": "^6.20.1"` becomes `"^7.18.7"` (one line) |
| `src/entry-server.tsx` | `import { StaticRouter } from 'react-router-dom/server'` becomes `from 'react-router-dom'`. This file is used only for the build-time prerender |
| `package-lock.json` | `react-router` and `react-router-dom` go from 6.30.6 to 7.18.7. `@remix-run/router` 1.23.4 is removed. **Two new production transitive packages:** `cookie` 1.1.1 and `set-cookie-parser` 2.7.3, both dependencies of `react-router` 7. No other package changed |

`package-lock.json` has not changed on `main` since the trial's base, so the trial's lockfile change applies to `fea0f25` without conflict. `package.json` on `main` has gained one script line since then, on a different line.

## 4. Compatibility facts to carry into Stage 2

- **Node version:** React Router 7.18.7 requires Node 20 or later (its `engines` field).
  - Local: Node 22.23.5, npm 10.9.9.
  - `.github/workflows/deploy.yml` uses Node 20, which is compatible.
  - `netlify.toml` pins no Node version, and `package.json` has no `engines` field. Netlify's default must be checked before relying on it.
- **Peer dependencies:** `react` 18+, `react-dom` 18+ and `@types/react` 18+. All are satisfied (React 18.3).
- **Router API used on main:** `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `Navigate`, `useLocation`, `useNavigate`, `useParams`, `useSearchParams`, and `StaticRouter` (prerender only), across 30 importing files.
  - There are no data-router APIs: no `createBrowserRouter`, loaders, actions or `redirect()`.
  - No `future` flags are set.
  - This is the full surface Stage 2 must check against the v7 changes.
- **Path guard:** `src/main.tsx` calls `normaliseCurrentUrl()` from `src/lib/safePath.ts` before the router. Whether it is still needed under v7 is a Stage 2 question.

## 5. Release-safety finding

`.github/workflows/deploy.yml` builds the site and **deploys it by FTP to Hostinger on every push to `main`**, using repository secrets. This local repository has no remote, so nothing has been pushed. But pushing `main` to the GitHub repository is a production deployment.

V3.2.4 should therefore live on its own branch, and `main` should not be pushed without owner approval. The workflow file was already listed in the earlier audit (`docs/PROFESSIONAL_WEBSITE_AUDIT.md`).

## 6. Commands run (all read-only)

```
git rev-parse --abbrev-ref HEAD; git rev-parse HEAD; git status --porcelain --untracked-files=all
git status --ignored; git branch -a -vv; git worktree list; git stash list; git tag -l; git remote -v
git fsck --no-dangling
git log ac4f11f..main; git merge-base main trial/react-router-7; git log main..trial/react-router-7
git diff --stat 3d5b130 trial/react-router-7; git diff --name-status main trial/react-router-7
git show 0c73d83 -- package.json src/entry-server.tsx
lockfile comparison (node, read-only) of 3d5b130, 0c73d83 and fea0f25
npm ls react-router-dom react-router; npm ls --omit=dev
grep of react-router imports in src/; netlify.toml, .github/workflows/deploy.yml, public/.htaccess, public/_redirects
git bundle list-heads and sha256sum of the V3.2.3 package
```

## 7. Is Stage 2 safe to begin?

**Yes.** Stage 2 is an audit and changes nothing on `main` or on the trial branch. It will:
- Read the trial diff and the React Router 7 changes against the API list above.
- Confirm that the installed v7 package exports `StaticRouter` from `react-router-dom`. The package is installed only in a throwaway worktree that is never committed.
- Assess the path guard and the two new transitive packages.
