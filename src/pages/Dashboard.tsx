import  { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please sign in to access your dashboard</h2>
          <Link to="/login" className="bg-brown-700 text-white px-6 py-3 rounded-lg">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50">
      <nav className="bg-brown-800 shadow-lg p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link to="/home" className="text-2xl font-bold text-beige-100 flex items-center gap-2">
            <Home className="w-6 h-6" />
            DineEase
          </Link>
          <h1 className="text-3xl font-bold text-beige-100">Dashboard</h1>
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-brown-900 mb-4">Welcome, {user.name}!</h2>
          <p className="text-brown-600 mb-6">Manage your restaurant experience from here.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/menu"
              className="bg-brown-100 hover:bg-brown-200 p-6 rounded-lg text-center transition-colors"
            >
              <h3 className="font-bold text-brown-900 mb-2">Browse Menu</h3>
              <p className="text-brown-600 text-sm">Explore our delicious offerings</p>
            </Link>
            
            <Link
              to="/orders"
              className="bg-brown-100 hover:bg-brown-200 p-6 rounded-lg text-center transition-colors"
            >
              <h3 className="font-bold text-brown-900 mb-2">My Orders</h3>
              <p className="text-brown-600 text-sm">Track your order status</p>
            </Link>
            
            <Link
              to="/profile"
              className="bg-brown-100 hover:bg-brown-200 p-6 rounded-lg text-center transition-colors"
            >
              <h3 className="font-bold text-brown-900 mb-2">Profile</h3>
              <p className="text-brown-600 text-sm">Manage your account</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
 