import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
import SkillCard from '../components/SkillCard.jsx';

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/skills?limit=8')
      .then(setSkills)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const onSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (search.trim()) p.set('search', search.trim());
    if (city.trim()) p.set('city', city.trim());
    navigate(`/search?${p.toString()}`);
  };

  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-brand-500 p-6 text-white sm:p-10">
        <h1 className="text-2xl font-bold sm:text-4xl">Find trusted local skills, fast.</h1>
        <p className="mt-2 text-brand-100">Electricians, plumbers, mechanics, hairdressers, tutors and more. Contact them on WhatsApp.</p>
        <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input className="input sm:flex-1" placeholder="What do you need? e.g. plumber" value={search} onChange={(e) => setSearch(e.target.value)} />
          <input className="input sm:w-56" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
          <button className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-semibold text-white hover:bg-black">Search</button>
        </form>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Popular skills</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/search?category=${encodeURIComponent(c)}`} className="rounded-full border bg-white px-4 py-1.5 text-sm font-medium hover:border-brand-500 hover:text-brand-600">
              {c}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Latest listings</h2>
        {loading && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && !error && skills.length === 0 && <p className="text-gray-500">No listings yet. Be the first to post a skill!</p>}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => <SkillCard key={s.id} skill={s} />)}
        </div>
      </section>
    </div>
  );
}
