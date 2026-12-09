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
    (13, 'Travel', 'Books about places, cultures, and journeys.'),
    (14, 'Biographies', 'Lives and stories of remarkable people.'),
    (15, 'Comics', 'Illustrated stories and graphic narratives.'),
    (16, 'Languages & Linguistics', 'Books about language, words, and communication.'),
    (17, 'Poetry', 'Poems and collections from a range of voices.'),
    (18, 'Psychological', 'Stories that explore thought, memory, and motivation.'),
    (19, 'Religion and Spirituality', 'Books on faith, reflection, and spiritual traditions.'),
    (20, 'Science & Technology', 'Discoveries, inventions, and ideas about the world.'),
    (21, 'Short Stories', 'Short fiction for a quick and thoughtful read.');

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
    (18, 'In Cold Blood', 'Truman Capote', 'A nonfiction account of the 1959 Clutter family murders in Kansas.', 15.99, NULL, 12),
    (19, 'The Diary of a Young Girl', 'Anne Frank', 'The diary Anne Frank kept while her family hid during the Nazi occupation of the Netherlands.', 15.99, NULL, 14),
    (20, 'Maus', 'Art Spiegelman', 'A graphic memoir about the Holocaust and the relationship between a father and son.', 21.99, NULL, 15),
    (21, 'The Language Instinct', 'Steven Pinker', 'A popular science book about how humans acquire and use language.', 18.99, NULL, 16),
    (22, 'Milk and Honey', 'Rupi Kaur', 'A poetry collection about love, loss, healing, and growth.', 14.99, NULL, 17),
    (23, 'The Silent Patient', 'Alex Michaelides', 'A psychotherapist works to understand why a painter stopped speaking after a violent crime.', 16.99, NULL, 18),
    (24, 'The Book of Joy', 'Dalai Lama and Desmond Tutu', 'A conversation about finding joy while facing hardship.', 22.99, NULL, 19),
    (25, 'A Brief History of Time', 'Stephen Hawking', 'An accessible introduction to questions about the universe, time, and black holes.', 17.99, NULL, 20),
    (26, 'Interpreter of Maladies', 'Jhumpa Lahiri', 'A collection of short stories about identity, displacement, and relationships.', 15.99, NULL, 21),
    (27, 'The Hobbit', 'J.R.R. Tolkien', 'Bilbo Baggins is drawn into an unexpected journey with a company of dwarves.', 18.99, NULL, 2),
    (28, 'Lessons in Chemistry', 'Bonnie Garmus', 'A chemist and single mother takes her knowledge to a television cooking show.', 18.99, NULL, 5),
    (29, 'The Midnight Library', 'Matt Haig', 'Between life and death, Nora Seed explores lives she might have lived.', 17.99, NULL, 6),
    (30, 'It Ends with Us', 'Colleen Hoover', 'Lily Bloom navigates a relationship shaped by love, memory, and difficult choices.', 16.99, NULL, 7),
    (31, 'Matilda', 'Roald Dahl', 'A bright girl with a gift for learning finds her place among books and a kind teacher.', 12.99, NULL, 8),
    (32, 'The Good Housekeeping Illustrated Cookbook', 'Editors of Good Housekeeping', 'A reference cookbook with illustrated techniques and recipes for home cooks.', 24.99, NULL, 9),
    (33, 'Little Fires Everywhere', 'Celeste Ng', 'Two families become entangled when a fire reshapes a quiet Ohio town.', 16.99, NULL, 10),
    (34, 'The Guns of August', 'Barbara W. Tuchman', 'A detailed account of the opening month of the First World War.', 18.99, NULL, 11),
    (35, 'The Devil in the White City', 'Erik Larson', 'Stories of ambition and murder unfold around the 1893 Chicago World’s Fair.', 17.99, NULL, 12),
    (36, 'Wild', 'Cheryl Strayed', 'After a personal loss, Cheryl Strayed hikes the Pacific Crest Trail alone.', 16.99, NULL, 13),
    (37, 'Becoming', 'Michelle Obama', 'Michelle Obama reflects on her childhood, public service, and life in the White House.', 19.99, NULL, 14),
    (38, 'Persepolis', 'Marjane Satrapi', 'A graphic memoir follows Marjane Satrapi’s childhood during the Iranian Revolution.', 17.99, NULL, 15),
    (39, 'Because Internet', 'Gretchen McCulloch', 'A guide to how online communication is changing language.', 17.99, NULL, 16),
    (40, 'The Sun and Her Flowers', 'Rupi Kaur', 'A poetry collection about growth, loss, and renewal.', 14.99, NULL, 17),
    (41, 'Gone Girl', 'Gillian Flynn', 'A marriage becomes the center of a tense investigation after a disappearance.', 16.99, NULL, 18),
    (42, 'The Art of Happiness', 'Dalai Lama and Howard C. Cutler', 'A conversation about finding happiness through reflection and everyday practice.', 18.99, NULL, 19),
    (43, 'Cosmos', 'Carl Sagan', 'Carl Sagan explores the universe and humanity’s place within it.', 17.99, NULL, 20),
    (44, 'Stories', 'Helen Garner', 'A selection of short fiction that observes ordinary lives and difficult choices.', 16.99, NULL, 21);

INSERT INTO orders (order_id, user_id, status, ordered_at) VALUES
    (1, 1, 'completed', '2026-10-20 12:00:00');

INSERT INTO order_items (order_item_id, order_id, book_id, quantity, unit_price) VALUES
    (1, 1, 1, 1, 12.99),
    (2, 1, 5, 1, 14.99);

