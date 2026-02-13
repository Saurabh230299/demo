// app/pagination/page.tsx
import { JSX } from 'react';
import Pagination from './Pagination';

export default function PaginationPage(): JSX.Element {
  return (
    <main style={{ padding: '40px', color: 'black' }}>
      <h1>Pagination App</h1>
      <Pagination />
    </main>
  );
}
