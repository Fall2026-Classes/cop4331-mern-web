import { useState } from 'react';

import {
  Link,
  useNavigate,
  useSearchParams
} from 'react-router-dom';

import { api } from '../api.js';

export default function ResetPassword() {
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const token =
    searchParams.get('token');

  const [password, setPassword] =
    useState('');

  const [confirm, setConfirm] =
    useState('');

  const [error, setError] =
    useState('');

  const [busy, setBusy] =
    useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setError('');

    if (!token) {
      setError(
        'This password reset link is missing a token.'
      );

      return;
    }

    if (
      password !==
      confirm
    ) {
      setError(
        'Passwords do not match.'
      );

      return;
    }

    if (
      password.length < 6
    ) {
      setError(
        'Password must be at least 6 characters.'
      );

      return;
    }

    setBusy(true);

    try {
      await api(
        '/auth/reset-password',
        {
          method: 'POST',

          body: {
            token,
            password
          }
        }
      );

      navigate(
        '/',
        {
          state: {
            passwordReset: true
          }
        }
      );

    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="card narrow">

      <div className="brand big">
        Reel<span>Talk</span>
      </div>

      <p className="tagline">
        Choose a new password.
      </p>

      <h2>Reset password</h2>

      {!token && (
        <p className="error">
          This reset link is invalid or incomplete.
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {token && (
        <form onSubmit={handleSubmit}>

          <label>
            New password

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="new-password"
              minLength={6}
              required
            />
          </label>

          <label>
            Confirm new password

            <input
              type="password"
              value={confirm}
              onChange={(e) =>
                setConfirm(e.target.value)
              }
              autoComplete="new-password"
              minLength={6}
              required
            />
          </label>

          <button
            type="submit"
            disabled={busy}
          >
            {busy
              ? 'Resetting...'
              : 'Reset password'}
          </button>

        </form>
      )}

      <p className="muted">
        <Link to="/">
          Back to login
        </Link>
      </p>

    </main>
  );
}