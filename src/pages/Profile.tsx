import  { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { User, Mail, MapPin, Phone, Home, Star } from 'lucide-react';

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { orders } = useOrder();
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    allergies: user?.allergies || []
  });
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  const commonAllergies = ['Dairy', 'Eggs', 'Fish', 'Shellfish', 'Nuts', 'Peanuts', 'Gluten', 'Soy'];

  const handleSave = () => {
    updateProfile(profileData);
    alert('Profile updated successfully!');
  };

  const handleAllergyToggle = (allergy: string) => {
    setProfileData(prev => ({
      ...prev,
      allergies: prev.allergies.includes(allergy)
        ? prev.allergies.filter(a => a !== allergy)
        : [...prev.allergies, allergy]
    }));
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-brown-900 mb-4">Please sign in to view your profile</h2>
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
          <h1 className="text-3xl font-bold text-beige-100">Profile</h1>
          <Link to="/orders" className="text-beige-100 hover:text-amber-400">
            My Orders
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Profile Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-brown-400" />
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-brown-400" />
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 w-5 h-5 text-brown-400" />
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500"
                      placeholder="Enter your phone"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-brown-400" />
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500"
                      placeholder="Enter your address"
                    />
                  </div>
                </div>
              </div>
              <button
                onClick={handleSave}
                className="mt-6 w-full bg-brown-700 hover:bg-brown-800 text-beige-100 py-3 rounded-lg font-semibold transition-colors"
              >
                Update Profile
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Allergies & Dietary Restrictions</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {commonAllergies.map(allergy => (
                  <button
                    key={allergy}
                    onClick={() => handleAllergyToggle(allergy)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      profileData.allergies.includes(allergy)
                        ? 'bg-red-100 border-red-300 text-red-700'
                        : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {allergy}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Leave a Review</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(rating => (
                      <button
                        key={rating}
                        onClick={() => setReviewData({...reviewData, rating})}
                        className={`p-2 ${rating <= reviewData.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-700 mb-2">Comment</label>
                  <textarea
                    value={reviewData.comment}
                    onChange={(e) => setReviewData({...reviewData, comment: e.target.value})}
                    className="w-full p-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500"
                    rows={4}
                    placeholder="Share your experience..."
                  />
                </div>
                <button className="bg-brown-700 hover:bg-brown-800 text-beige-100 px-6 py-2 rounded-lg">
                  Submit Review
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Recent Orders</h2>
              {orders.length === 0 ? (
                <p className="text-brown-600">No orders yet</p>
              ) : (
                <div className="space-y-4">
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} className="border border-brown-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-semibold text-brown-900">Order #{order.id}</span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          order.status === 'completed' ? 'bg-green-100 text-green-800' :
                          order.status === 'ready' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-brown-600">${order.total.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <button
                onClick={logout}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 