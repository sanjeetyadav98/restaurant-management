import { Link } from 'react-router-dom';
import { ChevronRight, UtensilsCrossed } from 'lucide-react';

export default function RestaurantCard({ restaurant, adminMode = false }) {
  const href = adminMode ? `/admin/restaurants/${restaurant.id}` : `/restaurants/${restaurant.id}`;

  return (
    <Link to={href} className="group block bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md hover:border-gray-300 transition-all duration-200">
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        {restaurant.image ? (
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <UtensilsCrossed size={40} />
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-gray-900 text-base leading-snug">{restaurant.name}</h3>
            <span className="text-xs font-medium text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full mt-1 inline-block">
              {restaurant.cuisine}
            </span>
          </div>
          <ChevronRight size={18} className="text-gray-400 mt-0.5 shrink-0 group-hover:text-orange-500 transition-colors" />
        </div>
        {restaurant.description && (
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">{restaurant.description}</p>
        )}
        <p className="text-xs text-gray-400 mt-3">{restaurant.dishes.length} {restaurant.dishes.length === 1 ? 'dish' : 'dishes'}</p>
      </div>
    </Link>
  );
}
