USE online_bookstore;

INSERT INTO categories (name, description)
SELECT missing.name, missing.description
FROM (
    SELECT 'Biographies' AS name, 'Lives and stories of remarkable people.' AS description
    UNION ALL SELECT 'Comics', 'Illustrated stories and graphic narratives.'
    UNION ALL SELECT 'Languages & Linguistics', 'Books about language, words, and communication.'
    UNION ALL SELECT 'Poetry', 'Poems and collections from a range of voices.'
    UNION ALL SELECT 'Psychological', 'Stories that explore thought, memory, and motivation.'
    UNION ALL SELECT 'Religion and Spirituality', 'Books on faith, reflection, and spiritual traditions.'
    UNION ALL SELECT 'Science & Technology', 'Discoveries, inventions, and ideas about the world.'
    UNION ALL SELECT 'Short Stories', 'Short fiction for a quick and thoughtful read.'
) AS missing
WHERE NOT EXISTS (
    SELECT 1
    FROM categories existing
    WHERE existing.name = missing.name
);
