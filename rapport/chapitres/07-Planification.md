# 7. Planning

## 7.1 Proposed breakdown

The plan below is relative and has no fixed dates. It is detailed in `../../sprints/sprints.md`.

| Stage | Intended outcome |
|---|---|
| Sprint 0 — Scoping | Vision, scope, assumptions, initial architecture, and backlog. |
| Sprint 1 — Foundation and catalog | Authentication, roles, categories, and tool listings. |
| Sprint 2 — Borrowing | Requests, decisions, date conflicts, pending cancellation, and returns. |
| Sprint 3 — History | Maintenance, issue reports, archiving, and overdue status. |
| Sprint 4 — Finalization | Search, filters, dashboards, moderation, accessibility, and demo. |

## 7.2 Dependencies

Borrowing requests depend on accounts and tools. Overlap checks depend on the loan model. Issue reports and maintenance depend on a tool and its owner. Dashboards aggregate data from these modules.

## 7.3 Tracking

The actual calendar, durations, workload, and owners remain to be established according to course requirements. Do not invent dates. At each review, reassess priorities, risks, and unfinished work.

## 7.4 Planning risks

- Not enough development time for every feature: protect P0 journeys and defer P2 items.
- Complexity of date conflicts: test the rule as soon as the borrowing lifecycle is developed.
- Late discovery of setup problems: confirm the environment and commands early.
- Late user feedback: schedule a test of the basic journeys early.
