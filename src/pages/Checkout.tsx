import  { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { Home, Trash } from 'lucide-react';

export default function Checkout() {
  const { cart, removeFromCart, clearCart, getTotalPrice } = useCart();
  const { user } = useAuth();
  const { addOrder } = useOrder();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    addOrder({
      items: cart,
      total: getTotalPrice(),
      status: 'pending'
    });
    
    clearCart();
    setOrderPlaced(true);
    
    setTimeout(() => {
      navigate('/home');
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-brown-900 mb-2">Order Placed!</h2>
          <p className="text-brown-600">Your order has been successfully placed and is being prepared.</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50">
        <nav className="bg-brown-800 shadow-lg p-4">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <Link to="/home" className="text-2xl font-bold text-beige-100 flex items-center gap-2">
              <Home className="w-6 h-6" />
              DineEase
            </Link>
            <h1 className="text-3xl font-bold text-beige-100">Checkout</h1>
            <Link to="/menu" className="text-beige-100 hover:text-amber-400">Back to Menu</Link>
          </div>
        </nav>
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-brown-900 mb-4">Your cart is empty</h2>
            <Link to="/menu" className="bg-brown-700 text-beige-100 px-6 py-3 rounded-lg">
              Browse Menu
            </Link>
          </div>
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
          <h1 className="text-3xl font-bold text-beige-100">Checkout</h1>
          <Link to="/menu" className="text-beige-100 hover:text-amber-400">Back to Menu</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-brown-900 mb-6">Your Order</h2>
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-brown-900">{item.name}</h3>
                    <p className="text-brown-600">Quantity: {item.quantity}</p>
                    <p className="text-amber-700 font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <Trash className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-brown-900 mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-brown-600">Subtotal:</span>
                <span className="font-semibold">${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brown-600">Tax:</span>
                <span className="font-semibold">${(getTotalPrice() * 0.1).toFixed(2)}</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-amber-700">${(getTotalPrice() * 1.1).toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {!user && (
              <p className="text-brown-600 mb-4 text-center">
                Please <Link to="/login" className="text-brown-700 font-semibold">sign in</Link> to place your order
              </p>
            )}
            
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-brown-700 hover:bg-brown-800 text-beige-100 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
            >
              {user ? 'Place Order' : 'Sign In to Order'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
 