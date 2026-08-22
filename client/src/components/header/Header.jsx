import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';

const navLinkClasses = 'rounded-md px-3 py-2 text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white';

export default function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-sky-600 shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold tracking-tight text-white">
          Scooters
        </Link>

        <div className="flex items-center gap-2">
          <Link to="/" className={navLinkClasses}>Home</Link>
          <Link to="/market" className={navLinkClasses}>Market</Link>
          <Link to="/contacts" className={navLinkClasses}>Contacts</Link>

          {isAuthenticated ? (
            <>
              <Link to="/market/create" className={navLinkClasses}>Create</Link>
              <Link to="/logout" className={navLinkClasses}>Logout</Link>
            </>
          ) : (
            <>
              <Link to="/login" className={navLinkClasses}>Login</Link>
              <Link to="/register" className={navLinkClasses}>Register</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}