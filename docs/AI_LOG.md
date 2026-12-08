# AI Log

## Milestone 4

### Tools and tasks

- Tool: OpenAI Codex (GPT-6)
- Prompt summary: Work on Milestone 4 using the supplied requirements
- Result: Added JWT registration and login, administrator CRUD, and setup documentation.

### Where the AI was wrong

- The first administrator order table attempted to render nested order items as flat fields and also included them when editing the order. Comparing its data with the service response exposed the mismatch; the table now shows order fields only, and order items are managed from their own section.
- The first browser check showed placeholder covers for the three added books because the page was using a cached copy of `app.js`. This was noticed visually by the student and fixed by versioning the script URL.
