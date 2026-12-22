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
