// app/login/LoginForm.tsx
'use client';

import { FormEvent, JSX, useCallback } from 'react';
import { useLoginForm } from './useLoginForm';
import FormInput from './FormInput';

export default function LoginForm(): JSX.Element {
  const { formData, errors, handleChange, validate } = useLoginForm();

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();

      if (validate()) {
        console.log('Login Data:', formData);
        alert('Login successful!');
      }
    },
    [validate, formData]
  );

  return (
    <form onSubmit={handleSubmit}>
      <FormInput
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        error={errors.email}
        onChange={handleChange}
      />

      <FormInput
        label="Password"
        type="password"
        name="password"
        value={formData.password}
        error={errors.password}
        onChange={handleChange}
      />

      <button type="submit">Login</button>
    </form>
  );
}
