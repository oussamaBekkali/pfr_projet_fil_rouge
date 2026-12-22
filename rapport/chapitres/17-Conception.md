# 17. Design

## 17.1 Application architecture

The solution is planned as a Laravel web application organized around routes, controllers, Eloquent models, views, and media storage. The detailed architecture and principles are described in [`../../docs/architecture/README.md`](../../docs/architecture/README.md).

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

The main journeys are detailed in [`../../docs/conception/user-flow.md`](../../docs/conception/user-flow.md). The proposed UI kit prioritizes status readability, consistent forms, and accessibility.

## 17.5 Status

This section describes the planned design. Final choices must be adjusted to the actual Laravel implementation and documented after technical validation.
