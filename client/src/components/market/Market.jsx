import React from 'react';

import ScooterItem from './scooter-market-item/ScooterItem';
import { useScooters } from '../../api/scooterApi';

const Market = () => {
  const { scooters } = useScooters();

  return (
    <section className="min-h-[calc(100vh-180px)] bg-slate-100 px-4 py-10 text-slate-900">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-4xl font-bold">Market</h1>

        {scooters.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-6">
            {scooters.map((scooter) => (
              <ScooterItem key={scooter._id} {...scooter} />
            ))}
          </div>
        ) : (
          <p className="mt-8 text-center text-xl text-slate-600">No scooters available</p>
        )}
      </div>
    </section>
  );
};

export default Market;
