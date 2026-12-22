# BorrowLoop

BorrowLoop is a campus-focused tool-sharing application built with Laravel. Members can list individual tools, borrow items from other members, and maintain a repair history for each tool.

The project is designed for a semester-scale final project, with several connected CRUD workflows and a distinctive maintenance and damage-reporting feature.

## Features

### Tool listings

- Create, view, update, and delete tool listings.
- Upload one optional photo per tool.
- Assign each tool a predefined category.
- Record the tool's name, description, and condition.
- Search listings and filter by category, condition, and date availability.
- Hard-delete a tool only when it has no history.
- Archive tools with preserved history.
- Prevent retirement while the tool has an active loan.
- Let admins hide inappropriate listings.

### Borrowing

- Request a tool for proposed pickup and return dates.
- Let the owner approve or decline each request.
- Prevent overlapping approved loans for the same tool.
- Allow pending requests to overlap while owners choose between them.
- Let borrowers cancel pending requests.
- Let owners mark approved loans as returned.
- Display an overdue flag after the approved return date passes.
- Keep declined, cancelled, and completed requests as historical records.

### Maintenance and damage reports

- Let owners create dated maintenance entries with:
  - maintenance type;
  - notes;
  - optional cost.
- Let borrowers submit damage or problem reports with a description and photo.
- Keep reports separate from official maintenance history until review.
- Let owners dismiss reports or convert them into maintenance entries.
- Record return condition changes alongside return history.

### Accounts and dashboards

- Open registration for campus users.
- Give every registered member access to their own tools and loans.
- Give admins account-suspension and listing-moderation permissions.
- Show pending requests, outgoing requests, active loans, and overdue loans.
- Use dashboard lists and statuses only; no email or push notifications are required.

## Roles

### Member

Every registered member can:

- create and manage their own tool listings;
- browse and search tools;
- request loans;
- cancel pending requests;
- report tool problems;
- view and manage their borrowing activity.

### Admin

Admins can:

- hide listings that violate community rules;
- suspend accounts.

Admins do not manage member tools, loans, or maintenance records during normal use.

## Main workflows

### List a tool

1. A member creates a listing with a name, description, category, condition, and optional photo.
2. The listing becomes visible in the catalog.
3. Members update or archive their own listings.
4. A listing with no history can be permanently deleted.

### Borrow a tool

1. A member selects an available tool.
2. The borrower submits proposed pickup and return dates.
3. The owner approves or declines the request.
4. Approval reserves the selected date range for the tool.
5. The borrower cancels the request if it is still pending.
6. The owner marks the tool returned and records its condition.

### Report and resolve damage

1. A borrower submits a text description and optional photo describing a problem.
2. The report remains open until the owner reviews it.
3. The owner dismisses the report or converts it into an official maintenance entry.

## Data model

The core entities are:

- **User**: account, role, and suspension status.
- **Category**: predefined tool category.
- **Tool**: a single physical item, its owner, category, condition, photo, and active or retired status.
- **LoanRequest**: borrower, tool, proposed dates, and request status.
- **MaintenanceEntry**: official date, type, notes, optional cost, and related tool.
- **IssueReport**: borrower-submitted description and photo, status, and review outcome.

The implementation should preserve request, maintenance, and issue history instead of deleting completed activity.

## Availability rules

- Pending requests do not reserve date ranges.
- An approved loan reserves the tool for its approved date range.
- Overlapping approved loans are not allowed.
- An overdue loan is marked from the approved return date until the owner records the return.
- Overdue status is informational only; fines and escalation are outside the first version.
- A tool cannot be archived or retired while it has an active approved loan.

## Planned technology

- Laravel
- PHP
- Relational database such as MySQL
- Laravel Blade or a Laravel-supported frontend
- Laravel authentication

The repository currently contains the project brief. Framework setup and implementation will be added in later development stages.

## Local setup

After the Laravel application has been scaffolded, the normal setup will be:

```bash
git clone <repository-url>
cd pfr_projet_fil_rouge
composer install
cp .env.example .env
php artisan key:generate
```

Configure the database in `.env`, then run:

```bash
php artisan migrate
npm install
npm run build
php artisan serve
```

Use Laravel seeders for demo categories and, where useful, a sample admin account. Do not commit real credentials or environment values.

## Project scope

This is intentionally limited to a solo, semester-scale implementation:

Included:

- CRUD for member-owned tool listings;
- approvals and loan date reservations;
- return and overdue workflows;
- maintenance history;
- damage reports;
- dashboards and status filtering;
- catalog search and filters;
- account suspension and listing moderation.

Not included in the first version:

- automated overdue penalties;
- email or push notifications;
- external campus identity integration;
- verified campus email requirements;
- recommendation systems;
- fines or automatic escalation.

## Repository file

- `BorrowLoop-conversation.md` contains the complete project-planning conversation.
