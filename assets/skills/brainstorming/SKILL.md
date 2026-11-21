---
name: brainstorming
description: Step 1 of the spec-driven delivery workflow. Clarify a raw idea into a confirmed requirement summary by asking the user about goals, scope, acceptance criteria, and constraints, then STOP and wait for explicit confirmation before any file, git, or repository work.
whenToUse: The user starts a new task under the spec-driven-delivery preset, or types /brainstorming, or hands over a vague request that still needs scope definition.
user-invocable: true
---

# Brainstorming — requirement clarification (step 1/6)

Turn a vague request into an agreed requirement summary. Nothing else happens in this step:
no folders, no git, no GitHub, no documents.

## Procedure

1. **Inspect first.** Read whatever already exists in the working directory (README, docs,
   existing code, recent commits) so questions target real unknowns instead of facts you could
   have read. Do not ask the user where things live when you can find out.
2. **Ask, in this order, only what you cannot determine yourself:**
   - **Goal** — the outcome that makes this work worth doing. What is done when this is finished?
   - **Scope** — explicitly what is in and, just as important, what is out.
   - **Acceptance criteria** — the observable conditions that let someone other than you declare
     the work done. Ask for concrete checks, not "it should work".
   - **Constraints** — stack, platform, deadlines, environments, existing systems that must not
     break, anything already decided.
   Use `ask_user_question` for these. Offer concrete options where a choice exists; keep it to
   the few questions that actually change the work.
3. **Write the requirement summary** in your reply, in this shape:

   ```
   ## Requirement summary
   - Goal: ...
   - In scope: ...
   - Out of scope: ...
   - Acceptance criteria: (numbered, checkable)
   - Constraints: ...
   - Open questions: (or "none")
   ```
4. **Stop.** End your turn here. Do not create a project folder, do not run `git init`, do not
   create a GitHub repository, do not draft SPEC.md. The next step only starts after the user
   replies with confirmation or corrections.

## Handling the confirmation reply

- If the user edits any part of the summary, revise the summary and ask for confirmation again.
  Do not treat a partial answer as approval.
- If the user confirms, restate the final agreed summary in one or two lines, then proceed to
  step 2 (repository setup).