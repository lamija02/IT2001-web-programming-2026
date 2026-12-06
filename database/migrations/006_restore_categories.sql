USE online_bookstore;

INSERT INTO categories (name, description)
SELECT missing.name, missing.description
FROM (
    SELECT 'New Arrivals' AS name, 'Recently added to the collection.' AS description
    UNION ALL SELECT 'Bestsellers', 'Popular books in the collection.'
    UNION ALL SELECT 'Romance', 'Stories about love and relationships.'
    UNION ALL SELECT 'Children''s', 'Books for younger readers.'
    UNION ALL SELECT 'Cookbooks: Food & Drinks', 'Books about cooking, food, and drinks.'
    UNION ALL SELECT 'Drama', 'Character-driven stories and dramatic fiction.'
    UNION ALL SELECT 'History', 'Books about people and events from the past.'
    UNION ALL SELECT 'True Crime', 'Nonfiction accounts of real criminal cases.'
    UNION ALL SELECT 'Travel', 'Books about places, cultures, and journeys.'
) AS missing
WHERE NOT EXISTS (
    SELECT 1
    FROM categories existing
    WHERE existing.name = missing.name
);
