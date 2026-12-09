USE online_bookstore;

INSERT INTO books (title, author, description, price, rating, category_id)
SELECT additions.title, additions.author, additions.description, additions.price, NULL, categories.category_id
FROM (
    SELECT 'The Hobbit' AS title, 'J.R.R. Tolkien' AS author,
           'Bilbo Baggins is drawn into an unexpected journey with a company of dwarves.' AS description,
           18.99 AS price, 'Fantasy' AS category_name
    UNION ALL SELECT 'Lessons in Chemistry', 'Bonnie Garmus',
           'A chemist and single mother takes her knowledge to a television cooking show.', 18.99, 'New Arrivals'
    UNION ALL SELECT 'The Midnight Library', 'Matt Haig',
           'Between life and death, Nora Seed explores lives she might have lived.', 17.99, 'Bestsellers'
    UNION ALL SELECT 'It Ends with Us', 'Colleen Hoover',
           'Lily Bloom navigates a relationship shaped by love, memory, and difficult choices.', 16.99, 'Romance'
    UNION ALL SELECT 'Matilda', 'Roald Dahl',
           'A bright girl with a gift for learning finds her place among books and a kind teacher.', 12.99, 'Children''s'
    UNION ALL SELECT 'The Good Housekeeping Illustrated Cookbook', 'Editors of Good Housekeeping',
           'A reference cookbook with illustrated techniques and recipes for home cooks.', 24.99, 'Cookbooks: Food & Drinks'
    UNION ALL SELECT 'Little Fires Everywhere', 'Celeste Ng',
           'Two families become entangled when a fire reshapes a quiet Ohio town.', 16.99, 'Drama'
    UNION ALL SELECT 'The Guns of August', 'Barbara W. Tuchman',
           'A detailed account of the opening month of the First World War.', 18.99, 'History'
    UNION ALL SELECT 'The Devil in the White City', 'Erik Larson',
           'Stories of ambition and murder unfold around the 1893 Chicago World’s Fair.', 17.99, 'True Crime'
    UNION ALL SELECT 'Wild', 'Cheryl Strayed',
           'After a personal loss, Cheryl Strayed hikes the Pacific Crest Trail alone.', 16.99, 'Travel'
    UNION ALL SELECT 'Becoming', 'Michelle Obama',
           'Michelle Obama reflects on her childhood, public service, and life in the White House.', 19.99, 'Biographies'
    UNION ALL SELECT 'Persepolis', 'Marjane Satrapi',
           'A graphic memoir follows Marjane Satrapi’s childhood during the Iranian Revolution.', 17.99, 'Comics'
    UNION ALL SELECT 'Because Internet', 'Gretchen McCulloch',
           'A guide to how online communication is changing language.', 17.99, 'Languages & Linguistics'
    UNION ALL SELECT 'The Sun and Her Flowers', 'Rupi Kaur',
           'A poetry collection about growth, loss, and renewal.', 14.99, 'Poetry'
    UNION ALL SELECT 'Gone Girl', 'Gillian Flynn',
           'A marriage becomes the center of a tense investigation after a disappearance.', 16.99, 'Psychological'
    UNION ALL SELECT 'The Art of Happiness', 'Dalai Lama and Howard C. Cutler',
           'A conversation about finding happiness through reflection and everyday practice.', 18.99, 'Religion and Spirituality'
    UNION ALL SELECT 'Cosmos', 'Carl Sagan',
           'Carl Sagan explores the universe and humanity’s place within it.', 17.99, 'Science & Technology'
    UNION ALL SELECT 'Stories', 'Helen Garner',
           'A selection of short fiction that observes ordinary lives and difficult choices.', 16.99, 'Short Stories'
) AS additions
JOIN categories ON categories.name = additions.category_name
WHERE NOT EXISTS (
    SELECT 1 FROM books existing WHERE existing.title = additions.title
);
