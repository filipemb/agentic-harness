# Reference: memory vs rule vs context

Where to store a piece of knowledge. Load when deciding to persist something.

## The three options

- **Session context:** valid only in this window and gone when it closes. For what is specific to the current task.
- **Rule (CLAUDE.md/AGENTS.md):** always-on in the project. For a pattern or permanent behavior of THIS project.
- **Persistent memory:** a fact stored externally and re-injected into the context by the model/tool (not re-training). For preferences and facts about you/your way, cutting across projects.

## How to decide

- Permanent behavior of this project? → rule.
- A fact about you or a preference cutting across projects? → memory.
- Valid only for this task? → session context.

## Decree: a project's durable learning becomes an artifact, never memory

Every durable learning of a project (decision, convention, process feedback) is consolidated as an **artifact of the project itself** (rule/reference/skill...) via `artifact-author` — **not** in a personal memory file. Personal memory is reserved for a cross-cutting fact about the user, outside the project's scope.

**Why:** the project's knowledge has to be a reviewable, versioned, shareable piece; personal memory stays outside the repo, invisible to the team and to the project itself, and fragments the source of truth.

Tried to save memory about the project? Stop, classify the content (rule/reference/skill), and create/fold it via `artifact-author`.

## Actionable summary

- Project durable → artifact (rule/ref/skill via `artifact-author`), never personal memory.
- You/cross-cutting → memory; current task → context.
- Memory is a re-injected fact, not re-training.
