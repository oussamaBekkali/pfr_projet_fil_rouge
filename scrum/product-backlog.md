# Product backlog — BorrowLoop

This is an initial backlog. Relative priorities may change after validation with the instructor and users. `P0` is essential, `P1` is important value, and `P2` can wait.

| ID | Priority | Item | Acceptance criteria |
|---|---:|---|---|
| BL-01 | P0 | Register and sign in | A visitor can create an account and sign in; input errors are clearly displayed. |
| BL-02 | P0 | Create a tool listing | A signed-in member can create a tool with name, description, category, and condition; a photo is optional. |
| BL-03 | P0 | Browse the catalog | A member can view visible listings and open a tool’s details. |
| BL-04 | P0 | Edit owned tools | The owner can edit their listings; another member cannot. |
| BL-05 | P0 | Request a loan | A member can submit valid pickup and return dates. |
| BL-06 | P0 | Decide on a request | The owner can approve or decline a pending request. |
| BL-07 | P0 | Prevent overlapping loans | The server blocks approval that overlaps another approved loan for the same tool. |
| BL-08 | P0 | Cancel a request | The borrower can cancel a pending request, but not one already approved. |
| BL-09 | P0 | Record a return | The owner can complete the loan and note the item’s condition. |
| BL-10 | P1 | Show overdue loans | An unreturned loan is marked overdue after its planned return date, without automatic penalties. |
| BL-11 | P1 | Add official maintenance | The owner adds a date, type, notes, and optional cost to the history. |
| BL-12 | P1 | Report an issue | The borrower describes a problem and may attach a photo. |
| BL-13 | P1 | Resolve an issue report | The owner dismisses a report or converts it into official maintenance. |
| BL-14 | P1 | Search and filter | The catalog supports text search, category, condition, and date availability. |
| BL-15 | P1 | Archive or delete a tool | Without history, a tool can be deleted; with history, it can be archived unless a loan is active. |
| BL-16 | P1 | Member dashboard | The member sees their requests, loans, and pending actions. |
| BL-17 | P2 | Moderate listings | An administrator can hide a listing and restore its visibility according to defined rules. |
| BL-18 | P2 | Suspend an account | An administrator can suspend an account; suspended accounts cannot perform protected actions. |
| BL-19 | P2 | Improve accessibility | Main journeys are keyboard-usable and statuses do not rely on color alone. |
| BL-20 | P2 | Prepare a demo | Non-sensitive demo data illustrates the main journeys. |

## Definition of done

An item is done when its behavior is implemented, server-side permissions and validation are checked, relevant tests pass, the interface shows useful errors and statuses, and documentation is updated. Undeveloped work remains marked as planned.

## Suggested order

1. Authentication and roles.
2. Catalog, categories, and listing management.
3. Requests, approvals, date conflicts, and returns.
4. Maintenance and issue reports.
5. Dashboard, filters, and administrative features.
6. Accessibility, cross-cutting tests, and demo preparation.
