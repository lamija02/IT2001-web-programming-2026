SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS online_bookstore
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE online_bookstore;

CREATE TABLE IF NOT EXISTS users (
    user_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'customer',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS categories (
    category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE,
    description VARCHAR(255) NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS books (
    book_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(180) NOT NULL,
    author VARCHAR(120) NOT NULL,
    description TEXT NULL,
    price DECIMAL(10, 2) UNSIGNED NOT NULL,
    rating DECIMAL(3, 2) UNSIGNED NULL,
    category_id INT UNSIGNED NOT NULL,
    CONSTRAINT chk_books_rating CHECK (rating IS NULL OR rating <= 5),
    CONSTRAINT fk_books_category
        FOREIGN KEY (category_id) REFERENCES categories (category_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS orders (
    order_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNSIGNED NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    ordered_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_orders_user
        FOREIGN KEY (user_id) REFERENCES users (user_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    order_id INT UNSIGNED NOT NULL,
    book_id INT UNSIGNED NOT NULL,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    unit_price DECIMAL(10, 2) UNSIGNED NOT NULL,
    CONSTRAINT chk_order_items_quantity CHECK (quantity >= 1),
    CONSTRAINT uq_order_items_order_book UNIQUE (order_id, book_id),
    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES orders (order_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    CONSTRAINT fk_order_items_book
        FOREIGN KEY (book_id) REFERENCES books (book_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

INSERT INTO users (user_id, full_name, email, password_hash, role) VALUES
    (1, 'Demo Reader', 'reader@example.com', '$2y$10$yd/D5QYGd2Gv5dUmZKGPJuQSKqm5arYajyvoFHy9jhnpzjynG.csS', 'customer'),
    (2, 'Bookstore Admin', 'admin@example.com', '$2y$10$iNLti55W1In.g0DkiFpEpe0aTzMB3QhntzFfpljUNVEM52J7pC3xe', 'admin');

INSERT INTO categories (category_id, name, description) VALUES
    (1, 'Classics', 'Classic books and enduring stories.'),
    (2, 'Fantasy', 'Fantasy novels and imaginative worlds.'),
    (3, 'Mystery', 'Mystery and crime fiction.'),
    (4, 'Historical Fiction', 'Fiction set in historical periods.'),
    (5, 'New Arrivals', 'Recently added to the collection.'),
    (6, 'Bestsellers', 'Popular books in the collection.'),
    (7, 'Romance', 'Stories about love and relationships.'),
    (8, 'Children''s', 'Books for younger readers.'),
    (9, 'Cookbooks: Food & Drinks', 'Books about cooking, food, and drinks.'),
    (10, 'Drama', 'Character-driven stories and dramatic fiction.'),
    (11, 'History', 'Books about people and events from the past.'),
    (12, 'True Crime', 'Nonfiction accounts of real criminal cases.'),
    (13, 'Travel', 'Books about places, cultures, and journeys.');

INSERT INTO books (book_id, title, author, description, price, rating, category_id) VALUES
    (1, 'The Little Prince', 'Antoine de Saint-Exupéry', 'A classic story about friendship and discovery.', 12.99, 4.34, 8),
    (2, 'Harry Potter and the Chamber of Secrets', 'J.K. Rowling', 'The second book in the Harry Potter series.', 19.99, 4.43, 2),
    (3, 'The Girl with the Dragon Tattoo', 'Stieg Larsson', 'A journalist and a hacker investigate a disappearance.', 17.99, 4.18, 3),
    (4, 'The Shadow of the Wind', 'Carlos Ruiz Zafón', 'A reader searches for the truth behind a forgotten author.', 16.99, 4.31, 4),
    (5, 'A Tale of Two Cities', 'Charles Dickens', 'A historical novel set during the French Revolution.', 14.99, 3.88, 11),
    (6, 'The Da Vinci Code', 'Dan Brown', 'A symbologist follows a trail of clues hidden in works of art.', 18.99, 3.94, 6),
    (7, 'The Alchemist', 'Paulo Coelho', 'A young shepherd travels in search of a treasure and a new path.', 15.99, 3.92, 13),
    (8, 'The Name of the Rose', 'Umberto Eco', 'A monk investigates a series of mysterious events in an abbey.', 16.99, 4.14, 1),
    (9, 'The Girl on the Train', 'Paula Hawkins', 'A commuter becomes involved in a mystery she has been watching.', 15.99, 3.96, 3),
    (10, 'The Book Thief', 'Markus Zusak', 'A young girl finds comfort in books during wartime Germany.', 14.99, 4.39, 4),
    (11, 'Slumdog Millionaire', 'Vikas Swarup', 'A young man reflects on the experiences behind a quiz show.', 15.99, 4.03, 4),
    (12, 'The Great Gatsby', 'F. Scott Fitzgerald', 'A story of ambition and longing in 1920s New York.', 12.99, 3.93, 10),
    (13, 'A Thousand Splendid Suns', 'Khaled Hosseini', 'Two women form a bond through decades of change in Afghanistan.', 17.99, 4.46, 4),
    (14, 'The Stranger', 'Albert Camus', 'A quiet account of a man navigating an indifferent world.', 13.99, 4.03, 1),
    (15, 'Pride and Prejudice', 'Jane Austen', 'Elizabeth Bennet weighs first impressions against what she learns.', 14.99, 4.30, 7),
    (16, 'The Thursday Murder Club', 'Richard Osman', 'Four friends in a retirement village investigate a murder close to home.', 18.99, NULL, 5),
    (17, 'Joy of Cooking', 'Irma S. Rombauer, Marion Rombauer Becker, Ethan Becker, John Becker and Megan Scott', 'A long-running home cooking reference with recipes and guidance for cooks.', 24.99, NULL, 9),
    (18, 'In Cold Blood', 'Truman Capote', 'A nonfiction account of the 1959 Clutter family murders in Kansas.', 15.99, NULL, 12);

INSERT INTO orders (order_id, user_id, status, ordered_at) VALUES
    (1, 1, 'completed', '2026-10-20 12:00:00');

INSERT INTO order_items (order_item_id, order_id, book_id, quantity, unit_price) VALUES
    (1, 1, 1, 1, 12.99),
    (2, 1, 5, 1, 14.99);

