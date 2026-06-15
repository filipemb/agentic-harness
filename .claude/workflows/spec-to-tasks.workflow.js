export const meta = {
  name: 'spec-to-tasks',
  description: 'Implements ALREADY APPROVED tasks in parallel, each isolated in a worktree, and validates each one',
  phases: [
    { title: 'Implement and validate', detail: 'one agent per task, in a worktree, implements and runs the acceptance command' },
  ],
}

// PREREQUISITE (in-loop): the decomposition/plan has already been approved by a human (plan-before-implement).
// This workflow executes the approved mechanics; it does NOT decide product. The human reviews/merges the worktrees afterward.
// args = { tasks: [ { id, spec, files: [..], validateCmd } ], guideline?: string }

const tasks = (args && args.tasks) || []
if (!tasks.length) {
  log('No args.tasks. Pass the list of approved tasks. Nothing to do.')
  return { error: 'args.tasks empty' }
}

const TASK_RESULT = {
  type: 'object',
  additionalProperties: false,
  properties: {
    taskId: { type: 'string' },
    summary: { type: 'string' },
    validated: { type: 'boolean' },
    exitInfo: { type: 'string' },
  },
  required: ['taskId', 'summary', 'validated'],
}

phase('Implement and validate')
const results = (await parallel(
  tasks.map((task) => () =>
    agent(
      `Implement ONLY this approved task, without expanding the scope, following the project standards.\n` +
      `Task id: ${task.id}\n` +
      `Spec: ${task.spec}\n` +
      `Files in scope: ${(task.files || []).join(', ') || '(define)'}\n` +
      (args.guideline ? `Guideline: ${args.guideline}\n` : '') +
      `When done, run the acceptance command and report the exit code: ${task.validateCmd || '(define the project test/lint)'}\n` +
      `Return taskId, a summary of what changed, whether it validated (passed) and the exitInfo.`,
      { label: `task:${task.id}`, phase: 'Implement and validate', isolation: 'worktree', schema: TASK_RESULT }
    )
  )
)).filter(Boolean)

const failures = results.filter((r) => !r.validated)
log(`Tasks: ${results.length} | validation failures: ${failures.length}`)
return { results, failures }
