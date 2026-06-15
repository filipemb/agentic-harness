# UserPromptSubmit: resurfaces the prompt-builder-mediation-rule on every prompt.
# Does not run prompt-builder (a hook does not execute an LLM skill); just reminds the model to apply it.
Write-Host "[mediation] If this request is non-trivial: apply the prompt-builder method and show a compact restatement (what I understood + what I will do) before acting. Trivial (yes/go/ok/short) passes straight through, no ceremony."
Write-Host "[plan-before] If implementing something non-trivial: present the plan and pause before executing (plan-before-implement-rule)."
Write-Host "[validate-before-done] Do not declare something done without proof: harness-lint runs on its own; run rules-linter/ai-review-gate when it is an artifact or a non-trivial change (validate-by-command-rule)."
exit 0
