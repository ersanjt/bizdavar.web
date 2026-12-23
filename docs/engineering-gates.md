# Engineering gates

This repository validates pull requests, default-branch pushes, merge-queue revisions and manual runs with `.github/workflows/engineering-gates.yml`. The workflow is also reusable by existing deployment jobs.

- Security: Gitleaks 8.30.1 scans committed history with 100% secret redaction; Semgrep 1.187.0 runs the security-audit rules at ERROR severity with metrics disabled; Trivy 0.76.2 rejects HIGH/CRITICAL dependency and infrastructure findings, including unfixed vulnerabilities. No application credentials are passed to checks. Source is not uploaded to a scanner service.
- Quality: syntax/manifest validation, locked dependency installation, and the configured lint/type/test/build commands run on a hosted ephemeral runner after security succeeds.
- The final **Engineering gate** check fails when either component fails, is skipped or is cancelled. A green scan does not prove absence of vulnerabilities.
- Existing deployment jobs depend on a fresh preflight for the triggering revision. No production deployment is initiated by this configuration PR. Existing server-side hooks, manual uploads, external hosting auto-deploys and scripts that pull a moving branch are separate paths and must enforce the tested commit too.

## Repository coverage

Node package roots: `.`.
PHP 8.2 syntax validation is included.
Existing configured test commands are used where present. Static-only projects still need browser or application-specific regression tests.

## Merge enforcement

Require **Engineering gate** from GitHub Actions for the default branch, keeping existing required checks. Enable strict/up-to-date checks and enforce for administrators. Private-repository enforcement depends on the GitHub account plan; CI alone does not prevent a direct merge or push.

## Review findings

Do not use `continue-on-error`, broad scanner exclusions, automatic dependency force-upgrades or bulk baselines to turn failures green. Triage findings, rotate exposed credentials, add narrowly justified false-positive suppressions only after review, and rerun the workflow. Never paste actual secrets into logs, issues or PRs.

## Credential remediation (pending provider verification)
The frontend PageSpeed API key has been removed; the existing keyless API flow remains. Historical findings remain blocking until provider-side revocation or documented false-positive verification. No scanner exclusions have been added. Repleo widget token remains untouched pending provider verification.
