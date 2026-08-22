import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { useLogin } from '../../api/authApi';
import { UserContext } from '../../contexts/UserContext';

export default function Login() {
 const navigate = useNavigate();
 const { userLoginHandler } = useContext(UserContext);
 const { login } = useLogin();

 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [isPending, setIsPending] = useState(false);

 const loginHandler = async (event) => {
   event.preventDefault();
   setIsPending(true);

   try {
     const authData = await login(email, password);
     userLoginHandler(authData);
     toast.success('Successful Login');
     navigate(-1);
   } catch (err) {
     toast.error(err.message || 'Login failed');
   } finally {
     setIsPending(false);
   }
 };

 return (
   <section className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-slate-100 px-4 py-10">
     <form onSubmit={loginHandler} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
       <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">Login</h1>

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
         className="mb-5 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
         required
       />

       <button
         type="submit"
         disabled={isPending}
         className="w-full rounded-lg bg-sky-600 px-4 py-2.5 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-sky-400"
       >
         {isPending ? 'Logging in...' : 'Login'}
       </button>

       <p className="mt-4 text-center text-sm text-slate-600">
         If you don't have a profile, click{' '}
         <Link to="/register" className="font-medium text-sky-700 underline">here</Link>
       </p>
     </form>
   </section>
 );
}
