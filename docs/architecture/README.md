# BorrowLoop architecture

## Overview

BorrowLoop is planned as a Laravel web monolith. Web routes receive requests, controllers coordinate use cases, Eloquent models represent persisted data, and Blade views present screens. A relational database stores accounts, tools, requests, maintenance entries, and issue reports.

```mermaid
flowchart LR
    Member --> Interface[Web interface]
    Admin[Administrator] --> Interface
    Interface --> Routes[Laravel routes]
    Routes --> Controllers[Controllers]
    Controllers --> Rules[Validation and business rules]
    Rules --> Models[Eloquent models]
    Models --> DB[(Relational database)]
    Interface --> Storage[Private/public image storage]
```

## Design principles

- A tool represents one physical item and belongs to one member.
- Loans, issue reports, and maintenance entries are linked to a tool to preserve its history.
- Approval and date-overlap logic is enforced on the server, not only in the interface.
- Permissions are checked for every action: owner, borrower, or administrator as appropriate.
- Tools can be permanently deleted only when they have no history; otherwise, they are archived.
- Uploaded files are validated and stored by the application, with access appropriate to their visibility.

## Functional modules

| Module | Main responsibilities |
|---|---|
| Accounts | Open registration, authentication, member/admin roles, and suspension. |
| Catalog | Tool creation and management, categories, search, and filters. |
| Borrowing | Dated requests, owner decisions, date reservations, returns, and overdue status. |
| Maintenance | Official dated history, type, notes, and optional cost. |
| Issue reports | Description and photo, owner review, dismissal, or conversion to maintenance. |
| Moderation | Listing hiding and account suspension by an administrator. |

## Planned entities and relationships

- A `User` owns multiple `Tool` records and can borrow through multiple `LoanRequest` records.
- A `Category` groups multiple `Tool` records.
- A `Tool` has multiple requests, maintenance entries, and issue reports.
- A `LoanRequest` links a tool to a borrower and keeps proposed dates, status, and actual dates.
- An `IssueReport` is created by a borrower and can be resolved by the owner.

## Rules to preserve

1. Only one approved loan can occupy a given date range for a tool.
2. Pending requests do not reserve dates.
3. A loan becomes overdue after its planned return date until the return is recorded.
4. A tool cannot be archived while an approved loan is active.
5. An issue report enters the official history only after the owner’s decision.

## Future decisions

This is an initial architecture outline. Detailed choices (Laravel version, SQL engine, controller organization, and storage strategy) must be confirmed in `../cadrage/stack-technique.md` before implementation.
