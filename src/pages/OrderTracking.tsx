import  { Link } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { Home, Clock, CheckCircle } from 'lucide-react';

export default function OrderTracking() {
  const { orders } = useOrder();
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brown-900 mb-4">Please sign in to view your orders</h2>
          <Link to="/login" className="bg-brown-700 text-beige-100 px-6 py-3 rounded-lg">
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
          <h1 className="text-3xl font-bold text-beige-100">My Orders</h1>
          <Link to="/profile" className="text-beige-100 hover:text-amber-400">Profile</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-8">
        {orders.length === 0 ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-brown-900 mb-4">No orders yet</h2>
            <p className="text-brown-600 mb-6">Start by browsing our delicious menu!</p>
            <Link to="/menu" className="bg-brown-700 text-beige-100 px-6 py-3 rounded-lg">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-brown-900">Order #{order.id}</h3>
                    <p className="text-brown-600">{new Date(order.orderDate).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {order.status === 'completed' ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-600" />
                    )}
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      order.status === 'completed' ? 'bg-green-100 text-green-800' :
                      order.status === 'ready' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'preparing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-brown-600">
                      <span>{item.name} x{item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4 flex justify-between items-center">
                  <span className="text-lg font-bold text-brown-900">Total: ${order.total.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
 