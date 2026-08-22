import { Link, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { useDeleteScooter, useScooter } from '../../api/scooterApi';
import useAuth from '../../hooks/useAuth';

export default function ScooterDetails() {
  const navigate = useNavigate();
  const { userId } = useAuth();
  const { scooterId } = useParams();
  const { scooter } = useScooter(scooterId);
  const { deleteScooter } = useDeleteScooter();

  const isOwner = userId === scooter?._ownerId;

  const scooterDeleteClickHandler = async () => {
    const hasConfirm = confirm(`Are you sure you want to delete ${scooter.title}?`);
    if (!hasConfirm) return;

    try {
      await deleteScooter(scooterId);
      toast.success('Scooter deleted successfully!');
      navigate('/market');
    } catch (err) {
      toast.error(err.message || 'Failed to delete scooter.');
    }
  };

  if (!scooter) return null;

  return (
    <section className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-slate-100 px-4 py-10">
      <article className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src={scooter.imageUrl}
          alt={scooter.title}
          className="h-[300px] w-full object-contain bg-slate-50"
        />

        <div className="p-6">
          <h1 className="mb-4 text-3xl font-bold text-slate-900">{scooter.title}</h1>
          <p className="mb-2 text-lg text-slate-700"><strong>Brand:</strong> {scooter.brand}</p>
          <p className="mb-2 text-lg text-slate-700"><strong>Model:</strong> {scooter.model}</p>
          <p className="mb-4 text-lg text-slate-700"><strong>Price:</strong> {scooter.price} BGN</p>
          <p className="text-base leading-7 text-slate-600">{scooter.description}</p>

          {isOwner && (
            <div className="mt-6 flex justify-center gap-3">
              <Link
                to={`/market/${scooterId}/edit`}
                className="rounded-lg border border-sky-600 bg-white px-5 py-2.5 font-semibold text-sky-700 transition hover:bg-sky-50"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={scooterDeleteClickHandler}
                className="rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
