USE online_bookstore;

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Children''s')
WHERE title = 'The Little Prince';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Historical Fiction')
WHERE title IN ('The Shadow of the Wind', 'The Book Thief', 'Slumdog Millionaire', 'A Thousand Splendid Suns');

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'History')
WHERE title = 'A Tale of Two Cities';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Bestsellers')
WHERE title = 'The Da Vinci Code';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Travel')
WHERE title = 'The Alchemist';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Classics')
WHERE title = 'The Name of the Rose';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Drama')
WHERE title = 'The Great Gatsby';

UPDATE books SET category_id = (SELECT category_id FROM categories WHERE name = 'Romance')
WHERE title = 'Pride and Prejudice';

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'The Thursday Murder Club', 'Richard Osman',
       'Four friends in a retirement village investigate a murder close to home.',
       18.99, NULL, category_id
FROM categories WHERE name = 'New Arrivals'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'The Thursday Murder Club');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'Joy of Cooking',
       'Irma S. Rombauer, Marion Rombauer Becker, Ethan Becker, John Becker and Megan Scott',
       'A long-running home cooking reference with recipes and guidance for cooks.',
       24.99, NULL, category_id
FROM categories WHERE name = 'Cookbooks: Food & Drinks'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'Joy of Cooking');

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT 'In Cold Blood', 'Truman Capote',
       'A nonfiction account of the 1959 Clutter family murders in Kansas.',
       15.99, NULL, category_id
FROM categories WHERE name = 'True Crime'
AND NOT EXISTS (SELECT 1 FROM books WHERE title = 'In Cold Blood');
