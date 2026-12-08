import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 border-b bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <Link to="/" className="text-xl font-bold text-brand-600">
          Skill<span className="text-gray-900">Connect</span>
        </Link>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Link to="/search" className="px-2 py-1 font-medium hover:text-brand-600">Find skills</Link>
          {user?.role === 'WORKER' && (
            <Link to="/create-skill" className="px-2 py-1 font-medium hover:text-brand-600">Post a skill</Link>
          )}
          {user ? (
            <>
              <span className="hidden text-gray-500 sm:inline">Hi, {user.name.split(' ')[0]}</span>
              <button
                className="btn-outline !py-1"
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline !py-1">Log in</Link>
              <Link to="/register" className="btn !py-1">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
