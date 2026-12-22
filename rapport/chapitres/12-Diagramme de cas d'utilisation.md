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
