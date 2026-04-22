# Vergo Product Brief

## Positioning
Execution-backed PR verification (side-agent CI), not just static code review.

## ICP
- AI-heavy software teams shipping fast
- Engineering orgs where regressions are expensive
- Teams using GitHub PR workflows

## Differentiator
- Reproducibility + runtime proof
- Environment/key inference + setup runbooks
- Artifacts and confidence score tied to PR outcome

## Core commands
- `/verify`
- `/verify quick`
- `/verify plan`

## MVP scope
1. GitHub App install + auth
2. PR command ingestion
3. Plan generation (using pr-repro planner service)
4. Sandbox execution
5. PR report + check-run update

## Out of scope for v1
- Fully autonomous E2E generation and commit
- Deep load/performance benchmarking
- Multi-cloud private runner management
