export const meta = {
  name: 'legacy-onboarding',
  description: 'Read-only readers map the modules of a legacy codebase in parallel and synthesize the understanding',
  phases: [
    { title: 'Map', detail: 'one read-only reader per module' },
    { title: 'Synthesis', detail: 'consolidates the system map' },
  ],
}

// Read-only: does not change code (legacy-codebase-onboarding: understand before touching).
// args = { modules: [ "path/to/module", ... ], root?: string }

const modules = (args && args.modules) || []
if (!modules.length) {
  log('Pass args.modules = list of folders/modules to map. Nothing to do.')
  return { error: 'args.modules empty' }
}

const MODULE_MAP = {
  type: 'object',
  additionalProperties: false,
  properties: {
    module: { type: 'string' },
    role: { type: 'string' },
    boundaries: { type: 'string' },
    debts: { type: 'array', items: { type: 'string' } },
    whereAiGetsLost: { type: 'array', items: { type: 'string' } },
  },
  required: ['module', 'role'],
}

const maps = (await parallel(
  modules.map((m) => () =>
    agent(
      `Read the module "${m}" in a READ-ONLY way (do not change anything). Describe: role in the system, boundaries/dependencies, ` +
      `visible technical debt, and where the AI is likely to get lost (what only this project does differently). ` +
      (args.root ? `Project root: ${args.root}.` : ''),
      { label: `map:${m}`, phase: 'Map', agentType: 'Explore', schema: MODULE_MAP }
    )
  )
)).filter(Boolean)

phase('Synthesis')
const synthesis = await agent(
  `Synthesize a system map from these modules (JSON):\n${JSON.stringify(maps, null, 1)}\n` +
  `Deliver: (1) system overview, (2) a short initial AGENTS.md, (3) a PHASED refactoring plan per module/debt. ` +
  `Do NOT propose touching code now.`,
  { label: 'synthesis', phase: 'Synthesis' }
)

return { mapByModule: maps, synthesis }
