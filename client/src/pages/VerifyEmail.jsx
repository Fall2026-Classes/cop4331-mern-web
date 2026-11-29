import { useEffect, useRef, useState } from 'react';
import {
  Link,
  useSearchParams
} from 'react-router-dom';

import { api } from '../api.js';

export default function VerifyEmail() {
  const [searchParams] =
    useSearchParams();

  const token =
    searchParams.get('token');

  const [message, setMessage] =
    useState('Verifying your email...');

  const [success, setSuccess] =
    useState(false);

  const verificationStarted =
    useRef(false);

  useEffect(() => {
    // React StrictMode runs effects twice during
    // development. Prevent the verification token
    // from being submitted twice.
    if (verificationStarted.current) {
      return;
    }

    verificationStarted.current = true;

    async function verifyEmail() {
      if (!token) {
        setMessage(
          'Invalid verification link.'
        );

        setSuccess(false);

        return;
      }

      try {
        const data = await api(
          `/auth/verify-email?token=${encodeURIComponent(token)}`
        );

        setMessage(
          data.message ||
          'Email verified successfully.'
        );

        setSuccess(true);

      } catch (err) {
        setMessage(err.message);

        setSuccess(false);
      }
    }

    verifyEmail();
  }, [token]);

  return (
    <main className="card narrow">

      <div className="brand big">
        Reel<span>Talk</span>
      </div>

      <h2>Email verification</h2>

      <p
        className={
          success
            ? 'notice'
            : 'error'
        }
      >
        {message}
      </p>

      {success && (
        <p className="muted">
          <Link to="/">
            Continue to login
          </Link>
        </p>
      )}

      {!success &&
        message !==
          'Verifying your email...' && (
          <p className="muted">
            <Link to="/">
              Back to login
            </Link>
          </p>
        )}

    </main>
  );
}