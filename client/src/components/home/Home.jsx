import React from 'react';
import { Link } from 'react-router-dom';
import { useLatestScooters } from '../../api/scooterApi';

export default function Home() {
  const { latestScooters } = useLatestScooters();

  return (
    <section className="flex min-h-[calc(100vh-180px)] flex-col items-center bg-slate-100 px-4 py-10 text-center text-slate-900">
      <h1 className="mb-8 text-4xl font-bold tracking-tight md:text-5xl">Latest Scooters</h1>

      {latestScooters.length === 0 ? (
        <div className="flex w-full flex-1 items-center justify-center">
          <div className="max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-6 text-lg text-slate-600 shadow-sm">
            No scooters have been added yet. Check back soon!
          </div>
        </div>
      ) : (
        <div className="mt-4 flex w-full flex-wrap justify-center gap-6">
          {latestScooters.map((scooter) => (
            <article
              key={scooter._id}
              className="flex w-full max-w-[280px] flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
            >
              <img
                src={scooter.imageUrl}
                alt={scooter.model}
                className="mb-4 h-44 w-full rounded-xl border border-slate-100 bg-slate-50 object-contain"
              />
              <h2 className="mb-4 text-xl font-semibold text-slate-800">{scooter.model}</h2>
              <Link
                to={`/market/${scooter._id}/details`}
                className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
              >
                Details
              </Link>
            </article>
          ))}
        </div>
      )}

      <p className="mt-10 text-2xl font-medium text-slate-700">Your one-stop solution for all your needs.</p>
    </section>
  );
}
