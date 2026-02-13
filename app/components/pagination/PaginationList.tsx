// app/pagination/PaginationList.tsx
'use client';

import { JSX } from "react";

type Props = {
  items: string[];
};

export default function PaginationList({ items }: Props): JSX.Element {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
