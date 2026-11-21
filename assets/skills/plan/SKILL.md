---
name: plan
description: Step 5 of the spec-driven delivery workflow. Turn the approved SPEC.md into an implementation plan document (PLAN.md) with tasks, milestones, dependencies, and per-task verification. Runs only after the step 4 review loop has closed — either with a pass, or with the user explicitly accepting findings left open at the three-round cap. Also triggered by /plan, or by /计划 typed by the user.
whenToUse: The user types /plan or /计划, or SPEC.md exists and the step 4 review loop has closed with a pass or with user-authorized open findings.
user-invocable: true
---

# Plan — write the implementation plan (step 5/6)

Produce `PLAN.md` at the repository root. It converts the approved specification into ordered,
individually verifiable work.

## Preconditions

- `SPEC.md` exists.
- The step 4 review loop ended in one of two ways, and the log says which:
  - the reviewer returned PASS with no outstanding findings; or
  - the three-round cap was reached, the loop stopped with findings still open, and the user
    explicitly decided to proceed with those findings accepted.
- If findings are still open and the user has not authorized proceeding with them, stop and say so —
  do not plan against a contested specification. Record any accepted-but-open finding ids in
  PLAN.md under "Out of plan scope" so the implementer knows they were accepted, not overlooked.

## Required structure

```markdown
# PLAN: <project name>

## Milestones
A short ordered list. Each milestone is a coherent, demonstrable state of the product, not a
time-box. Note what must be true at each milestone boundary.

## Tasks
Numbered T-1, T-2, ... in dependency order. Each task has:

- **Deliverable** — the files or behaviour that exist when it is done.
- **Depends on** — task ids. Must form a directed acyclic graph.
- **Maps to** — the FR-n / AC-n ids from SPEC.md this task satisfies.
- **Verify** — the concrete command or check that proves it works. A command that can be run and
  has an observable pass/fail result. "Looks right" is not a verification.

## Out of plan scope
Anything explicitly deferred, with the reason.

## Progress log
Append one line per completed task: task id, what changed, verification result.
```

## Rules

- Every task must be independently verifiable. If you cannot name the command or check, the task
  is too vague — split it or make it concrete.
- Every functional requirement in SPEC.md is covered by at least one task, and every acceptance
  criterion is verified by at least one task's verification. State the coverage explicitly.
- Follow the dependency graph strictly; do not reorder to suit convenience.
- No implementation in this step. After writing PLAN.md, report its path and the milestone/task
  count, then begin step 6 and keep PLAN.md's progress log current as tasks land.