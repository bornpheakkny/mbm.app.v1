import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AtSign, Mail } from 'lucide-react';
import { Alert } from '@component/modals/alert-banner/ts/Alert';
import { Select } from '@component/input/select-field/ts/Select';
import { VerifyContactStep } from '@component/card/verify-contact-step/ts/VerifyContactStep';
import { CURRENCY_OPTIONS } from '@util/util-constant/UtilConstant';
import { useAuth } from '@context/auth-provider/ts/AuthContext';
import { AuthFooter, AuthLayout } from '@layout/outlet/auth-outlet/ts/AuthLayout';
import { errorMessage } from '@api/ApiService';
import type { VerificationChallenge } from '@type/type-model/ts/Model.type';

const USERNAME_HINT = '3–30 characters: letters, numbers, . or _ (starts with a letter)';

/**
 * Sign up: name, username, email, password.
 * The account is only created once the 6-digit code sent to that email is entered.
 */
export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', confirm: '', currency: 'USD' });
  const [challenge, setChallenge] = useState<VerificationChallenge | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: k === 'username' ? e.target.value.toLowerCase().replace(/\s/g, '') : e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setBusy(true);
    setError(null);
    try {
      setChallenge(
        await register({
          name: form.name.trim(),
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
          currency: form.currency,
        }),
      );
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  if (challenge) {
    return (
      <VerifyContactStep
        challenge={challenge}
        title="Confirm your account"
        onBack={() => setChallenge(null)}
        onDone={() => navigate('/budget', { replace: true })}
        onMfa={() => navigate('/login', { replace: true })}
      />
    );
  }

  return (
    <AuthLayout title="Create your account" subtitle="We'll send a code to your email to confirm it's you.">
      <form className="pheakkornyMbmForm" onSubmit={onSubmit}>
        {error && <Alert>{error}</Alert>}
        <label className="pheakkornyMbmField">
          <span>Full name</span>
          <input required autoComplete="name" maxLength={80} value={form.name} onChange={set('name')} />
        </label>
        <label className="pheakkornyMbmField">
          <span>Username</span>
          <span className="pheakkornyMbmInputIcon">
            <AtSign size={16} />
            <input
              required
              autoComplete="username"
              minLength={3}
              maxLength={30}
              pattern="[a-z][a-z0-9._]{2,29}"
              title={USERNAME_HINT}
              value={form.username}
              onChange={set('username')}
            />
          </span>
          <span className="pheakkornyMbmFieldHint">{USERNAME_HINT}. You'll use it to log in.</span>
        </label>

        <label className="pheakkornyMbmField">
          <span>Email</span>
          <span className="pheakkornyMbmInputIcon">
            <Mail size={16} />
            <input type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
          </span>
        </label>

        <div className="pheakkornyMbmFormRow">
          <label className="pheakkornyMbmField">
            <span>Password</span>
            <input type="password" required minLength={8} autoComplete="new-password" value={form.password} onChange={set('password')} />
          </label>
          <label className="pheakkornyMbmField">
            <span>Confirm</span>
            <input type="password" required autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
          </label>
        </div>
        <div className="pheakkornyMbmField">
          <label className="pheakkornyMbmFieldLabel" htmlFor="register-currency">
            Currency
          </label>
          <Select
            id="register-currency"
            value={form.currency}
            onChange={(currency) => setForm((f) => ({ ...f, currency }))}
            options={CURRENCY_OPTIONS}
          />
        </div>
        <button className="pheakkornyMbmBtn pheakkornyMbmBtnPrimary pheakkornyMbmBtnLg pheakkornyMbmBtnBlock" disabled={busy}>
          {busy ? 'Sending code…' : 'Create account'}
        </button>
      </form>
      <AuthFooter>
        Already have an account? <Link to="/login">Log in</Link>
      </AuthFooter>
    </AuthLayout>
  );
}
