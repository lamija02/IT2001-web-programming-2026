# Deployment

The application needs a PHP host with Composer support and a MySQL database. Host the frontend and backend under the same site origin so the frontend can use the existing API base path without cross-origin requests. The host must support URL rewriting for the PHP API and allow outbound HTTPS requests to Open Library.

## Configure the host

Set these server environment variables in the hosting dashboard. Do not put production values in Git:

| Variable | Purpose |
| --- | --- |
| `APP_ENV` | Set to `production` so missing database credentials and JWT secret fail instead of using local defaults |
| `DB_HOST` | Hosted MySQL server name |
| `DB_PORT` | MySQL port, usually `3306` |
| `DB_NAME` | Database name |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `JWT_SECRET` | Private random signing key of at least 32 characters |
| `JWT_EXPIRATION` | Token lifetime in seconds; the default is `3600` |
| `OPEN_LIBRARY_SEARCH_URL` | Open Library search endpoint; defaults to `https://openlibrary.org/search.json` |
| `EXTERNAL_API_TIMEOUT` | External request timeout in seconds; the default is `5` |

`backend/config/config.example.php` reads these variables and keeps local XAMPP defaults for development. In production, `backend/config/load-config.php` loads it automatically and it requires the database credentials and JWT secret instead of falling back to local defaults. Copy it to the ignored `backend/config/config.php` for a local setup.

## Publish checklist

1. Create the hosted MySQL database and import `database/online_bookstore.sql`.
2. Set the production environment variables above, including a new private JWT secret and the hosted database credentials.
3. Install backend dependencies from `backend/` with `composer install --no-dev --optimize-autoloader`.
4. Publish `frontend/` and `backend/` under the same HTTPS origin and keep the API rewrite rules enabled.
5. Open the deployed frontend and verify registration, login, catalogue loading, checkout, administrator access, and Open Library search against the hosted API and database.
6. Add the public HTTPS frontend URL and suitable test account details to the project README after deployment is confirmed.

The repository does not contain production credentials or a hosted database URL. Do not publish the application with the example JWT secret or the local XAMPP database settings.
