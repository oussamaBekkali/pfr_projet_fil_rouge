# Database relationships and cardinalities

This note describes the six core application tables. Laravel infrastructure tables
such as `cache`, `jobs`, and `migrations` are outside this domain model.

## Relationship diagram

```mermaid
erDiagram
    USERS ||--o{ TOOLS : owns
    CATEGORIES ||--o{ TOOLS : classifies
    TOOLS ||--o{ LOAN_REQUESTS : has
    USERS ||--o{ LOAN_REQUESTS : borrows
    TOOLS ||--o{ MAINTENANCE_ENTRIES : has
    TOOLS ||--o{ ISSUE_REPORTS : receives
    USERS ||--o{ ISSUE_REPORTS : reports
```

In Mermaid notation, `||` means exactly one and `o{` means zero or many. Read
each line from left to right: one parent may be related to zero or many child
rows; each child row must refer to exactly one parent for that relationship.

## Proposed table fields

| Table | Fields |
|---|---|
| `users` | `id`, `name`, `email` (unique), `password`, `role` (`member`/`admin`), `suspended_at` (nullable), `created_at`, `updated_at` |
| `categories` | `id`, `name` (unique), `created_at`, `updated_at` |
| `tools` | `id`, `owner_id` → `users.id`, `category_id` → `categories.id`, `name`, `description`, `condition`, `photo_path` (nullable), `status` (`listed`/`hidden`/`archived`), `created_at`, `updated_at` |
| `loan_requests` | `id`, `tool_id` → `tools.id`, `borrower_id` → `users.id`, `pickup_date`, `return_date`, `status` (`pending`/`approved`/`rejected`/`cancelled`/`returned`), `returned_at` (nullable), `created_at`, `updated_at` |
| `maintenance_entries` | `id`, `tool_id` → `tools.id`, `date`, `type`, `notes`, `cost` (nullable decimal), `created_at`, `updated_at` |
| `issue_reports` | `id`, `tool_id` → `tools.id`, `reporter_id` → `users.id`, `description`, `photo_path` (nullable), `status` (`open`/`resolved`/`dismissed`), `resolution` (nullable), `created_at`, `updated_at` |

The status values above are initial proposals and should be confirmed against
the application's workflows before migrations are created. Store uploaded
images in file storage and keep only their paths in `photo_path`.

## Relationships

| Parent | Child | Cardinality | Foreign key | Meaning |
|---|---|---|---|---|
| `users` | `tools` | One user to zero or many tools | `tools.owner_id` | A tool has one owner; a user may own no tools or many. |
| `categories` | `tools` | One category to zero or many tools | `tools.category_id` | A tool belongs to one category; a category may contain no tools or many. |
| `tools` | `loan_requests` | One tool to zero or many requests | `loan_requests.tool_id` | A request is for one tool; a tool can have a history of requests. |
| `users` | `loan_requests` | One user to zero or many requests | `loan_requests.borrower_id` | A request has one borrower; a user may make no requests or many. |
| `tools` | `maintenance_entries` | One tool to zero or many entries | `maintenance_entries.tool_id` | A maintenance entry records work on one tool. |
| `tools` | `issue_reports` | One tool to zero or many reports | `issue_reports.tool_id` | An issue report concerns one tool. |
| `users` | `issue_reports` | One user to zero or many reports | `issue_reports.reporter_id` | A report has one reporter; a user may submit no reports or many. |

## Foreign-key and history rules

- Each listed foreign key is required: child rows cannot exist without their
  referenced parent.
- Do not duplicate the tool owner on `loan_requests`; obtain it through
  `loan_requests.tool_id` → `tools.owner_id`.
- Keep request, maintenance, and issue history. Restrict hard deletion of users
  or tools when related history exists. Archive tools with history instead of
  deleting them.
- A category should not be hard-deleted while tools reference it; reassign those
  tools or retain the category.
- There are no many-to-many relationships in this model, so no junction table is
  needed. Roles remain on `users`, and image files remain in storage with their
  paths in the relevant row.
- Enforce date validity and prevent overlapping approved loan periods for the
  same tool in server-side business rules, in addition to the foreign keys.

The proposed required `tools.category_id` means every tool must have a category.
If uncategorized tools are allowed, make that foreign key nullable and update
the relationship description accordingly.
