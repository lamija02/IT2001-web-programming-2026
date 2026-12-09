USE online_bookstore;

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'The Diary of a Young Girl', 'Anne Frank',
       'The diary Anne Frank kept while her family hid during the Nazi occupation of the Netherlands.',
       15.99, NULL, category_id
FROM categories WHERE name = 'Biographies'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Diary of a Young Girl');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'Maus', 'Art Spiegelman',
       'A graphic memoir about the Holocaust and the relationship between a father and son.',
       21.99, NULL, category_id
FROM categories WHERE name = 'Comics'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Maus');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'The Language Instinct', 'Steven Pinker',
       'A popular science book about how humans acquire and use language.',
       18.99, NULL, category_id
FROM categories WHERE name = 'Languages & Linguistics'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Language Instinct');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'Milk and Honey', 'Rupi Kaur',
       'A poetry collection about love, loss, healing, and growth.',
       14.99, NULL, category_id
FROM categories WHERE name = 'Poetry'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Milk and Honey');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'The Silent Patient', 'Alex Michaelides',
       'A psychotherapist works to understand why a painter stopped speaking after a violent crime.',
       16.99, NULL, category_id
FROM categories WHERE name = 'Psychological'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Silent Patient');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'The Book of Joy', 'Desmond Tutu and Dalai Lama',
       'A conversation about finding joy while facing hardship.',
       22.99, NULL, category_id
FROM categories WHERE name = 'Religion and Spirituality'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Book of Joy');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'A Brief History of Time', 'Stephen Hawking',
       'An accessible introduction to questions about the universe, time, and black holes.',
       17.99, NULL, category_id
FROM categories WHERE name = 'Science & Technology'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'A Brief History of Time');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'Interpreter of Maladies', 'Jhumpa Lahiri',
       'A collection of short stories about identity, displacement, and relationships.',
       15.99, NULL, category_id
FROM categories WHERE name = 'Short Stories'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Interpreter of Maladies');
