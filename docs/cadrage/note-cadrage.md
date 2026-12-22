# Project brief — BorrowLoop

## Context

BorrowLoop is a campus-focused tool-sharing application. The project aims to demonstrate useful CRUD operations in a realistic context, with a maintenance history for each tool that distinguishes it from a simple catalog.

## Problem

Informal lending makes it difficult to track availability, agreed dates, an item’s condition, and repairs. Members need a shared space where owners retain control of loans and the history of their items.

## Vision

Enable campus members to lend and borrow individual tools in a clear, responsible, and traceable way.

## Objectives

- Provide CRUD management for tool listings owned by members.
- Allow users to search and filter tools.
- Manage borrowing requests that require owner approval.
- Prevent overlaps between approved loans.
- Preserve a maintenance history for each tool.
- Let borrowers report a problem and owners handle it.
- Provide limited administrative moderation for listings and accounts.

## First-version scope

**Included:** open registration, member/admin roles, tools with one optional photo, predefined categories, dated requests, approval/decline, cancellation of a pending request, return, overdue indicator, issue reports, maintenance, dashboard, search and filters, listing hiding, and account suspension.

**Excluded:** institutional identity verification, email or push notifications, late penalties, recommendations, payments, and automatic escalation.

## Users and responsibilities

- **Member owner:** manages listings, decides requests, records returns, maintains history, and handles reports for their tools.
- **Borrowing member:** browses the catalog, proposes dates, cancels a still-pending request, and reports problems.
- **Administrator:** hides inappropriate listings and suspends accounts; does not manage routine loans.

## Constraints and assumptions

- A solo, semester-scale web application built with Laravel.
- Important decisions and dates are stored to preserve histories.
- The community is campus-focused, but registration remains open.
- Personas and needs in this brief are assumptions until validated with users.

## Success criteria

1. A member can manage a listing and delete it only when no history exists.
2. An owner cannot approve a request that overlaps an already approved loan.
3. Requests, returns, issue reports, and maintenance entries remain available after resolution.
4. Access controls prevent members from changing another member’s tools or requests.
5. The main business rules are covered by automated tests before delivery.

## Main risks

| Risk | Planned response |
|---|---|
| Scope becomes too large | Prioritize the catalog and borrowing lifecycle before secondary features. |
| Date conflicts | Validate overlaps on the server when a request is approved. |
| History is lost | Archive tools with activity and retain closed requests. |
| Photo misuse | Restrict uploaded file type and size, and control access. |
| Needs are not validated | Test the journeys with campus members and revise assumptions. |

## Governance

The project is developed individually. The project owner makes scope decisions; instructor and user feedback inform backlog revisions. Dates, deliverables, and test results will be entered as they become known rather than fabricated after the fact.
