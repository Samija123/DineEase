import  { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, Coffee, Home as HomeIcon, User, LogOut } from 'lucide-react';
import Footer from '../components/Footer';

export default function Home() {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();

  const featuredItems = [
    { id: 5, name: 'Grilled Salmon', price: 28.99, image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', rating: 4.9 },
    { id: 6, name: 'Wagyu Beef Tenderloin', price: 65.99, image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', rating: 5.0 },
    { id: 11, name: 'Chocolate Lava Cake', price: 14.99, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400', rating: 4.7 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50">
      <nav className="bg-brown-800 shadow-lg p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link to="/home" className="text-2xl font-bold text-beige-100 flex items-center gap-2">
            <HomeIcon className="w-6 h-6" />
            DineEase
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/menu" className="text-beige-100 hover:text-amber-400">Menu</Link>
            {user && (
              <>
                <span className="text-beige-100">Welcome, {user.name}</span>
                <Link to="/profile" className="text-beige-100 hover:text-amber-400">
                  <User className="w-5 h-5" />
                </Link>
              </>
            )}
            <Link to="/checkout" className="text-beige-100 hover:text-amber-400 relative">
              <ShoppingCart className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {getTotalItems()}
                </span>
              )}
            </Link>
            {user ? (
              <button onClick={logout} className="text-red-400 hover:text-red-300">
                <LogOut className="w-5 h-5" />
              </button>
            ) : (
              <Link to="/login" className="bg-brown-700 text-beige-100 px-4 py-2 rounded-lg">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-brown-900 mb-4">Welcome to DineEase</h1>
          <p className="text-xl text-brown-600 max-w-2xl mx-auto">
            Discover our exquisite menu crafted with the finest ingredients and exceptional culinary expertise
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Coffee className="w-12 h-12 text-brown-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brown-900 mb-2">Fresh Ingredients</h3>
            <p className="text-brown-600">Sourced daily from local farms</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Star className="w-12 h-12 text-amber-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brown-900 mb-2">5-Star Experience</h3>
            <p className="text-brown-600">Award-winning culinary excellence</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <ShoppingCart className="w-12 h-12 text-brown-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-brown-900 mb-2">Easy Ordering</h3>
            <p className="text-brown-600">Simple and convenient ordering process</p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-brown-900 mb-8 text-center">Featured Dishes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.map(item => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-brown-900">{item.name}</h3>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-brown-600 ml-1">{item.rating}</span>
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-amber-700">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            to="/menu"
            className="bg-brown-700 hover:bg-brown-800 text-beige-100 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Explore Full Menu
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
 