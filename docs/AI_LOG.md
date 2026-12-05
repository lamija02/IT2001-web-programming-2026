# AI Log

## Milestone 3

### Tools and tasks

- Prompt summary: use only the supplied documents and the linked project as a reference; implement only an initial part of Milestone 3
- Student added a shared service base, HTTP exceptions, validation helpers and category rules with the DAO queries those rules need. This work is local and awaits Codex review.

### Where the AI was wrong

1. The initial branch plan used the existing `milestone2` branch as the base. GitHub showed it was six commits behind `main`, so the local `milestone3` branch was created from the current `main`. The remote branch was left unchanged.
2. OrderService initially used the required-field validator for an array of order items, and transaction handling was initially placed in OrderDao. Student's review identified both issues; array validation was handled in the service, and transaction handling was moved to OrderService.

## Milestone 4

### Tools and tasks

- Tool and task: OpenAI Codex (GPT-6) assisted with Milestone 4 implementation.
- Prompt summary: Complete Milestone 4 using the supplied labs, requirements, completed milestones, and colleague project.
- Result: Added JWT registration and login, role and ownership checks, request and error middleware and logs, API-connected frontend flows, administrator CRUD, OpenAPI updates, and migration and setup documentation. The student approved this entry without edits.

### Where the AI was wrong

- The first frontend route parser did not handle a category query in the hash, so filtered category links returned to the home page. This was found while reviewing navigation and fixed by parsing both slash and query separators.
- The first administrator order table attempted to render nested order items as flat fields and also included them when editing the order. Comparing its data with the service response exposed the mismatch; the table now shows order fields only, and order items are managed from their own section.
