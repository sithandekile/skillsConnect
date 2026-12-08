import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
import SkillCard from '../components/SkillCard.jsx';

const fromParams = (p) => ({
  search: p.get('search') || '',
  category: p.get('category') || '',
  city: p.get('city') || '',
  area: p.get('area') || '',
});

export default function Search() {
  const [params, setParams] = useSearchParams();
  const [form, setForm] = useState(fromParams(params));
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const qs = params.toString();

  useEffect(() => {
    setForm(fromParams(params));
    setLoading(true);
    setError('');
    api(`/skills${qs ? `?${qs}` : ''}`)
      .then(setSkills)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [qs]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    Object.entries(form).forEach(([k, v]) => v.trim() && p.set(k, v.trim()));
    setParams(p);
  };

  return (
    <div className="space-y-5">
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        <input className="input sm:col-span-2" placeholder="Search skills" value={form.search} onChange={set('search')} />
        <select className="input" value={form.category} onChange={set('category')}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input className="input" placeholder="City" value={form.city} onChange={set('city')} />
        <input className="input" placeholder="Area / suburb" value={form.area} onChange={set('area')} />
        <button className="btn sm:col-span-5">Search</button>
      </form>

      {loading && <p className="text-gray-500">Searching...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && <p className="text-sm text-gray-500">{skills.length} result{skills.length === 1 ? '' : 's'}</p>}
      {!loading && !error && skills.length === 0 && <p className="py-10 text-center text-gray-500">No skills match your search. Try fewer filters.</p>}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => <SkillCard key={s.id} skill={s} />)}
      </div>
    </div>
  );
}
