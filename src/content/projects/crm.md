---
order: 3
title: "AI Lead Intake & CRM Integration"
summary: "Adds a CRM sub-workflow that finds contacts by email or creates them, and syncs before waiting for human approval."
tags: [EspoCRM, Sub-workflow, AI qualification]
repo: https://github.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation
video: https://youtu.be/sjZBb4ycAuE
image: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation/main/screenshots/04-espocrm-contact-record.png
alt: "EspoCRM contact record created by the workflow from test data"
accent: teal
flow: ['Authenticated webhook', 'Validate', 'AI scoring', 'Find or create contact', 'Telegram approval', 'Gmail']
shots:
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation/main/screenshots/01-main-workflow-overview.png, caption: "Main workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation/main/screenshots/02-main-workflow-crm-integration.png, caption: "CRM branch in the main workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation/main/screenshots/03-crm-sub-workflow.png, caption: "CRM sub-workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-ai-lead-intake-crm-automation/main/screenshots/04-espocrm-contact-record.png, caption: "Contact created in EspoCRM" }
---
## Overview
The third stage of the series adds EspoCRM to the AI qualification workflow. It is a prototype tested locally with synthetic data.

## Problem and goal
Contact details need to live in a CRM, without creating a new record each time the same person writes again.

## Solution
A dedicated sub-workflow searches EspoCRM by email. It returns the existing contact, or creates one with the phone number and AI qualification data, then reports the contact ID and status to the main workflow.

## Key features
- Contact lookup by email before creation
- CRM logic isolated in its own sub-workflow
- Contact ID and operation status returned to the caller

## Engineering decisions
### CRM before approval
Testing showed that the Telegram approval branch ran first, so a high-priority lead waited for a person before reaching the CRM. The branch order was changed so synchronization finishes before the workflow starts waiting.

## Limitations
Existing contacts are returned but not updated. Search and create are not atomic, so simultaneous submissions could still need stronger uniqueness controls.
