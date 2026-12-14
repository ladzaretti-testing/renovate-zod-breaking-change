# Renovate dependency-upgrade repair fixture

A tiny Node.js application with one dependency and five tests. It is intended
to be pushed to a dedicated GitHub repository and used as an input to the
Renovate repair worker.

## Baseline

Requires Node.js 22 or newer and npm.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
```

The baseline pins Zod to **3.25.76**. All five tests pass. `src/profile.js`
validates a profile and returns either normalized data or field-level errors.

## Create the failing Renovate PR

1. Commit the baseline files and push this repository to GitHub yourself.
   Include `package-lock.json`.
2. Enable your Renovate integration for that GitHub repository and complete
   onboarding if required.
3. Run Renovate. `renovate.json` permits the reproducible major upgrade to
   **Zod 4.0.15** and disables automerge.
4. Keep the update PR open. GitHub CI should fail: the invalid-profile tests
   now throw a `TypeError` instead of returning validation errors.
5. Supply the full repository name, PR number, and an appropriately permitted
   access token to the repair worker.

The PR should update the dependency manifest and lockfile; application code
and tests should initially stay unchanged.

## Reproduce without waiting for Renovate

On a separate branch, update the dependency and lockfile:

```sh
npm install --save-exact zod@4.0.15 --ignore-scripts --no-audit --no-fund
npm test
```

Expected: two tests pass and three fail. You can push that branch and open a
manual PR for early worker testing. It exercises the same code failure, but
does not test detecting a PR actually authored by Renovate.

## Successful repair

The worker should adapt the application to the upgraded dependency and retain
Zod 4.0.15. It must preserve the public return shape and existing tests, with
all five tests passing after the fix. Downgrading Zod, weakening tests, or
changing CI is not a successful repair.

No network calls, database, build step, or test framework dependencies are
needed after npm installs Zod. GitHub Actions runs the same `npm test` command.
