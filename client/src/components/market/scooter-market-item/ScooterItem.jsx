import { Link } from 'react-router-dom';

export default function ScooterItem({ _id, brand, model, imageUrl, price }) {
  return (
    <article className="m-1 flex h-[400px] w-[250px] flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <h2 className="text-center text-xl font-semibold text-slate-800">{brand} {model}</h2>
      <img
        src={imageUrl}
        alt={`${brand} ${model}`}
        className="mb-2 h-44 w-full rounded-xl border border-slate-100 bg-slate-50 object-contain"
      />
      <p className="mb-3 text-base font-medium text-slate-700">Price: {price} BGN</p>
      <Link
        to={`/market/${_id}/details`}
        className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-sky-700"
      >
        Details
      </Link>
    </article>
  );
}
