// Entity types the extractor recognises in the sample filings. Every node and
// mark carries its type as text, so the page needs no per-type colour.
export type EntityType = 'Company' | 'Person' | 'Filing' | 'Committee' | 'Regulator' | 'Model'
