import { useState } from 'react';
import { Link } from 'react-router-dom';

import { api } from '../api.js';

export default function ForgotPassword() {
  const [email, setEmail] =
    useState('');

  const [message, setMessage] =
    useState('');

  const [error, setError] =
    useState('');

  const [busy, setBusy] =
    useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage('');
    setError('');
    setBusy(true);

    try {
      const data = await api(
        '/auth/forgot-password',
        {
          method: 'POST',
          body: {
            email: email.trim()
          }
        }
      );

      setMessage(
        data.message ||
        'If an account exists for that email, a reset link has been sent.'
      );

    } catch (err) {
      setError(err.message);

    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="card narrow">

      <div className="brand big">
        Reel<span>Talk</span>
      </div>

      <p className="tagline">
        Reset your ReelTalk password.
      </p>

      <h2>Forgot password</h2>

      <p className="muted">
        Enter the email address associated with your account.
      </p>

      {message && (
        <p className="notice">
          {message}
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <label>
          Email

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            autoComplete="email"
            required
          />
        </label>

        <button
          type="submit"
          disabled={busy}
        >
          {busy
            ? 'Sending...'
            : 'Send reset link'}
        </button>

      </form>

      <p className="muted">
        <Link to="/">
          Back to login
        </Link>
      </p>

    </main>
  );
}