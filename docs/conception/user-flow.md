# BorrowLoop user journeys

## 1. Find a tool

```mermaid
flowchart TD
    A[Open catalog] --> B[Search or filter]
    B --> C[View a listing]
    C --> D{Dates available?}
    D -- No --> E[Choose other dates or return to catalog]
    D -- Yes --> F[Propose pickup and return dates]
    F --> G[Submit request]
    G --> H[See Pending status]
```

The catalog supports text search and filters for category, condition, and availability. Availability shown is indicative; final validation happens on the server when the request is approved.

## 2. Respond to a request

```mermaid
flowchart TD
    A[Owner sees request in dashboard] --> B[Review tool and dates]
    B --> C{Approve?}
    C -- Decline --> D[Declined status]
    C -- Yes --> E{Overlap with approved loan?}
    E -- Yes --> F[Prevent approval and explain conflict]
    E -- No --> G[Approved status and dates reserved]
```

Pending requests do not block dates. Every approval attempt must recheck overlaps at the time of the action.

## 3. Return a tool

1. The owner opens the active loan.
2. They confirm the return and note the observed condition.
3. The loan is marked complete and remains in history.
4. If there is a problem, the owner can create a maintenance entry or review an issue report submitted by the borrower.

A loan whose planned return date has passed shows an “Overdue” indicator until the return is recorded. No fee or automatic escalation is triggered.

## 4. Report a problem

1. The borrower selects the tool associated with their loan.
2. They describe the problem and may attach a photo.
3. The report appears as open for the owner.
4. The owner dismisses it with a decision or converts it into an official maintenance entry.
5. The report retains its status and link to the tool.

## 5. Manage a listing

- The owner creates and edits only their own tools.
- A tool with no history can be permanently deleted.
- A tool with history must be archived to preserve records.
- Archiving is blocked during an active loan.
- An administrator can hide a listing but does not replace the owner in routine management.

## Statuses to make visible

`Pending`, `Approved`, `Declined`, `Cancelled`, `Completed`, `Overdue`, `Open`, `Resolved`, `Archived`, `Hidden`, and `Suspended`.
