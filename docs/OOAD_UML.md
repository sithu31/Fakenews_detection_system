# OOAD: UML Diagrams for Fake News Detection System

## 1. Use Case Diagram
```mermaid
usecaseDiagram
    actor User as "Regular User"
    actor Analyst as "Fact Checker (Analyst)"
    actor Admin as "Administrator"

    package "Fake News Detection System" {
        usecase "Register & Login" as UC1
        usecase "Check News (Text/URL)" as UC2
        usecase "View Confidence Score" as UC3
        usecase "Report Fake News" as UC4
        usecase "Review Reported News" as UC5
        usecase "View Analytics Dashboard" as UC6
        usecase "Manage Users" as UC7
    }

    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4

    Analyst --> UC1
    Analyst --> UC2
    Analyst --> UC5

    Admin --> UC1
    Admin --> UC6
    Admin --> UC7
    Admin --> UC5
```

## 2. Class Diagram
```mermaid
classDiagram
    class User {
        +String id
        +String name
        +String email
        +String password
        +Role role
        +login()
        +register()
    }
    class Role {
        <<enumeration>>
        ADMIN
        USER
        ANALYST
    }
    class News {
        +String id
        +String title
        +String content
        +String sourceURL
        +String prediction
        +double confidenceScore
        +Date createdAt
        +checkCredibility()
    }
    class Report {
        +String id
        +String newsId
        +String userId
        +String reason
        +String status
        +approve()
        +reject()
    }
    class Source {
        +String id
        +String domain
        +String credibility
    }

    User "1" -- "*" Report : submits
    News "1" -- "*" Report : receives
    Source "1" -- "*" News : validates
```

## 3. Sequence Diagrams

### 3.1 Login Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend Service
    participant DB as MongoDB

    U->>F: Enter email & password
    F->>B: POST /api/auth/login
    B->>DB: findByEmail(email)
    DB-->>B: User details (hashed password)
    B->>B: Validate password
    B->>B: Generate JWT Token
    B-->>F: Return JWT Token
    F-->>U: Login Successful
```

### 3.2 News Detection Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend (Spring Boot)
    participant AI as AI Module (Python API)
    participant DB as MongoDB

    U->>F: Submit News Text
    F->>B: POST /api/news/check {content}
    B->>AI: POST /predict {text}
    AI->>AI: Vectorize (TF-IDF)
    AI->>AI: Predict (Logistic Regression)
    AI-->>B: Result {prediction, confidence}
    B->>DB: Save News Analysis Record
    DB-->>B: Acknowledgment
    B-->>F: Result (Fake/Real + Score)
    F-->>U: Display ResultCard
```
