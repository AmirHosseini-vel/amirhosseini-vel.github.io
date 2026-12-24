---
order: 2
title: "AI Lead Scoring & Human Approval"
summary: "Groq models summarize, score and categorize leads for a simulated dental clinic. High-priority emails need explicit human approval."
tags: [Groq, Structured output, Telegram, Gmail]
repo: https://github.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation
video: https://youtu.be/4X1zLryVeU8
image: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/03-telegram-human-approval.png
alt: "Telegram message asking a reviewer to approve a follow-up email"
accent: violet
flow: ['Authenticated webhook', 'Validate', 'AI scoring', 'Check JSON output', 'Telegram approval', 'Gmail']
shots:
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/01-main-workflow-overview.png, caption: "Main workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/02-ai-scoring-and-email-draft.png, caption: "AI scoring and email draft" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/03-telegram-human-approval.png, caption: "Human approval in Telegram" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/04-ai-lead-scoring-data.png, caption: "Scoring results in a Data Table" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/05-approved-email-execution.png, caption: "Email received after approval" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-scoring-automation/main/screenshots/06-prompt-evaluation-results.png, caption: "Prompt evaluation results" }
---
## Overview
A prototype for a simulated dental clinic that summarizes, scores and categorizes inquiries, then drafts follow-ups. It uses synthetic data and makes no clinical decisions.

## Problem and goal
Inquiries differ widely in booking intent. The goal is to surface the promising ones without letting a model send email on its own.

## Solution
Valid leads go to Groq GPT-OSS 120B for qualification. For high-priority leads (score 7 or higher), GPT-OSS 20B drafts an email, and a reviewer decides in Telegram.

## Key features
- Structured output validation, with malformed results kept for review
- Explicit approval before Gmail sends anything
- Error, test form and evaluation workflows

## Engineering decisions
- A larger model handles qualification and a smaller one handles drafting.
- The score is treated as a heuristic for booking readiness, not a guarantee.
- Two prompt versions were compared on 10 fictional leads. Scores fell in the expected range for 8 of 10 with version 1 and 10 of 10 with version 2. Categories matched in both. A set this small does not demonstrate general accuracy.
