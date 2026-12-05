# OnlineBookstore ERD


This schema is implemented in `database/online_bookstore.sql`. Milestone 4 adds password hashes and roles to user accounts.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    BOOKS ||--o{ ORDER_ITEMS : appears_in
    CATEGORIES ||--o{ BOOKS : groups

    USERS {
        int user_id PK
        varchar full_name
        varchar email UK
        varchar password_hash
        varchar role
        timestamp created_at
    }
    BOOKS {
        int book_id PK
        varchar title
        varchar author
        text description
        decimal price
        decimal rating
        int category_id FK
    }
    CATEGORIES {
        int category_id PK
        varchar name UK
        varchar description
    }
    ORDERS {
        int order_id PK
        int user_id FK
        varchar status
        datetime ordered_at
    }
    ORDER_ITEMS {
        int order_item_id PK
        int order_id FK
        int book_id FK
        int quantity
        decimal unit_price
    }
```

The five entities are Users, Books, Categories, Orders, and OrderItems. A user may place zero or more orders, and each order belongs to one user. Every placed order contains one or more order items; each item belongs to one order and refers to one book. A book may appear in zero or more order items. A category may group zero or more books, and each book belongs to one category. Foreign keys connect each dependent table to its parent. The `order_items` table stores the purchase price for each book in an order. A book rating, when present, must be from 0 to 5, and an order item quantity must be at least 1.

The `password_hash` column stores a PHP password hash rather than the original password. The `role` column is either `customer` or `admin`; registration creates customer accounts, and only administrators can change roles.

The one-or-more rule describes a valid placed order. The foreign key in `order_items` ensures each item belongs to an order, but does not by itself prevent an empty row in `orders`. Order creation must require at least one item.
