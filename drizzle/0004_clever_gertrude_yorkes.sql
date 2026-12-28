CREATE INDEX "workshops_search_gin" ON "app"."workshops" USING gin ((
        setweight(to_tsvector('simple', translate(normalize("title",NFC),U&'\064A\0643\200C\0640\064B\064C\064D\064E\064F\0650\0651\0652\0670', U&'\06CC\06A9 ')), 'A') ||
        setweight(to_tsvector('simple', translate(normalize("category",NFC),U&'\064A\0643\200C\0640\064B\064C\064D\064E\064F\0650\0651\0652\0670', U&'\06CC\06A9 ')), 'B') ||
        setweight(to_tsvector('simple', translate(normalize("description",NFC),U&'\064A\0643\200C\0640\064B\064C\064D\064E\064F\0650\0651\0652\0670', U&'\06CC\06A9 ')), 'C')
    )) WHERE "app"."workshops"."published" = true;