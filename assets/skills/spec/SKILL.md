---
name: spec
description: Step 3 of the spec-driven delivery workflow. Generate the specification document (SPEC.md) covering background, goals, functional and non-functional requirements, interfaces and data, acceptance criteria, and risks. Must run after the requirement summary is confirmed and the repository exists.
whenToUse: The user types /spec, or the confirmed requirement summary exists and the repository step (step 2) has reported success.
user-invocable: true
---

# Spec — write the specification document (step 3/6)

Produce `SPEC.md` at the repository root. It is the contract the implementation is judged against,
so it must be concrete enough that an engineer could build from it without making design decisions.

## Required structure

```markdown
# SPEC: <project name>

## 1. Background
Why this work exists, what problem or gap it addresses, who benefits.

## 2. Goals
Concrete outcomes. Each goal is checkable. Non-goals belong here too, explicitly excluded.

## 3. Functional requirements
Numbered FR-1, FR-2, ... Each states observable behaviour from the outside, not implementation
detail. Group related requirements; keep each one testable.

## 4. Non-functional requirements
Performance, security, reliability, compatibility, maintainability, accessibility — with the
metric or limit that makes each one verifiable (e.g. "cold start under 2 s on the reference
machine", not "must be fast").

## 5. Interfaces and data
Public interfaces: commands, endpoints, config keys, file formats. For each: inputs, outputs,
error behaviour. Then the data model: entities, fields, types, constraints, lifecycle.

## 6. Acceptance criteria
Numbered AC-1, AC-2, ... Each one maps to requirements above and names how it is verified
(test, command, manual check). These are the contract the reviewer checks in step 4 and the
implementation satisfies in step 6.

## 7. Risks and open questions
Each risk: what could go wrong, likelihood, impact, mitigation. Open questions still needing an
answer, with who can answer it.
```

## Rules

- Ground every requirement in the confirmed requirement summary from step 1 and in what you
  actually read in the repository. Do not invent scope the user did not agree to.
- Mark anything you inferred rather than were told with `(assumed)` so the reviewer can challenge it.
- No code in SPEC.md. Prose, tables, and lists only.
- After writing the file, report its path and a one-line summary of section count, then continue
  to step 4 (document review). Do not start implementing.