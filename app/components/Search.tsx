'use client';

import { JSX, useEffect, useState } from 'react';

type User = {
  id: number;
  name: string;
  email: string;
};

const USERS: User[] = [
  { id: 1, name: 'Saurabh', email: 'saurabh@gmail.com' },
  { id: 2, name: 'Rahul', email: 'rahul@gmail.com' },
  { id: 3, name: 'Amit', email: 'amit@gmail.com' },
  { id: 4, name: 'Anjali', email: 'anjali@gmail.com' },
  { id: 5, name: 'Priya', email: 'priya@gmail.com' },
];

export default function DebouncedSearchPage() {
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<User[]>(USERS);

  useEffect(() => {
    const timer = setTimeout(() => {
      const search = query.trim().toLowerCase();

      if (!search) {
        setResults(USERS);
        return;
      }

      const filteredUsers = USERS.filter(
        (user) =>
          user.name.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search)
      );

      setResults(filteredUsers);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <main style={{ padding: '40px', color: 'black', maxWidth: '400px' }}>
      <h1>Debounced Search</h1>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '8px',
          border: '1px solid black',
        }}
      />

      <ul style={{ marginTop: '20px' }}>
        {results.map((user) => (
          <li key={user.id} style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </li>
        ))}
      </ul>
    </main>
  );
}
