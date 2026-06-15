export const meta = {
  name: 'review',
  description: 'Reviews a change by dimensions, verifies each finding adversarially and synthesizes',
  phases: [
    { title: 'Review', detail: 'one agent per dimension' },
    { title: 'Verify', detail: 'skeptics try to refute each finding' },
  ],
}

// args = { target?: string (what to review; default = current git diff), guideline?: string }
const target = (args && args.target) || 'the current changes (run git diff to see them)'
const guideline = (args && args.guideline) || '.claude/references/review-guideline-reference.md or the project guideline'

const DIMS = [
  { key: 'correctness', p: 'correctness and bugs: logic, nulls, broken contracts, edge cases' },
  { key: 'architecture', p: 'architecture and boundaries: violates a module, undue coupling' },
  { key: 'scope', p: 'strict scope: something outside what the ticket asks for' },
  { key: 'security', p: 'security: sensitive data, injection, secrets' },
]

const FINDINGS = {
  type: 'object',
  additionalProperties: false,
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        properties: {
          title: { type: 'string' },
          location: { type: 'string' },
          severity: { type: 'string', enum: ['blocking', 'non-blocking'] },
          fix: { type: 'string' },
        },
        required: ['title', 'severity'],
      },
    },
  },
  required: ['findings'],
}

const VERDICT = {
  type: 'object',
  additionalProperties: false,
  properties: { real: { type: 'boolean' }, reason: { type: 'string' } },
  required: ['real'],
}

const reviewed = await pipeline(
  DIMS,
  (d) =>
    agent(`Review ${target} by the dimension "${d.p}". Guideline: ${guideline}. List the findings, with severity.`,
      { label: `rev:${d.key}`, phase: 'Review', schema: FINDINGS }),
  (r) =>
    parallel((r.findings || []).map((f) => () =>
      agent(`Try to REFUTE this finding (default: refuted if uncertain). Finding: "${f.title}" at ${f.location || '?'}. Is it real?`,
        { label: `verif:${(f.title || '').slice(0, 30)}`, phase: 'Verify', schema: VERDICT })
        .then((v) => ({ ...f, real: !!(v && v.real) }))
    ))
)

const confirmed = reviewed.flat().filter(Boolean).filter((f) => f.real)
const blockers = confirmed.filter((f) => f.severity === 'blocking')
log(`Confirmed findings: ${confirmed.length} | blocking: ${blockers.length}`)
return {
  verdict: blockers.length ? 'FAILED' : 'APPROVED',
  blockers,
  nonBlocking: confirmed.filter((f) => f.severity !== 'blocking'),
}
