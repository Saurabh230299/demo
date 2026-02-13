'use client';

import { JSX } from "react";

type Props = {
  users: string[];
};

export default function ResultsList({ users }: Props): JSX.Element {
  return (
    <ul style={{ marginTop: '20px' }}>
      {users.map((user) => (
        <li key={user}>{user}</li>
      ))}
    </ul>
  );
}
