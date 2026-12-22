# 3. Requirements specification

## 3.1 Objective

Develop a web application that lets a campus community list, find, and borrow individual tools while preserving their availability, condition, and maintenance information.

## 3.2 Actors

| Actor | Responsibilities |
|---|---|
| Visitor | Can register and view public information according to application rules. |
| Member owner | Manages their tools, decides requests, records returns, adds maintenance, and handles reports. |
| Borrowing member | Searches tools, proposes a period, cancels a still-pending request, and reports a problem. |
| Administrator | Hides a listing and suspends an account. |

## 3.3 Functional requirements

1. **Accounts:** open registration, sign-in, and role-based access.
2. **Tools:** create, view, and update listings, with one optional photo and a predefined category.
3. **Deletion:** permanently delete a tool only if it has no history; otherwise archive it.
4. **Catalog:** search and filter by category, condition, and availability for selected dates.
5. **Requests:** propose a pickup date and a return date.
6. **Decision:** the owner approves or declines a request.
7. **Conflicts:** prevent two approved loans for the same tool from overlapping.
8. **Cancellation:** allow the borrower to cancel only a pending request.
9. **Return:** the owner completes the loan and records the item’s condition.
10. **Overdue:** show an indicator after the planned return date until the return is recorded, with no fine or escalation.
11. **Maintenance:** store date, type, notes, and optional cost.
12. **Issue report:** the borrower can describe a problem and attach a photo; the owner dismisses it or converts it to maintenance.
13. **Moderation:** the administrator can hide listings and suspend accounts.
14. **Dashboards:** make relevant requests and statuses visible without external notifications.

## 3.4 Non-functional requirements

- Allow only actions permitted by role and resource ownership.
- Validate inputs, dates, and images on the server.
- Preserve histories and display explicit statuses.
- Provide a responsive interface that supports keyboard use and does not rely on color alone.
- Cover date rules, permissions, and state transitions with tests.
- Do not include secrets or real personal data in the repository.

## 3.5 Business rules

- One listing represents one physical tool.
- Pending requests may overlap; they do not reserve dates.
- Only approved loans reserve a period.
- Approval must check for conflicts again on the server.
- A tool with an active loan cannot be archived.
- An issue report does not automatically become official maintenance.
- Declined, cancelled, and completed requests remain in history.

## 3.6 Out of scope

Institutional email verification, SSO integration, email or push notifications, payments, late fees, reputation systems, recommendations, and automatic escalation.

## 3.7 Cross-cutting acceptance criteria

Every feature must be authorized on the server, validated, provide understandable user feedback, and be tested for its main and edge cases.
