---
order: 1
title: "Lead Intake Automation"
summary: "Receives leads through an authenticated webhook, validates and stores them, and sends a Telegram notification for valid ones."
tags: [n8n, Webhooks, Data Tables, Telegram]
repo: https://github.com/AmirHosseini-vel/n8n-lead-intake-automation
video: https://youtu.be/D9FFSYbfRSc
image: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-lead-intake-automation/main/screenshots/main-workflow.png
alt: "n8n canvas of the lead intake workflow"
accent: cyan
flow: ['Authenticated webhook', 'Clean fields', 'Validate', 'Data Table', 'Telegram notice']
shots:
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-lead-intake-automation/main/screenshots/main-workflow.png, caption: "Main workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-lead-intake-automation/main/screenshots/error-workflow.png, caption: "Error workflow" }
  - { src: https://raw.githubusercontent.com/AmirHosseini-vel/n8n-lead-intake-automation/main/screenshots/test-form.png, caption: "Form-based test workflow" }
---
## Overview
An educational lead intake prototype for a simulated dental clinic, and the first stage of the series. It is not a CRM or a production patient management system.

## Problem and goal
The clinic receives inquiries that someone would otherwise review and forward by hand. The goal is to keep every submission organized and notify an administrator when a valid lead arrives.

## Solution
An n8n workflow receives each lead, normalizes and checks the fields, stores valid and invalid submissions, and sends a Telegram message for valid ones.

## Key features
- Webhook protected with header authentication
- Field trimming, lowercased email and digits-only phone numbers
- Separate error workflow for unhandled failures
- Form workflow for submitting test data

## Engineering decisions
- Invalid submissions are stored with a reason instead of being discarded.
- The free-text message is left out of Telegram notifications to limit the spread of sensitive details.
- The Telegram notification retries on failure.

## Limitations
Validation is basic, and there is no duplicate detection or rate limiting.
