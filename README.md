# OnlineBookstore

OnlineBookstore is a single-page bookstore application. The frontend loads its catalogue and account data from a PHP REST API backed by MySQL.

## Live application

[Open OnlineBookstore](https://online-bookstore-milestone5.onrender.com/)

The free Render service may take about a minute to respond after inactivity. The deployed application uses a hosted TiDB database through the MySQL protocol.

| Role | Email | Password |
| --- | --- | --- |
| Administrator | `admin@example.com` | `Admin123!` |
| Customer | `reader@example.com` | `Reader123!` |

## Project structure

- `frontend/` contains the HTML, CSS, JavaScript and book cover assets.
- `backend/` contains the FlightPHP API, services, DAOs and OpenAPI documentation.
- `database/online_bookstore.sql` creates and seeds the MySQL database.

The database has five entities: users, books, categories, orders and order items. A category can contain many books, and each book belongs to one category. A user can place many orders; each order belongs to one user and contains one or more order items. Each order item refers to one book, and a book can appear in many orders through order items. The order service stores each item's unit price from the current book price and saves the order and its items in one transaction.

## Run locally

1. Place the project under XAMPP's `htdocs` folder and start Apache and MySQL.
2. For a new database, import `database/online_bookstore.sql` with phpMyAdmin. If continuing a Milestone 3 database with migrations 004–007 already applied, run migrations 008, 009 and 010 once each. If migrations 008 and 009 have already been applied, run only `database/migrations/010_add_catalog_books.sql`.
3. Copy `backend/config/config.example.php` to `backend/config/config.php`, set the database credentials, and replace the sample JWT secret with a private random value. The local `config.php` is ignored by Git.
4. Install the backend dependencies from the `backend/` folder:

   ```sh
   composer install
   ```

5. Open the finished website at [http://localhost:8080/IT2001-web-programming-2026/frontend/?v=milestone5#home](http://localhost:8080/IT2001-web-programming-2026/frontend/?v=milestone5#home).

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

The frontend requests use the same host as the API. `frontend/js/app.js` routes between cached views, the storefront controller handles view updates and actions, and resource services call the shared `RestClient`. jQuery Validation checks each form before sending a request. The page is blocked while requests run and is released after success or failure. API text is escaped before it is inserted as HTML, and the backend adds security headers to responses. The cart is kept in browser storage until checkout creates a server-side order.

For production deployment, use the environment variables and setup checklist in [docs/deployment.md](docs/deployment.md). The public site URL should be added here after the frontend and API have been deployed with the hosted database.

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
