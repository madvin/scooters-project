import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useRegister } from '../../api/authApi';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useRegister();
  const { userLoginHandler } = useRegister();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [isPending, setIsPending] = useState(false);

  const registerHandler = async (e) => {
    e.preventDefault();

    if (password !== repeatPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsPending(true);

    try {
      const authData = await register(email, password);
      userLoginHandler(authData);
      toast.success('Registration successful');
      navigate('/');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-slate-100 px-4 py-10">
      <form onSubmit={registerHandler} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">Register</h1>

        <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          required
        />

        <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          required
        />

        <label className="mb-2 block text-sm font-medium text-slate-700">Repeat Password</label>
        <input
          type="password"
          value={repeatPassword}
          onChange={(e) => setRepeatPassword(e.target.value)}
          className="mb-5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          required
        />

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-sky-600 px-4 py-2.5 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-sky-400"
        >
          {isPending ? 'Registering...' : 'Register'}
        </button>

        <p className="mt-4 text-center text-sm text-slate-600">
          If you have a profile, click{' '}
          <Link to="/login" className="font-medium text-sky-700 underline">here</Link>
        </p>
      </form>
    </section>
  );
}
