import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function RestaurantMenu() {
  const { id } = useParams();
  const { restaurants, CATEGORIES } = useApp();
  const restaurant = restaurants.find(r => r.id === id);

  if (!restaurant) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400 text-lg">Restaurant not found.</p>
        <Link to="/" className="text-orange-500 text-sm mt-2 inline-block hover:underline">← Back to restaurants</Link>
      </div>
    );
  }

  const groupedDishes = CATEGORIES.reduce((acc, cat) => {
    const dishes = restaurant.dishes.filter(d => d.category === cat);
    if (dishes.length > 0) acc[cat] = dishes;
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors">
        <ArrowLeft size={16} /> All Restaurants
      </Link>

      {restaurant.image && (
        <div className="h-56 rounded-2xl overflow-hidden mb-8 bg-gray-100">
          <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="mb-8">
        <div className="flex items-start gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
            <span className="text-sm font-medium text-orange-500 bg-orange-50 px-2.5 py-0.5 rounded-full mt-1 inline-block">
              {restaurant.cuisine}
            </span>
          </div>
        </div>
        {restaurant.description && (
          <p className="text-gray-500 mt-3 text-sm leading-relaxed">{restaurant.description}</p>
        )}
      </div>

      {Object.keys(groupedDishes).length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <UtensilsCrossed size={36} className="mx-auto mb-3 opacity-30" />
          <p>No dishes on the menu yet.</p>
        </div>
      ) : (
        <div className="space-y-10">
          {Object.entries(groupedDishes).map(([category, dishes]) => (
            <section key={category}>
              <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">{category}</h2>
              <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl overflow-hidden bg-white">
                {dishes.map(dish => (
                  <div key={dish.id} className="flex items-start justify-between gap-4 px-5 py-4">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{dish.name}</p>
                      {dish.description && <p className="text-xs text-gray-500 mt-0.5">{dish.description}</p>}
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-gray-900">${Number(dish.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
