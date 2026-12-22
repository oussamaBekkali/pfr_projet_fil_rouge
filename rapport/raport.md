# Acknowledgements

> Personalize this section before the final submission. Keep only people and organizations that actually contributed to the project.

I would like to thank **[supervisor’s name]** for their guidance and feedback throughout this project. I would also like to thank **[people or group who took part in discussions or tests]** for their time and comments, which will help improve BorrowLoop.

Finally, I would like to thank **[institution or program, if relevant]** for providing the academic setting in which this project was completed.

*Replace bracketed text and confirm each acknowledgement before publication.*

---

# 1. Introduction

Sharing items can meet occasional needs without requiring everyone to buy and store the same equipment. On a campus, students and staff may own tools that are rarely used and, at other times, need a tool for a project or practical task.

BorrowLoop is a web application for sharing tools within this community. It lets members list individual tools, request to borrow them for a given period, and track decisions and returns. Its distinguishing focus is a maintenance history for each tool. A borrower can report an issue, but the owner remains responsible for deciding whether to add work to the official history.

This report presents the product scope, intended needs, journeys, proposed design, and development approach. At this stage, the profiles and needs described are hypotheses to validate. Implementation, testing, and user-feedback results will be added when they have actually been obtained.

## Project objective

Design and build a coherent first version of BorrowLoop as an individual semester project, demonstrating CRUD operations and business rules around loans and item history.

## Report structure

The following chapters describe the context and requirements, work methodology, discovery of the need, design choices, and finally the implementation status and interfaces.

---

# 2. Project context

## 2.1 General context

Tools are often needed for a limited time. Individual purchase can be expensive and leads to items being kept unused afterwards. In a campus community, sharing between members is one way to pool these resources.

Informal lending can lack visibility: is the item available, what dates were agreed, who is expected to return it, and in what condition? Without an organized record, maintenance information and reported incidents may also be lost.

## 2.2 Project context

BorrowLoop is a Laravel capstone project with an individual, semester-scale scope. The intended community is a campus, but registration is open and does not depend on integration with an institutional identity system.

## 2.3 Challenge

The system must balance simple access to equipment with the owner’s control over their property. It must make request states clear, prevent incompatible reservations, and preserve useful history without treating every reported incident as a confirmed repair.

## 2.4 Scope

The first version aims to provide a catalog, dated requests, owner decisions, returns, maintenance, issue reports, dashboards, and basic administrative moderation. External notifications, payments, penalties, and recommendations are out of scope.

## 2.5 Assumptions and limitations

The need has not yet been confirmed through a documented user study. The profiles in this report are design hypotheses. The project is limited to a web application and journeys that can be delivered within the available time; exact technical choices still need confirmation from the repository scaffold.

---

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

---

# 4. Work methodology

## 4.1 Approach

The project is organized iteratively, with a prioritized backlog and small feature increments. This approach aims to deliver essential journeys first, then add trust and moderation features.

## 4.2 Proposed workflow

1. Clarify the need and acceptance criteria.
2. Select a small set of high-priority items.
3. Design the journey and required data.
4. Implement the feature and its permission checks.
5. Test business rules and the interface journey.
6. Present the increment, collect feedback, and update the backlog.

## 4.3 Work management

The backlog is maintained in `../scrum/product-backlog.md`. The indicative sprint plan is in `../sprints/sprints.md`. Reviews and retrospectives should be completed after they occur; their templates are not evidence that an event took place.

## 4.4 Quality

Quality should be checked with automated tests, manual role and state-transition checks, and usability sessions. A feature is considered done only after its server-side behavior and visible interface feedback have been verified.

## 4.5 Traceability

Scope decisions, actual feedback, test results, and significant changes should be recorded with their date and context. Unverified assumptions must remain identified as such.

---

# 5. Scrum methodology

## 5.1 Applied principles

The work draws on Scrum to organize progress around sprint goals and maintain an ordered backlog. Since this is an individual project, development and tracking responsibilities are held by one person; feedback from the supervisor and users contributes to product inspection.

## 5.2 Artifacts

- **Product vision:** `../docs/produit/vision-produit.md`.
- **Product backlog:** `../scrum/product-backlog.md`.
- **Sprint plan:** `../sprints/sprints.md`.
- **Increment:** a runnable and verifiable version produced at the end of a sprint.

## 5.3 Events adapted to the project

- **Planning:** choose a goal and feasible backlog items.
- **Regular follow-up:** review progress and blockers.
- **Review:** demonstrate the increment and collect feedback.
- **Retrospective:** identify one or two concrete improvements for the next sprint.

The actual frequency and dates will be set according to the project calendar.

## 5.4 Backlog management

Items are written as user capabilities and associated with acceptance criteria. Priorities first favor the catalog and borrowing lifecycle, then history, issue reports, dashboards, and moderation.

## 5.5 Limitations

This section describes the planned methodology. Meeting records must be completed with events that actually took place, their participants, and actual decisions.

---

# 6. Design thinking approach

## 6.1 Intent

The design approach starts from potential difficulties with informal lending: discovering tools, clarifying dates, tracking returns, and preserving reliable records of item condition.

## 6.2 Empathy — hypotheses

The intended users are occasional borrowers, tool owners, and community administrators. Their assumed needs are detailed in `../docs/analyse/empathie.md` and `../docs/analyse/personas.md`. These profiles are not presented as completed interviews.

## 6.3 Problem definition

Campus members need a simple way to find and share tools while clarifying dates, responsibilities, and history. The central problem is therefore not just publishing a listing, but building trust throughout the borrowing lifecycle.

## 6.4 Ideation

The selected solution combines a filtered catalog, owner approval, overlap checks, recorded returns, and a maintenance history. Borrowers can submit issue reports without directly changing the official record.

## 6.5 Prototyping

The written journeys and UI kit provide a basis for mockups. The first screens to prototype are the catalog, tool details, dated request, owner request list, and history page.

## 6.6 Testing and iteration

Plan tests with campus members when the prototype or application is available. Ask them to complete representative tasks, observe difficulties, and record resulting changes. Add participants, protocol, results, and limitations here after actual tests.

---

# 7. Planning

## 7.1 Proposed breakdown

The plan below is relative and has no fixed dates. It is detailed in `../sprints/sprints.md`.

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

---

# 9. Empathy map

The detailed map is maintained in [`../docs/analyse/empathie.md`](../docs/analyse/empathie.md). It describes a campus member who may lend or borrow a tool.

## Summary

- **Thinks and feels:** wants to borrow instead of making an unnecessary purchase, but is concerned about reliability and condition.
- **Sees:** unused tools and scattered lending arrangements.
- **Hears:** recommendations and mixed lending experiences.
- **Says and does:** searches, compares dates, and asks questions before committing.
- **Pain points:** uncertain availability, coordination, returns, and reporting damage.
- **Desired gains:** access to a suitable tool, a clear decision, and a consultable history.

This summary remains a design hypothesis to validate with people representative of the campus community.

---

# 10. Problem definition

## Problem statement

Campus community members need a reliable way to share tools used occasionally because informal arrangements do not always make availability, agreed dates, item condition, and maintenance actions visible.

## Design question

**How might we help members find and share tools while clarifying decisions, dates, and responsibilities, and preserving each item’s history?**

## Related functional needs

- A catalog that helps users discover a tool and its condition.
- Dates proposed by the borrower and decided by the owner.
- A rule that prevents incompatible approved reservations.
- Explicit return and overdue tracking.
- An official history maintained by the owner.
- A separate reporting mechanism that lets borrowers raise a problem.

## Limits of this definition

The problem is defined from initial scoping, not from a completed field study. Further validation must check whether these difficulties matter to the targeted students and staff.

---

# 11. Ideation

## Ideas considered

Based on the defined problem, possible features included:

- a tool catalog and filters;
- a loan workflow with proposed dates;
- a reservation calendar;
- a maintenance history for each item;
- damage reports;
- a penalty or reputation system;
- external notifications and recommendations.

## Selected solution

The first version combines a catalog with owner-approved requests, overlap checks, recorded returns, and maintenance history. Borrowers submit issue reports, which owners review.

## Rationale

This solution addresses the actual sharing lifecycle while keeping the scope suitable for an individual project. Maintenance history is the distinguishing feature; costly or less essential features (penalties, recommendations, external notifications) are deferred.

## Scope decisions

- One tool per listing.
- One optional listing photo and an optional issue-report photo.
- Predefined categories.
- Open registration without institutional verification.
- Permanent deletion only without history; archive otherwise.
- Retain closed requests.

## Next step

Test the journeys with users, collect their preferences, and update the backlog if assumptions are disproved.

---

# 12. Use-case diagram

The diagram presents the planned interactions. Detailed permissions are described in the requirements specification.

```mermaid
flowchart LR
    M[Member]
    O[Owner]
    A[Administrator]
    UC1((Browse and filter tools))
    UC2((Create or edit owned tools))
    UC3((Request a loan))
    UC4((Cancel a pending request))
    UC5((Approve or decline a request))
    UC6((Record a return))
    UC7((View maintenance history))
    UC8((Create a maintenance entry))
    UC9((Report a problem))
    UC10((Resolve an issue report))
    UC11((Archive or delete a tool))
    UC12((Hide a listing))
    UC13((Suspend an account))
    M --> UC1
    M --> UC3
    M --> UC4
    M --> UC7
    M --> UC9
    O --> UC2
    O --> UC5
    O --> UC6
    O --> UC8
    O --> UC10
    O --> UC11
    O --> UC1
    A --> UC12
    A --> UC13
```

## Notes

- An owner is a member who owns the relevant tool.
- The administrator retains moderation responsibilities and does not manage routine loans.
- Loan requests are subject to date and approval rules.
- Issue reporting is distinct from official maintenance creation.

---

# 17. Design

## 17.1 Application architecture

The solution is planned as a Laravel web application organized around routes, controllers, Eloquent models, views, and media storage. The detailed architecture and principles are described in [`../docs/architecture/README.md`](../docs/architecture/README.md).

## 17.2 Main data

The planned entities are `User`, `Category`, `Tool`, `LoanRequest`, `MaintenanceEntry`, and `IssueReport`. A tool belongs to an owner and retains its requests, maintenance, and issue reports. Requests preserve their statuses and dates to maintain history.

## 17.3 Design rules

- Check permissions for every resource on the server.
- Check date overlaps when the owner approves a request.
- Keep pending requests non-blocking.
- Distinguish a reported issue from a confirmed intervention.
- Preserve historical data through archiving instead of deletion.
- Validate uploaded files and avoid exposing them without appropriate controls.

## 17.4 Journeys and interface

The main journeys are detailed in [`../docs/conception/user-flow.md`](../docs/conception/user-flow.md). The proposed UI kit prioritizes status readability, consistent forms, and accessibility.

## 17.5 Status

This section describes the planned design. Final choices must be adjusted to the actual Laravel implementation and documented after technical validation.

---

# 18. Class diagram

The diagram represents the proposed domain model. It does not replace the final migration schema.

```mermaid
classDiagram
    class User {
      +id
      +name
      +email
      +role
      +suspendedAt
    }
    class Category {
      +id
      +name
    }
    class Tool {
      +id
      +ownerId
      +categoryId
      +name
      +description
      +condition
      +photoPath
      +status
    }
    class LoanRequest {
      +id
      +toolId
      +borrowerId
      +pickupDate
      +returnDate
      +status
      +returnedAt
    }
    class MaintenanceEntry {
      +id
      +toolId
      +date
      +type
      +notes
      +cost
    }
    class IssueReport {
      +id
      +toolId
      +reporterId
      +description
      +photoPath
      +status
      +resolution
    }
    User "1" --> "0..*" Tool : owns
    Category "1" --> "0..*" Tool : categorizes
    Tool "1" --> "0..*" LoanRequest : has history
    User "1" --> "0..*" LoanRequest : borrows
    Tool "1" --> "0..*" MaintenanceEntry : has maintenance
    Tool "1" --> "0..*" IssueReport : receives
    User "1" --> "0..*" IssueReport : reports
```

## Constraints to implement

- Return dates must be later than pickup dates.
- Request statuses follow allowed transitions.
- Dates for a newly approved request do not overlap any other active approved request for the same tool.
- Foreign keys and deletion strategies preserve history.
- Roles and ownership cannot be changed through unauthorized form data.

Exact types, SQL constraints, and Eloquent associations will be confirmed when migrations are created.

---

# 19. Mockups

Visual mockups are not yet attached. This section defines the screens to create from the journeys and UI kit; it should be completed with screenshots or links to prototypes that have actually been made.

## Priority screens

### Catalog

- Search bar.
- Category, condition, and requested-period filters.
- Tool cards showing name, image, category, and availability.
- Empty, error, and loading states.

### Tool details

- Photo, description, condition, and category.
- Accessible maintenance history.
- Indicative availability.
- Request form with proposed dates.
- Archived or hidden status that prevents booking.

### Dashboard

- Requests received for the member’s tools.
- Requests sent and their decisions.
- Active, overdue, and completed loans.
- Links to next available actions.

### Tool management

- Create and edit form.
- Maintenance history and issue reports.
- Return action with condition entry.
- Delete or archive action depending on history and active-loan status.

## Validation principles

Mockups should be tested on phones and desktops, with keyboard navigation and status labels that do not depend on color. Add mockup images to the dedicated folder when they exist.

---

# 20. Implementation

## 20.1 Current status

The repository contains a project structure and scoping documents. The structure alone does not mean that application features have been implemented. As of this version of the report, no application development or test results are recorded here.

## 20.2 Planned implementation approach

1. Confirm the Laravel environment and startup commands.
2. Set up accounts, roles, and categories.
3. Develop tool CRUD and ownership permissions.
4. Develop request, approval, overlap-check, and return workflows.
5. Add maintenance, issue reports, and their resolution.
6. Add filters, dashboards, and moderation features.
7. Complete tests, accessibility, upload validation, and demo preparation.

## 20.3 Results to document

For each increment, record features actually delivered, migrations created, tests run and their outcomes, issues encountered, and decisions made. Do not include metrics or screenshots that do not match a verified version.

## 20.4 Essential checks

- Permissions tested for owner, borrower, and administrator.
- Date conflicts tested on the server, including concurrent approval attempts if supported.
- Deletion and archiving tested with and without history.
- Invalid uploads rejected.
- History preserved when loans are completed or tools archived.

---

# 21. Interfaces

The final interfaces will be described after implementation. This section is a list of expected views, not an inventory of screens already delivered.

## Planned views

| View | Purpose |
|---|---|
| Sign-in / registration | Allow account access or account creation. |
| Catalog | Search and filter visible tools. |
| Tool details | View description, condition, maintenance, and propose dates. |
| Member dashboard | Track incoming/outgoing requests and active loans. |
| Tool form | Create or edit an owned listing. |
| Request decision | Approve or decline a pending request. |
| Return | Mark an item returned and record its condition. |
| Maintenance | Add and view official interventions. |
| Issue report | Describe a problem and optionally attach a photo. |
| Moderation | Hide a listing or suspend an account; administrator only. |

## Shared requirements

- Consistent navigation and visible feedback after each action.
- Form labels associated with their fields.
- Validation errors near the relevant field.
- Confirmation before irreversible actions.
- Explicit text statuses announced to assistive technologies.
- Responsive layout and complete keyboard navigation.

## Screenshots to add

Add actual screenshots once the application has been implemented and run. Use demo data only, without real contact details or personal information.

---

# 23. Conclusion

BorrowLoop treats tool sharing as a complete lifecycle rather than just a list of postings. The initial scope combines discovery, dated requests, owner decisions, returns, and maintenance history. Separating an issue report from an official repair lets borrowers report observations without giving them control of an item’s official record.

The first version prioritizes features that support trust: overlap checks, preserved history, archiving of used tools, and role-based permissions. Late penalties, external notifications, and recommendations were excluded to keep the project feasible for an individual semester project.

The current documents describe a design and its assumptions, not completed implementation results. Next steps are to validate needs with campus members, confirm the technical environment, build the priority journeys, and document actual tests and feedback.

Ultimately, the project should be evaluated by whether members understand statuses, can complete key tasks without assistance, and trust the condition and maintenance information.
