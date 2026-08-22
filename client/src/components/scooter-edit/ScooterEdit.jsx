import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { useEditScooter, useScooter } from '../../api/scooterApi';
import useAuth from '../../hooks/useAuth';

export default function ScooterEdit() {
  const navigate = useNavigate();
  const { userId } = useAuth();
  const { scooterId } = useParams();
  const { scooter } = useScooter(scooterId);
  const { edit } = useEditScooter();

  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    model: '',
    imageUrl: '',
    price: '',
    description: '',
  });
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    if (scooter) {
      setFormData({
        title: scooter.title || '',
        brand: scooter.brand || '',
        model: scooter.model || '',
        imageUrl: scooter.imageUrl || '',
        price: scooter.price || '',
        description: scooter.description || '',
      });
    }
  }, [scooter]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const editHandler = async (event) => {
    event.preventDefault();
    setIsPending(true);

    try {
      await edit(scooterId, formData);
      toast.success('Scooter updated successfully!');
      navigate(`/market/${scooterId}/details`);
    } catch (err) {
      toast.error(err.message || 'Failed to update scooter');
    } finally {
      setIsPending(false);
    }
  };

  const isOwner = userId === scooter?.ownerId;
  if (!isOwner) return <Navigate to="/market" />;

  return (
    <section className="flex min-h-[calc(100vh-180px)] items-center justify-center bg-slate-100 px-4 py-10">
      <form onSubmit={editHandler} className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-center text-3xl font-bold text-slate-900">Edit Offer</h1>

        {[
          { label: 'Scooter Title', name: 'title' },
          { label: 'Brand', name: 'brand' },
          { label: 'Model', name: 'model' },
          { label: 'Image URL', name: 'imageUrl' },
        ].map((field) => (
          <div key={field.name} className="mb-4">
            <label className="mb-2 block text-sm font-medium text-slate-700">{field.label}</label>
            <input
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
              required
            />
          </div>
        ))}

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-slate-700">Price</label>
          <input
            name="price"
            type="number"
            min="0"
            value={formData.price}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            required
          />
        </div>

        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-lg bg-sky-600 px-4 py-2.5 font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:bg-sky-400"
        >
          {isPending ? 'Updating...' : 'Edit Scooter'}
        </button>
      </form>
    </section>
  );
}
