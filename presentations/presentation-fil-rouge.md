---
marp: true
theme: default
size: 16:9
paginate: true
style: |
  section {
    font-family: "Aptos", "Segoe UI", sans-serif;
    background: #f8fafc;
    color: #172033;
    padding: 48px 64px;
  }
  h1, h2 {
    color: #243b6b;
  }
  h1 {
    font-size: 2.4em;
  }
  h2 {
    font-size: 1.8em;
    margin-bottom: 0.7em;
  }
  ul {
    font-size: 1.25em;
    line-height: 1.65;
  }
  section.title-slide {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    gap: 12px;
    padding: 32px 48px 40px;
  }
  section.title-slide .brand-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 28px;
    width: 100%;
    margin: 8px 0 18px;
  }
  section.title-slide .brand-row img {
    max-height: 88px;
    width: auto;
    object-fit: contain;
    filter: drop-shadow(0 3px 8px rgba(36, 59, 107, 0.12));
  }
  section.title-slide .brand-row strong {
    color: #243b6b;
    background: #ffffff;
    border: 1px solid #d5deed;
    border-radius: 8px;
    font-size: 1.2em;
    padding: 10px 20px;
  }
  section.image-only {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 24px;
  }
  section.image-only img {
    max-width: 96%;
    max-height: 58%;
    object-fit: contain;
  }
  section.image-only p,
  section.diagram-slide p {
    max-width: 90%;
    margin: 0.25em auto;
    font-size: 0.85em;
    line-height: 1.35;
    text-align: center;
  }
  section.image-only a,
  section.diagram-slide a {
    font-size: 0.75em;
    color: #52627d;
  }
  section.diagram-slide img {
    display: block;
    max-width: 90%;
    max-height: 330px;
    width: auto;
    margin: 0 auto;
    object-fit: contain;
  }
---

<!-- _class: title-slide -->

# Capstone Project Report

<div class="brand-row">
  <strong>OFPPT</strong>
  <strong>SOLICODE</strong>
</div>

## BorrowLoop · Campus Tool-Sharing Platform

Oussama Bekkali  
Supervisor: ES-Sarraj Fouad

---

## Acknowledgments

I would like to thank my supervisor, **ES-Sarraj Fouad**, for his guidance throughout this project.

I also thank **OFPPT** and **SOLICODE** for the training and resources provided.

---

## Introduction

**BorrowLoop** is a web application for sharing tools within a campus community.

- Find an available tool and request to borrow it.
- Keep dates, decisions, and returns clear.
- Preserve each tool's condition and maintenance history.

---

## Project Context

- Tools are often needed occasionally and remain unused the rest of the time.
- Informal lending can leave availability, agreed dates, and return condition unclear.
- The challenge is to simplify sharing while keeping owners in control of their property.

**Objective:** design a coherent first version as an individual semester project.

---

<!-- _class: image-only -->

## Work Methodology

---

<!-- _class: image-only -->

## Scrum

![BorrowLoop Scrum cycle](diagrams/scrum.svg)

This cycle turns a BorrowLoop backlog item into a small increment, reviews the journey with users, and uses feedback to reprioritize the backlog.

Mermaid source: [scrum.mmd](diagrams/scrum.mmd)

---

<!-- _class: image-only -->

## 2TUP Process

![BorrowLoop 2TUP process](diagrams/processus-2tup.svg)

The functional branch defines user roles and borrowing rules; the technical branch defines the Laravel, permissions, and MySQL foundation. Both converge in the BorrowLoop solution.

Mermaid source: [processus-2tup.mmd](diagrams/processus-2tup.mmd)

---

<!-- _class: image-only -->

## Design Thinking

![BorrowLoop Design Thinking cycle](diagrams/design-thinking.svg)

The process starts with borrowers and owners, defines the trust and availability problem, then prototypes and tests the catalog and loan journey.

Mermaid source: [design-thinking.mmd](diagrams/design-thinking.mmd)

---

## Project Plan

| Stage | Goal |
|---|---|
| Sprint 0 — Scoping | Vision, scope, assumptions, and backlog |
| Sprint 1 — Foundation and catalog | Authentication, roles, categories, and tools |
| Sprint 2 — Borrowing | Requests, decisions, date conflicts, and returns |
| Sprint 3 — History | Maintenance, issue reports, and archiving |
| Sprint 4 — Finalization | Search, dashboards, moderation, and accessibility |

*Indicative plan; dates have not been set.*

---

## Functional Scope

- **Visitor:** register and view public information.
- **Borrower:** search for a tool, propose dates, and report an issue.
- **Owner:** manage listings, decide on requests, record returns, and maintain tools.
- **Administrator:** moderate listings and suspend accounts.

---

## Empathy Map

**Hypothetical user:** a campus member who occasionally lends or borrows a tool.

- **Needs:** access to the right tool and clear availability.
- **Concerns:** reliability, tool condition, coordination, and returns.
- **Expected gains:** a clear decision, an organized loan, and a viewable history.

*These assumptions still need validation with representative users.*

---

## Problem Statement

> How might campus members find and share tools while keeping dates, responsibilities, and each loan's history clear?

The need goes beyond posting a listing: the system must build trust throughout the borrowing lifecycle.

---

## Ideation

The proposed solution combines:

- A searchable catalog with one listing per physical tool.
- A dated request that requires the owner's approval.
- An overlap check before a loan is approved.
- A recorded return and owner-managed maintenance history.
- Issue reports kept separate from official maintenance records.

---

<!-- _class: diagram-slide -->

## Use-Case Diagram

![BorrowLoop use-case diagram](diagrams/diagramme-cas-utilisation.svg)

The diagram maps each role to its responsibilities: borrowers request loans and report issues, owners approve requests and record returns, and administrators moderate the platform. A report only becomes maintenance if the owner chooses to convert it.

Mermaid source: [diagramme-cas-utilisation.mmd](diagrams/diagramme-cas-utilisation.mmd)

---

## Technology Stack

- **Backend** · PHP 8.2 · Laravel 12
- **Authorization** · Spatie Laravel Permission
- **Mobile** · NativePHP
- **Frontend** · Blade · Tailwind CSS · Alpine · Preline · Vite
- **Database** · MySQL
- **Diagrams** · Mermaid · PlantUML

---

## Architecture

![BorrowLoop application architecture](diagrams/architecture.svg)

Web and mobile clients connect to the Laravel application. Authentication and feature modules enforce the business rules and read or update shared MySQL data.

Mermaid source: [architecture.mmd](diagrams/architecture.mmd)

---

## Mockups

Priority screens to prototype:

- Catalog and search filters.
- Tool details and a dated request.
- Owner requests and tool history.

*Mockups and user testing remain to be completed; no test results are claimed here.*

---

<!-- _class: diagram-slide -->

## Class Diagram

![Proposed BorrowLoop class diagram](diagrams/diagramme-de-classes.svg)

The diagram shows the proposed data model: members own tools and make requests; tools have categories, loan records, maintenance, and issue reports. An issue report may become a maintenance entry. This is a design model, not a claim that these classes are already implemented.

Mermaid source: [diagramme-de-classes.mmd](diagrams/diagramme-de-classes.mmd)

---

## Implementation

The functional scope and business rules guide the planned implementation.

- One listing represents one physical tool.
- Only approved loans reserve dates; approved loans must not overlap.
- An issue report does not automatically become a maintenance record.
- A tool with history is archived rather than deleted.

*Implementation status, test results, and a demonstration should be added after they are available.*

---

## Conclusion

BorrowLoop aims to make tool sharing simpler and more reliable through clear requests, owner control, and preserved history.

**Next step:** validate user needs, then build and test the priority journeys.
