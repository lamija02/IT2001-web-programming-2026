# AI Log

## Milestone 4

### Tools and tasks

- Tool: OpenAI Codex (GPT-6)
- Prompt summary: Work on Milestone 4 using the supplied requirements
- Result: Added JWT registration and login, administrator CRUD, and setup documentation.
- Tool: OpenAI Codex (GPT-6)
- Prompt summary: Restore the Milestone 1 category order, add books to the category shelves, expand the all-books catalogue, and make the README link open the current storefront.
- Result: Added 18 books and local covers so all 21 categories have at least two books, updated the database seed and migration, and refreshed the storefront cache version and README links. Verified 44 books, 21 categories, and all covers in XAMPP.

### Where the AI was wrong

- The first administrator order table attempted to render nested order items as flat fields and also included them when editing the order. Comparing its data with the service response exposed the mismatch; the table now shows order fields only, and order items are managed from their own section.
- The first browser check showed placeholder covers for the three added books because the page was using a cached copy of `app.js`. This was noticed visually by the student and fixed by versioning the script URL.
- The first cover URLs for books in the restored categories relied on Open Library, which returned HTTP 500 in the browser. A test ISBN also resolved to a different title's cover. Browser checks exposed both issues; the cover files are now local and the incorrect ISBN choice was replaced before adding the book.

## Milestone 5

### Tools and tasks

- Tool: OpenAI Codex (GPT-6)
- Prompt summary: Complete Milestone 5 using the supplied course materials and project requirements.
- Result: Reviewed frontend MVC and validation, added Docker and Render deployment configuration, and prepared database TLS support and deployment instructions.

### Where the AI was wrong

PHP syntax checks passed. The Docker build could not be verified locally because Docker was unavailable. Live deployment and database connectivity remain unverified.
