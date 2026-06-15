# Reference: the three levers to improve the response

When the LLM's response is not good, there are three ways to improve it. Load when deciding where to invest.

## 1. Fine-tuning (post-training)

Adjusts the model's last layers with your own data. Expensive, slow, requires data and maintenance. Useful for locking in a behavior/style you cannot get via context.

## 2. Context / RAG (context engineering)

Give the LLM the right information in the context: files, schema, docs, pointers, semantic search. It is the dominant and cheap lever to prepare a project.

## 3. Prompt

Improve the instruction: persona, task, context, constraints, format, examples. The cheapest and the first to try.

## How to decide

- Start with prompt; then context/RAG. Together they solve the vast majority of cases.
- Fine-tuning only when you need to guarantee a specific behavior/style stably and the context cannot handle it. It is rarely the right lever for a software project.

## Actionable summary

- Three levers: prompt, context/RAG, fine-tuning.
- Cost/benefit order: prompt → context/RAG → fine-tuning.
- For a project, context + prompt dominate; fine-tuning is the exception.
