import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { saveSession } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', email: '', password: '', role: 'CUSTOMER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api('/auth/register', {
        method: 'POST',
        body: { ...form, phone: form.phone.replace(/[\s-]/g, '') },
      });
      saveSession(data);
      navigate(data.user.role === 'WORKER' ? '/create-skill' : '/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-3 rounded-2xl border bg-white p-5">
      <h1 className="text-xl font-bold">Create account</h1>
      <input className="input" placeholder="Full name" required minLength={2} value={form.name} onChange={set('name')} />
      <div>
        <input className="input" type="tel" placeholder="WhatsApp number e.g. 27821234567" required value={form.phone} onChange={set('phone')} />
        <p className="mt-1 text-xs text-gray-500">Use international format with country code, no leading 0.</p>
      </div>
      <input className="input" type="email" placeholder="Email" required value={form.email} onChange={set('email')} />
      <input className="input" type="password" placeholder="Password (min 6 characters)" required minLength={6} value={form.password} onChange={set('password')} />
      <select className="input" value={form.role} onChange={set('role')}>
        <option value="CUSTOMER">I'm looking for services</option>
        <option value="WORKER">I offer a skill</option>
      </select>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn w-full" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
      <p className="text-center text-sm text-gray-500">Already registered? <Link to="/login" className="text-brand-600 underline">Log in</Link></p>
    </form>
  );
}
