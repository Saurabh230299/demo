import { JSX } from 'react';

import DebouncedSearch from './DebouncedSearch';

export default function DebouncedSearchPage(): JSX.Element {
  return (
    <main style={{ padding: '40px', color: 'black', maxWidth: '400px' }}>
      <h1>Debounced Search</h1>
      <DebouncedSearch />
    </main>
  );
}
