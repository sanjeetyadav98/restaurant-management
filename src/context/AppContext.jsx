import { createContext, useContext, useState } from 'react';

const CATEGORIES = ['Appetizers', 'Mains', 'Desserts', 'Drinks', 'Sides'];

const INITIAL_RESTAURANTS = [
  {
    id: '1',
    name: 'The Golden Fork',
    cuisine: 'Italian',
    description: 'Authentic Italian cuisine crafted with imported ingredients and timeless recipes.',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    dishes: [
      { id: 'd1', name: 'Bruschetta al Pomodoro', category: 'Appetizers', price: 8.99, description: 'Toasted bread with fresh tomatoes, garlic, and basil.' },
      { id: 'd2', name: 'Tagliatelle al Ragù', category: 'Mains', price: 18.99, description: 'Hand-rolled pasta with slow-cooked Bolognese sauce.' },
      { id: 'd3', name: 'Tiramisu', category: 'Desserts', price: 7.99, description: 'Classic Italian dessert with mascarpone and espresso.' },
      { id: 'd4', name: 'Sparkling Water', category: 'Drinks', price: 3.50, description: 'San Pellegrino sparkling mineral water.' },
    ],
  },
  {
    id: '2',
    name: 'Sakura Garden',
    cuisine: 'Japanese',
    description: 'A serene dining experience featuring traditional Japanese dishes and fresh sushi.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80',
    dishes: [
      { id: 'd5', name: 'Edamame', category: 'Appetizers', price: 5.99, description: 'Steamed salted soybeans.' },
      { id: 'd6', name: 'Salmon Sashimi', category: 'Mains', price: 22.99, description: 'Fresh Atlantic salmon, 8 pieces.' },
      { id: 'd7', name: 'Mochi Ice Cream', category: 'Desserts', price: 6.99, description: 'Assorted mochi with green tea, strawberry, and mango.' },
      { id: 'd8', name: 'Matcha Latte', category: 'Drinks', price: 4.99, description: 'Ceremonial grade matcha with steamed oat milk.' },
    ],
  },
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [restaurants, setRestaurants] = useState(INITIAL_RESTAURANTS);
  const [isAdmin, setIsAdmin] = useState(false);

  function login(username, password) {
    if (username === 'admin' && password === 'admin123') {
      setIsAdmin(true);
      return true;
    }
    return false;
  }

  function logout() {
    setIsAdmin(false);
  }

  function addRestaurant(data) {
    const newRestaurant = { ...data, id: crypto.randomUUID(), dishes: [] };
    setRestaurants(prev => [...prev, newRestaurant]);
    return newRestaurant.id;
  }

  function updateRestaurant(id, data) {
    setRestaurants(prev => prev.map(r => r.id === id ? { ...r, ...data } : r));
  }

  function deleteRestaurant(id) {
    setRestaurants(prev => prev.filter(r => r.id !== id));
  }

  function addDish(restaurantId, dish) {
    const newDish = { ...dish, id: crypto.randomUUID() };
    setRestaurants(prev =>
      prev.map(r => r.id === restaurantId ? { ...r, dishes: [...r.dishes, newDish] } : r)
    );
  }

  function updateDish(restaurantId, dishId, data) {
    setRestaurants(prev =>
      prev.map(r =>
        r.id === restaurantId
          ? { ...r, dishes: r.dishes.map(d => d.id === dishId ? { ...d, ...data } : d) }
          : r
      )
    );
  }

  function deleteDish(restaurantId, dishId) {
    setRestaurants(prev =>
      prev.map(r =>
        r.id === restaurantId ? { ...r, dishes: r.dishes.filter(d => d.id !== dishId) } : r
      )
    );
  }

  return (
    <AppContext.Provider value={{
      restaurants, isAdmin, CATEGORIES,
      login, logout,
      addRestaurant, updateRestaurant, deleteRestaurant,
      addDish, updateDish, deleteDish,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
