import { sql, type SQL, type SQLWrapper } from "drizzle-orm";

export function normalizedFa(value: SQLWrapper): SQL {
  return sql`translate(normalize(${value},NFC),U&'\\064A\\0643\\200C\\0640\\064B\\064C\\064D\\064E\\064F\\0650\\0651\\0652\\0670', U&'\\06CC\\06A9 ')`;
}

type searchFields = {
  title: SQLWrapper;
  category: SQLWrapper;
  description: SQLWrapper;
};

export function workshopDocument(fields: searchFields): SQL {
  return sql`(
        setweight(to_tsvector('simple', ${normalizedFa(fields.title)}), 'A') ||
        setweight(to_tsvector('simple', ${normalizedFa(fields.category)}), 'B') ||
        setweight(to_tsvector('simple', ${normalizedFa(fields.description)}), 'C')
    )`;
}
