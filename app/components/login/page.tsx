// app/login/page.tsx
import { JSX } from 'react';
import LoginForm from './LoginForm';

export default function LoginPage(): JSX.Element {
  return (
    <main style={{ padding: '40px', maxWidth: '400px', color: 'black' }}>
      <h1>Login</h1>
      <LoginForm />
    </main>
  );
}
