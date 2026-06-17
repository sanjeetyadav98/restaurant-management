import { useState } from 'react';
import { useApp } from '../context/AppContext';

const CUISINES = ['Italian', 'Japanese', 'Chinese', 'Indian', 'Mexican', 'American', 'French', 'Thai', 'Mediterranean', 'Other'];

export default function RestaurantForm({ restaurant, onDone }) {
  const { addRestaurant, updateRestaurant } = useApp();
  const [form, setForm] = useState({
    name: restaurant?.name ?? '',
    cuisine: restaurant?.cuisine ?? '',
    description: restaurant?.description ?? '',
    image: restaurant?.image ?? '',
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.cuisine) e.cuisine = 'Cuisine is required.';
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    if (restaurant) {
      updateRestaurant(restaurant.id, form);
    } else {
      addRestaurant(form);
    }
    onDone();
  }

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: undefined }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Restaurant Name *</label>
        <input
          type="text"
          value={form.name}
          onChange={e => set('name', e.target.value)}
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
          placeholder="e.g. The Golden Fork"
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Cuisine *</label>
        <select
          value={form.cuisine}
          onChange={e => set('cuisine', e.target.value)}
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition bg-white"
        >
          <option value="">Select cuisine</option>
          {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.cuisine && <p className="text-xs text-red-500 mt-1">{errors.cuisine}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Description</label>
        <textarea
          value={form.description}
          onChange={e => set('description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition resize-none"
          placeholder="A short description of the restaurant..."
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-600 mb-1.5">Cover Image URL</label>
        <input
          type="url"
          value={form.image}
          onChange={e => set('image', e.target.value)}
          className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
          placeholder="https://..."
        />
      </div>

      <div className="flex gap-3 pt-1">
        <button type="button" onClick={onDone} className="flex-1 text-sm px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
          Cancel
        </button>
        <button type="submit" className="flex-1 text-sm px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl transition-colors font-medium">
          {restaurant ? 'Save Changes' : 'Add Restaurant'}
        </button>
      </div>
    </form>
  );
}
