# OnlineBookstore

OnlineBookstore is a single-page bookstore application. The frontend loads its catalogue and account data from a PHP REST API backed by MySQL.

## Project structure

- `frontend/` contains the HTML, CSS, JavaScript and book cover assets.
- `backend/` contains the FlightPHP API, services, DAOs and OpenAPI documentation.
- `database/online_bookstore.sql` creates and seeds the MySQL database.

The database has five entities: users, books, categories, orders and order items. A category can contain many books, and each book belongs to one category. A user can place many orders; each order belongs to one user and contains one or more order items. Each order item refers to one book, and a book can appear in many orders through order items. The order service stores each item's unit price from the current book price and saves the order and its items in one transaction.

## Run locally

1. Use the `milestone4` branch in XAMPP's `htdocs` folder. If the project is already cloned there, open PowerShell in the project folder and run:

   ```sh
   git fetch origin
   git switch milestone4
   git pull origin milestone4
   ```

   Then start Apache and MySQL. The API documentation link below is available only from this branch.
2. For a new database, import `database/online_bookstore.sql` with phpMyAdmin. If continuing an existing Milestone 3 database, run `database/migrations/004_authentication.sql` and `database/migrations/005_restore_catalog.sql` once each.
3. Copy `backend/config/config.example.php` to `backend/config/config.php`, set the database credentials, and replace the sample JWT secret with a private random value. The local `config.php` is ignored by Git.
4. Install the backend dependencies from the `backend/` folder:

   ```sh
   composer install
   ```

5. Open the frontend at `http://localhost:8080/IT2001-web-programming-2026/frontend/` and the API documentation at `http://localhost:8080/IT2001-web-programming-2026/backend/public/v1/docs/` when Apache uses port 8080.

For API-only development with PHP's built-in server, run this from the project root after installing dependencies:

```sh
php -S localhost:8000 -t backend backend/index.php
```

The local API base URL is `http://localhost:8000/`. Its Swagger page is `/public/v1/docs/`.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Register a customer account |
| POST | `/auth/login` | Sign in and receive a JWT |
| GET, PUT | `/profile` | Read or update the signed-in user's account |
| GET, POST | `/books` | List or create books |
| GET, PUT, DELETE | `/books/{id}` | Read, update or delete a book |
| GET, POST | `/categories` | List or create categories |
| GET, PUT, DELETE | `/categories/{id}` | Read, update or delete a category |
| GET, POST | `/users` | List or create users (administrator) |
| GET, PUT, DELETE | `/users/{id}` | Read, update or delete a user |
| GET, POST | `/orders` | List orders or create an order with items |
| GET, PUT, DELETE | `/orders/{id}` | Read, update or delete an order |
| GET, POST | `/orders/{id}/items` | List or add items in an order |
| GET, POST | `/order-items` | List or create order items (administrator) |
| GET, PUT, DELETE | `/order-items/{id}` | Read, update the quantity or delete an order item |
| GET | `/dashboard` | Read bookstore totals |
| GET | `/external/books?q=...` | Search Open Library for book information |

Successful reads and updates return HTTP 200, creates return 201, validation errors return 400, missing records return 404, and external service failures return 503. Errors use a JSON object with `status` and `error` fields; unexpected server errors are recorded under `backend/logs/` and return a generic message.

The frontend requests use the same host as the API. A shared request helper sends JSON, attaches the bearer token, clears expired sessions, and displays API errors. Catalogue, categories, profile and orders are loaded from the API. The cart is kept in browser storage until checkout creates a server-side order.

## Accounts and access

The database seed includes these development accounts:

| Role | Email | Password |
| --- | --- | --- |
| Administrator | `admin@example.com` | `Admin123!` |
| Customer | `reader@example.com` | `Reader123!` |

Customers can register, browse, update their own profile, place orders, and view their own orders. Administrators can manage books, categories, users, orders and order items, and view the dashboard. The API verifies the role and order ownership for every protected request.

The Open Library search runs through the backend with a timeout and displays returned book details in the frontend. Swagger documents the authentication routes and accepts a JWT bearer token for protected requests.

## Authentication and logging

The API uses JWT bearer tokens for authenticated requests. Passwords are stored as PHP password hashes. The API never returns password hashes and does not accept a role when a customer registers. Request details are written to `backend/logs/info.log`; failed requests and unexpected errors are also recorded in `backend/logs/error.log`. Log files are ignored by Git.
