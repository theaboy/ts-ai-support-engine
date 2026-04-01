# AI Support Inbox API

A TypeScript backend API that simulates a conversational support system.

## Features

- Message classification (category, priority, sentiment)
- Confidence scoring
- Decision engine (respond, clarify, escalate)
- Suggested reply generation
- Clean architecture with routes and services

## Tech Stack

- Node.js
- Express
- TypeScript

## Example

POST /message

```json
{
  "message": "I can't access my account"
}
