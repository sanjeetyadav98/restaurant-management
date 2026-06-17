import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Modal from '../components/Modal';
import DishForm from '../components/DishForm';

export default function AdminRestaurant() {
  const { id } = useParams();
  const { isAdmin, restaurants, CATEGORIES, deleteDish } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (!isAdmin) return <Navigate to="/login" replace />;

  const restaurant = restaurants.find(r => r.id === id);
  if (!restaurant) return <Navigate to="/admin" replace />;

  const groupedDishes = CATEGORIES.reduce((acc, cat) => {
    const dishes = restaurant.dishes.filter(d => d.category === cat);
    if (dishes.length > 0) acc[cat] = dishes;
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/admin" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors">
        <ArrowLeft size={16} /> All Restaurants
      </Link>

      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
          <span className="text-sm font-medium text-orange-500 bg-orange-50 px-2.5 py-0.5 rounded-full mt-1 inline-block">{restaurant.cuisine}</span>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors shrink-0"
        >
          <Plus size={16} /> Add Dish
        </button>
      </div>

      {restaurant.dishes.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p>No dishes yet. Add your first dish to this menu.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedDishes).map(([category, dishes]) => (
            <section key={category}>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">{category}</h2>
              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100">
                {dishes.map(dish => (
                  <div key={dish.id} className="flex items-start gap-4 px-5 py-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm">{dish.name}</p>
                      {dish.description && <p className="text-xs text-gray-500 mt-0.5">{dish.description}</p>}
                    </div>
                    <span className="text-sm font-semibold text-gray-900 shrink-0">${Number(dish.price).toFixed(2)}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => setEditing(dish)}
                        className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(dish)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {restaurant.dishes.length > 0 && Object.keys(groupedDishes).length === 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden divide-y divide-gray-100">
              {restaurant.dishes.map(dish => (
                <div key={dish.id} className="flex items-start gap-4 px-5 py-4">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">{dish.name}</p>
                    <span className="text-xs text-gray-400">{dish.category}</span>
                    {dish.description && <p className="text-xs text-gray-500 mt-0.5">{dish.description}</p>}
                  </div>
                  <span className="text-sm font-semibold text-gray-900 shrink-0">${Number(dish.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {showAdd && (
        <Modal title="Add Dish" onClose={() => setShowAdd(false)}>
          <DishForm restaurantId={id} onDone={() => setShowAdd(false)} />
        </Modal>
      )}

      {editing && (
        <Modal title="Edit Dish" onClose={() => setEditing(null)}>
          <DishForm restaurantId={id} dish={editing} onDone={() => setEditing(null)} />
        </Modal>
      )}

      {confirmDelete && (
        <Modal title="Delete Dish" onClose={() => setConfirmDelete(null)}>
          <p className="text-sm text-gray-600 mb-5">
            Are you sure you want to remove <strong>{confirmDelete.name}</strong> from the menu?
          </p>
          <div className="flex gap-3">
            <button onClick={() => setConfirmDelete(null)} className="flex-1 text-sm px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button
              onClick={() => { deleteDish(id, confirmDelete.id); setConfirmDelete(null); }}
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
