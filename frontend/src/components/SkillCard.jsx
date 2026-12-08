import { Link } from 'react-router-dom';

export default function SkillCard({ skill }) {
  return (
    <Link
      to={`/skills/${skill.id}`}
      className="flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md"
    >
      {skill.photoUrl ? (
        <img src={skill.photoUrl} alt={skill.title} className="h-36 w-full object-cover" loading="lazy" />
      ) : (
        <div className="flex h-36 items-center justify-center bg-brand-50 text-4xl font-bold text-brand-500">
          {skill.category.charAt(0).toUpperCase()}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-1 p-3">
        <span className="w-fit rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
          {skill.category}
        </span>
        <h3 className="line-clamp-2 font-semibold">{skill.title}</h3>
        <p className="text-sm text-gray-500">{skill.area}, {skill.city}</p>
        <div className="mt-auto flex items-center justify-between pt-2 text-sm">
          <span className="font-semibold">{skill.price != null ? `R${skill.price}` : 'Ask for quote'}</span>
          <span className="text-amber-500">
            {skill.reviewCount ? `★ ${skill.avgRating} (${skill.reviewCount})` : 'New'}
          </span>
        </div>
      </div>
    </Link>
  );
}
