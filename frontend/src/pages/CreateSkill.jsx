import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';

const empty = { title: '', category: CATEGORIES[0], description: '', area: '', city: '', price: '', photoUrl: '' };

export default function CreateSkill() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    api(`/skills/${id}`)
      .then((s) =>
        setForm({
          title: s.title,
          category: s.category,
          description: s.description,
          area: s.area,
          city: s.city,
          price: s.price ?? '',
          photoUrl: s.photoUrl ?? '',
        }),
      )
      .catch((e) => setError(e.message));
  }, [id]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const body = {
      title: form.title.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      area: form.area.trim(),
      city: form.city.trim(),
    };
    if (form.price !== '') body.price = Number(form.price);
    if (form.photoUrl.trim()) body.photoUrl = form.photoUrl.trim();
    try {
      const saved = await api(id ? `/skills/${id}` : '/skills', { method: id ? 'PUT' : 'POST', body });
      navigate(`/skills/${saved.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-3 rounded-2xl border bg-white p-5">
      <h1 className="text-xl font-bold">{id ? 'Edit your skill' : 'Post a skill'}</h1>
      <input className="input" placeholder="Title, e.g. Qualified residential electrician" required minLength={3} value={form.title} onChange={set('title')} />
      <input className="input" list="categories" placeholder="Category" required value={form.category} onChange={set('category')} />
      <datalist id="categories">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
      <textarea className="input" rows={5} placeholder="Describe what you offer, experience, tools, availability (min 10 characters)" required minLength={10} value={form.description} onChange={set('description')} />
      <div className="grid grid-cols-2 gap-2">
        <input className="input" placeholder="Area / suburb" required value={form.area} onChange={set('area')} />
        <input className="input" placeholder="City" required value={form.city} onChange={set('city')} />
      </div>
      <input className="input" type="number" min="0" placeholder="Starting price in Rand (optional)" value={form.price} onChange={set('price')} />
      <input className="input" type="url" placeholder="Photo URL (optional)" value={form.photoUrl} onChange={set('photoUrl')} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button className="btn w-full" disabled={loading}>{loading ? 'Saving...' : id ? 'Save changes' : 'Publish skill'}</button>
    </form>
  );
}
