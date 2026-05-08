import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useResetPassword, useVerifyCode, useChangePassword } from '../api/auth.mutation';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';

type Step = 'email' | 'code' | 'password' | 'done';

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const resetPwd  = useResetPassword();
  const verifyCode = useVerifyCode();
  const changePwd  = useChangePassword();

  const handleEmail = (e: React.FormEvent) => {
    e.preventDefault();
    resetPwd.mutate({ email }, {
      onSuccess: (d) => {
        if (d.status >= 400) toast.error(d.message);
        else { toast.success('Code sent to your email'); setStep('code'); }
      },
      onError: (err) => toast.error(err.message),
    });
  };

  const handleCode = (e: React.FormEvent) => {
    e.preventDefault();
    verifyCode.mutate({ email, code }, {
      onSuccess: (d) => {
        if (d.status >= 400) toast.error(d.message);
        else { toast.success('Code verified'); setStep('password'); }
      },
      onError: (err) => toast.error(err.message),
    });
  };

  const handlePassword = (e: React.FormEvent) => {
    e.preventDefault();
    changePwd.mutate({ email, newPassword }, {
      onSuccess: (d) => {
        if (d.status >= 400) toast.error(d.message);
        else { toast.success('Password changed!'); setStep('done'); }
      },
      onError: (err) => toast.error(err.message),
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-stone-100 to-teal-50 px-6">
      <div className="w-full max-w-sm">
        <Link to="/login" className="mb-8 flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800">
          <ArrowLeft size={16} /> Back to login
        </Link>

        {step === 'email' && (
          <>
            <h1 className="mb-2 text-2xl font-bold text-stone-900">Forgot password</h1>
            <p className="mb-6 text-stone-500">Enter your email and we'll send a reset code.</p>
            <form onSubmit={handleEmail} className="space-y-4">
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
              <button type="submit" disabled={resetPwd.isPending}
                className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                {resetPwd.isPending ? 'Sending…' : 'Send code'}
              </button>
            </form>
          </>
        )}

        {step === 'code' && (
          <>
            <h1 className="mb-2 text-2xl font-bold text-stone-900">Enter code</h1>
            <p className="mb-6 text-stone-500">Check your inbox at <strong>{email}</strong>.</p>
            <form onSubmit={handleCode} className="space-y-4">
              <input required value={code} onChange={(e) => setCode(e.target.value)}
                placeholder="6-digit code"
                className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
              <button type="submit" disabled={verifyCode.isPending}
                className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                {verifyCode.isPending ? 'Verifying…' : 'Verify code'}
              </button>
            </form>
          </>
        )}

        {step === 'password' && (
          <>
            <h1 className="mb-2 text-2xl font-bold text-stone-900">New password</h1>
            <p className="mb-6 text-stone-500">Choose a strong password.</p>
            <form onSubmit={handlePassword} className="space-y-4">
              <input type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100" />
              <button type="submit" disabled={changePwd.isPending}
                className="w-full rounded-lg bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-60">
                {changePwd.isPending ? 'Saving…' : 'Save password'}
              </button>
            </form>
          </>
        )}

        {step === 'done' && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-2xl">✓</div>
            <h1 className="mb-2 text-2xl font-bold text-stone-900">All done!</h1>
            <p className="mb-6 text-stone-500">Your password has been reset.</p>
            <Link to="/login" className="block w-full rounded-lg bg-teal-600 py-2.5 text-center text-sm font-semibold text-white hover:bg-teal-700">
              Back to login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
