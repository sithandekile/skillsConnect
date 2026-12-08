import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Search from './pages/Search.jsx';
import SkillDetail from './pages/SkillDetail.jsx';
import CreateSkill from './pages/CreateSkill.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import { useAuth } from './context/AuthContext.jsx';

function WorkerOnly({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'WORKER') return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/skills/:id" element={<SkillDetail />} />
          <Route path="/create-skill" element={<WorkerOnly><CreateSkill /></WorkerOnly>} />
          <Route path="/edit-skill/:id" element={<WorkerOnly><CreateSkill /></WorkerOnly>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<p className="py-20 text-center text-gray-500">Page not found.</p>} />
        </Routes>
      </main>
    </>
  );
}
