import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

function Stars({ value }) {
  return <span className="text-amber-500">{'★'.repeat(value)}<span className="text-gray-300">{'★'.repeat(5 - value)}</span></span>;
}

export default function SkillDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [skill, setSkill] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState('');
  const [stars, setStars] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const [s, r] = await Promise.all([api(`/skills/${id}`), api(`/skills/${id}/reviews`)]);
      setSkill(s);
      setReviews(r);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => { load(); }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    setReviewError('');
    setSubmitting(true);
    try {
      await api(`/skills/${id}/reviews`, { method: 'POST', body: { stars: Number(stars), comment } });
      setComment('');
      setStars(5);
      await load();
    } catch (err) {
      setReviewError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      await api(`/skills/${id}`, { method: 'DELETE' });
      navigate('/');
    } catch (e) {
      setError(e.message);
    }
  };

  if (error) return <p className="py-10 text-center text-red-600">{error}</p>;
  if (!skill) return <p className="text-gray-500">Loading...</p>;

  const isOwner = user?.id === skill.owner.id;
  const waPhone = skill.owner.phone.replace(/\D/g, '');
  const waText = encodeURIComponent(`Hi ${skill.owner.name}, I found your "${skill.title}" listing on SkillConnect.`);

  return (
    <div className="space-y-8">
      <div className="overflow-hidden rounded-2xl border bg-white">
        {skill.photoUrl && <img src={skill.photoUrl} alt={skill.title} className="h-56 w-full object-cover sm:h-72" />}
        <div className="space-y-3 p-5">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">{skill.category}</span>
          <h1 className="text-2xl font-bold">{skill.title}</h1>
          <p className="text-gray-600">{skill.area}, {skill.city}</p>
          <p className="text-lg font-semibold">{skill.price != null ? `From R${skill.price}` : 'Ask for a quote'}</p>
          <p className="text-sm text-amber-500">
            {skill.reviewCount ? `★ ${skill.avgRating} · ${skill.reviewCount} review${skill.reviewCount === 1 ? '' : 's'}` : 'No reviews yet'}
          </p>
          <p className="whitespace-pre-line text-gray-800">{skill.description}</p>
          <p className="text-sm text-gray-500">Posted by <span className="font-medium text-gray-800">{skill.owner.name}</span></p>

          <div className="flex flex-col gap-2 pt-2 sm:flex-row">
            <a
              href={`https://wa.me/${waPhone}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-green-500 px-5 py-3 text-sm font-semibold text-white hover:bg-green-600"
            >
              Chat on WhatsApp
            </a>
            {(isOwner || user?.role === 'ADMIN') && (
              <>
                {isOwner && <Link to={`/edit-skill/${skill.id}`} className="btn-outline">Edit</Link>}
                <button onClick={remove} className="btn-outline !text-red-600">Delete</button>
              </>
            )}
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Reviews</h2>

        {user && !isOwner ? (
          <form onSubmit={submitReview} className="space-y-2 rounded-xl border bg-white p-4">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Your rating</label>
              <select className="input !w-24" value={stars} onChange={(e) => setStars(e.target.value)}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
              </select>
            </div>
            <textarea className="input" rows={3} required minLength={3} placeholder="Share your experience" value={comment} onChange={(e) => setComment(e.target.value)} />
            {reviewError && <p className="text-sm text-red-600">{reviewError}</p>}
            <button className="btn" disabled={submitting}>{submitting ? 'Posting...' : 'Post review'}</button>
          </form>
        ) : !user ? (
          <p className="text-sm text-gray-500"><Link to="/login" className="text-brand-600 underline">Log in</Link> to leave a review.</p>
        ) : null}

        {reviews.length === 0 && <p className="text-gray-500">No reviews yet.</p>}
        <ul className="space-y-3">
          {reviews.map((r) => (
            <li key={r.id} className="rounded-xl border bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">{r.giver.name}</span>
                <Stars value={r.stars} />
              </div>
              <p className="mt-1 text-gray-700">{r.comment}</p>
              <p className="mt-1 text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString()}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
