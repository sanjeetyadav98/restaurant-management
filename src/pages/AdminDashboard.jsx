import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, UtensilsCrossed } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';
import RestaurantForm from '../components/RestaurantForm';

export default function AdminDashboard() {
  const { isAdmin, restaurants, deleteRestaurant } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (!isAdmin) return <Navigate to="/login" replace />;

  function handleDelete(id) {
    deleteRestaurant(id);
    setConfirmDelete(null);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Restaurants</h1>
          <p className="text-sm text-gray-500 mt-0.5">{restaurants.length} {restaurants.length === 1 ? 'restaurant' : 'restaurants'} total</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
        >
          <Plus size={16} /> Add Restaurant
        </button>
      </div>

      {restaurants.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <UtensilsCrossed size={36} className="mx-auto mb-3 opacity-30" />
          <p>No restaurants yet. Add your first one.</p>
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
          {restaurants.map((r, i) => (
            <div
              key={r.id}
              className={`flex items-center gap-4 px-5 py-4 ${i < restaurants.length - 1 ? 'border-b border-gray-100' : ''}`}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                {r.image
                  ? <img src={r.image} alt={r.name} className="w-full h-full object-cover" />
                  : <div className="w-full h-full flex items-center justify-center text-gray-300"><UtensilsCrossed size={20} /></div>
                }
              </div>

              <div className="flex-1 min-w-0">
                <Link to={`/admin/restaurants/${r.id}`} className="font-medium text-gray-900 text-sm hover:text-orange-600 transition-colors">
                  {r.name}
                </Link>
                <p className="text-xs text-gray-400 mt-0.5">{r.cuisine} · {r.dishes.length} {r.dishes.length === 1 ? 'dish' : 'dishes'}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setEditing(r)}
                  className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => setConfirmDelete(r)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && (
        <Modal title="Add Restaurant" onClose={() => setShowAdd(false)}>
          <RestaurantForm onDone={() => setShowAdd(false)} />
        </Modal>
      )}

      {editing && (
        <Modal title="Edit Restaurant" onClose={() => setEditing(null)}>
          <RestaurantForm restaurant={editing} onDone={() => setEditing(null)} />
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete Restaurant" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm text-gray-600 mb-5">
            Are you sure you want to delete <strong>{confirmDelete.name}</strong>? This will also remove all its dishes.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setConfirmDelete(null)}
              className="flex-1 text-sm px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => handleDelete(confirmDelete.id)}
              className="flex-1 text-sm px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors"
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
