import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  function handleLogin(e) {
    e.preventDefault();
    if (password === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
      sessionStorage.setItem('admin_auth', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Incorrect password.');
    }
  }

  return (
    <>
      <Head>
        <title>Admin Login | Desired Man</title>
      </Head>
      <div className="admin-login">
        <form onSubmit={handleLogin} className="admin-login-form">
          <h2>🔒 ADMIN ACCESS</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            required
          />
          <button type="submit" className="btn btn-primary">LOGIN</button>
          {error && <p className="form-error">{error}</p>}
        </form>
      </div>
    </>
  );
}
