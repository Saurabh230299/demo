'use client';

import { useState, useMemo, useCallback, JSX } from 'react';
import { USERS } from './constants';
import { useDebounce } from './useDebounce';
import SearchInput from './SearchInput';
import ResultsList from './ResultsList';

export default function DebouncedSearch(): JSX.Element {
  const [query, setQuery] = useState<string>('');

  // Debounced value
  const debouncedQuery = useDebounce(query, 500);

  // Stable handler
  const handleChange = useCallback((value: string) => {
    setQuery(value);
  }, []);

  // Memoized filtered results
  const filteredUsers = useMemo(() => {
    if (!debouncedQuery.trim()) {
      return USERS;
    }

    return USERS.filter((user) =>
      user.toLowerCase().includes(debouncedQuery.toLowerCase())
    );
  }, [debouncedQuery]);

  return (
    <>
      <SearchInput value={query} onChange={handleChange} />
      <ResultsList users={filteredUsers} />
    </>
  );
}
