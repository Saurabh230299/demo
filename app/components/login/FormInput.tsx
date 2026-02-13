// app/login/FormInput.tsx
'use client';

import { JSX } from "react";

type Props = {
  label: string;
  type: string;
  name: 'email' | 'password';
  value: string;
  error?: string;
  onChange: (name: 'email' | 'password', value: string) => void;
};

export default function FormInput({
  label,
  type,
  name,
  value,
  error,
  onChange,
}: Props): JSX.Element {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        style={{
          width: '100%',
          padding: '8px',
          border: '1px solid black',
          borderRadius: 5,
        }}
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
}
