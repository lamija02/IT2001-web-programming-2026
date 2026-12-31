# Deployment

The application needs a PHP host and a hosted MySQL-compatible database. Host the frontend and backend under the same HTTPS origin so the frontend can use its existing API base path without cross-origin requests. The host must support Apache URL rewriting and allow outbound HTTPS requests to Open Library.

The repository includes a Dockerfile and a Render Blueprint for the `milestone5` branch. The container serves `frontend/` and `backend/` on the same origin and uses the hosting platform's `PORT` value. The root URL redirects to the storefront.

## Configure the host

Create a Render Web Service from this repository's `milestone5` branch and apply `render.yaml`. Use the free plan for a course demonstration. Render's free web service can sleep while idle, so the first request after inactivity may take about a minute to load.

Create the hosted database separately and import `database/online_bookstore.sql`. The database must allow connections from the application host. If the provider requires TLS, install or provide its CA certificate and set `DB_SSL_CA` to the certificate file path available inside the container. The database connection verifies the server certificate when this variable is set.

Set these server environment variables in the hosting dashboard. Do not put production values in Git:

| Variable | Purpose |
| --- | --- |
| `APP_ENV` | Set to `production` so missing database credentials and JWT secret fail instead of using local defaults |
| `DB_HOST` | Hosted MySQL server name |
| `DB_PORT` | MySQL port, usually `3306` |
| `DB_NAME` | Database name |
| `DB_USER` | Database user |
| `DB_PASSWORD` | Database password |
| `DB_SSL_CA` | Optional CA certificate file path for a TLS-protected MySQL connection |
| `JWT_SECRET` | Private random signing key of at least 32 characters |
| `JWT_EXPIRATION` | Token lifetime in seconds; the default is `3600` |
| `OPEN_LIBRARY_SEARCH_URL` | Open Library search endpoint; defaults to `https://openlibrary.org/search.json` |
| `EXTERNAL_API_TIMEOUT` | External request timeout in seconds; the default is `5` |

`backend/config/config.example.php` reads these variables and keeps local XAMPP defaults for development. In production, `backend/config/load-config.php` loads it automatically and it requires the database credentials and JWT secret instead of falling back to local defaults. Copy it to the ignored `backend/config/config.php` for a local setup.

## Publish checklist

1. Create the hosted MySQL database and import `database/online_bookstore.sql`.
2. Set the production environment variables above, including a new private JWT secret and the hosted database credentials.
3. Deploy the `milestone5` branch with the repository's Dockerfile.
4. Open the deployed storefront and verify registration, login, catalogue loading, checkout, administrator access, and Open Library search against the hosted API and database.
5. Add the public HTTPS frontend URL and suitable test account details to the project README after deployment is confirmed.

The repository does not contain production credentials or a hosted database URL. Do not publish the application with the example JWT secret or the local XAMPP database settings. Keep the hosted database available through grading; free database plans may have limits or expiration dates.
