USE online_bookstore;

ALTER TABLE users
    ADD COLUMN password_hash VARCHAR(255) NULL,
    ADD COLUMN role VARCHAR(20) NOT NULL DEFAULT 'customer';

UPDATE users
SET password_hash = '$2y$10$yd/D5QYGd2Gv5dUmZKGPJuQSKqm5arYajyvoFHy9jhnpzjynG.csS'
WHERE email = 'reader@example.com';

UPDATE users
SET password_hash = '$2y$10$yd/D5QYGd2Gv5dUmZKGPJuQSKqm5arYajyvoFHy9jhnpzjynG.csS'
WHERE password_hash IS NULL;

ALTER TABLE users
    MODIFY COLUMN password_hash VARCHAR(255) NOT NULL;

INSERT IGNORE INTO users (full_name, email, password_hash, role)
VALUES ('Bookstore Admin', 'admin@example.com', '$2y$10$iNLti55W1In.g0DkiFpEpe0aTzMB3QhntzFfpljUNVEM52J7pC3xe', 'admin');
