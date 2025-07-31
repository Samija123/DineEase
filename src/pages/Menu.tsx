import  { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Search, Star, ShoppingCart, Plus, LogOut, Home, Eye } from 'lucide-react';
import Footer from '../components/Footer';

export default function Menu() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const { addToCart, getTotalItems } = useCart();
  const { user, logout } = useAuth();

   const menuItems = [
    // Appetizers
    { id: 1, name: 'Truffle Arancini', description: 'Crispy risotto balls with truffle oil and parmesan', price: 18.99, category: 'appetizers', image: 'https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400', rating: 4.8, ingredients: ['Rice', 'Truffle oil', 'Parmesan', 'Breadcrumbs'], allergens: ['Dairy'] },
    { id: 2, name: 'Lobster Bisque', description: 'Rich and creamy lobster soup with cognac', price: 22.99, category: 'appetizers', image: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?w=400', rating: 4.6, ingredients: ['Lobster', 'Cream', 'Cognac', 'Herbs'], allergens: ['Shellfish', 'Dairy'] },
    { id: 25, name: 'Bruschetta', description: 'Toasted bread with tomatoes and basil', price: 12.99, category: 'appetizers', image: 'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400', rating: 4.4, ingredients: ['Bread', 'Tomatoes', 'Basil', 'Olive oil'], allergens: ['Gluten'] },
    { id: 26, name: 'Stuffed Mushrooms', description: 'Mushrooms filled with herbs and cheese', price: 16.99, category: 'appetizers', image: 'https://images.unsplash.com/photo-1566307534263-3d55585f5dd8?w=400', rating: 4.5, ingredients: ['Mushrooms', 'Cheese', 'Herbs', 'Breadcrumbs'], allergens: ['Dairy', 'Gluten'] },

    // Soups
    { id: 27, name: 'French Onion Soup', description: 'Classic soup with caramelized onions and cheese', price: 14.99, category: 'soups', image: 'https://images.unsplash.com/photo-1547573854-74d2a71d0826?w=400', rating: 4.7, ingredients: ['Onions', 'Broth', 'Cheese', 'Bread'], allergens: ['Dairy', 'Gluten'] },
    { id: 28, name: 'Tomato Basil Soup', description: 'Creamy tomato soup with fresh basil', price: 11.99, category: 'soups', image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400', rating: 4.3, ingredients: ['Tomatoes', 'Basil', 'Cream', 'Onion'], allergens: ['Dairy'] },
    { id: 29, name: 'Chicken Noodle Soup', description: 'Hearty soup with tender chicken and noodles', price: 13.99, category: 'soups', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400', rating: 4.6, ingredients: ['Chicken', 'Noodles', 'Vegetables', 'Broth'], allergens: ['Gluten'] },

    // Salads
    { id: 30, name: 'Caesar Salad', description: 'Classic romaine lettuce with caesar dressing', price: 15.99, category: 'salads', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', rating: 4.5, ingredients: ['Romaine lettuce', 'Parmesan', 'Croutons', 'Caesar dressing'], allergens: ['Dairy', 'Eggs', 'Gluten'] },
    { id: 31, name: 'Greek Salad', description: 'Fresh vegetables with feta cheese and olives', price: 16.99, category: 'salads', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400', rating: 4.4, ingredients: ['Tomatoes', 'Cucumber', 'Feta cheese', 'Olives'], allergens: ['Dairy'] },
    { id: 32, name: 'Quinoa Salad', description: 'Healthy quinoa with mixed vegetables', price: 17.99, category: 'salads', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400', rating: 4.3, ingredients: ['Quinoa', 'Vegetables', 'Herbs', 'Olive oil'], allergens: [] },

    // Main Courses
    { id: 5, name: 'Grilled Salmon', description: 'Fresh Atlantic salmon with herbs and lemon', price: 28.99, category: 'main', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', rating: 4.9, ingredients: ['Salmon', 'Lemon', 'Herbs', 'Olive oil'], allergens: ['Fish'] },
    { id: 6, name: 'Wagyu Beef Tenderloin', description: 'Premium cut with roasted vegetables', price: 65.99, category: 'main', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', rating: 5.0, ingredients: ['Wagyu beef', 'Vegetables', 'Herbs', 'Butter'], allergens: ['Dairy'] },
    { id: 33, name: 'Chicken Parmesan', description: 'Breaded chicken with marinara and mozzarella', price: 24.99, category: 'main', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400', rating: 4.7, ingredients: ['Chicken', 'Breadcrumbs', 'Marinara', 'Mozzarella'], allergens: ['Dairy', 'Gluten'] },
    { id: 34, name: 'Lamb Chops', description: 'Grilled lamb chops with mint sauce', price: 34.99, category: 'main', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', rating: 4.8, ingredients: ['Lamb', 'Mint', 'Herbs', 'Garlic'], allergens: [] },

    // Pasta
    { id: 35, name: 'Spaghetti Carbonara', description: 'Classic pasta with eggs, cheese, and pancetta', price: 19.99, category: 'pasta', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400', rating: 4.6, ingredients: ['Spaghetti', 'Eggs', 'Parmesan', 'Pancetta'], allergens: ['Gluten', 'Dairy', 'Eggs'] },
    { id: 36, name: 'Fettuccine Alfredo', description: 'Creamy pasta with parmesan cheese', price: 18.99, category: 'pasta', image: 'https://images.unsplash.com/photo-1563379091339-03246963d771?w=400', rating: 4.5, ingredients: ['Fettuccine', 'Cream', 'Parmesan', 'Butter'], allergens: ['Gluten', 'Dairy'] },
    { id: 37, name: 'Penne Arrabbiata', description: 'Spicy tomato sauce with penne pasta', price: 16.99, category: 'pasta', image: 'https://images.unsplash.com/photo-1572441713132-51c75654db73?w=400', rating: 4.4, ingredients: ['Penne', 'Tomatoes', 'Chili', 'Garlic'], allergens: ['Gluten'] },

    // Pizza
    { id: 38, name: 'Margherita Pizza', description: 'Classic pizza with tomato, mozzarella, and basil', price: 22.99, category: 'pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', rating: 4.7, ingredients: ['Dough', 'Tomato sauce', 'Mozzarella', 'Basil'], allergens: ['Gluten', 'Dairy'] },
    { id: 39, name: 'Pepperoni Pizza', description: 'Classic pizza with pepperoni and cheese', price: 24.99, category: 'pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400', rating: 4.6, ingredients: ['Dough', 'Tomato sauce', 'Mozzarella', 'Pepperoni'], allergens: ['Gluten', 'Dairy'] },
    { id: 40, name: 'Vegetarian Pizza', description: 'Pizza with mixed vegetables and cheese', price: 23.99, category: 'pizza', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400', rating: 4.4, ingredients: ['Dough', 'Vegetables', 'Mozzarella', 'Herbs'], allergens: ['Gluten', 'Dairy'] },

    // Seafood
    { id: 41, name: 'Lobster Thermidor', description: 'Luxury lobster dish with cream sauce', price: 48.99, category: 'seafood', image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400', rating: 4.9, ingredients: ['Lobster', 'Cream', 'Cheese', 'Herbs'], allergens: ['Shellfish', 'Dairy'] },
    { id: 42, name: 'Grilled Octopus', description: 'Mediterranean style grilled octopus', price: 26.99, category: 'seafood', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400', rating: 4.5, ingredients: ['Octopus', 'Olive oil', 'Lemon', 'Herbs'], allergens: ['Shellfish'] },
    { id: 43, name: 'Fish and Chips', description: 'Classic battered fish with fries', price: 21.99, category: 'seafood', image: 'https://images.unsplash.com/photo-1579208570378-8c970854bc23?w=400', rating: 4.3, ingredients: ['Fish', 'Batter', 'Potatoes', 'Oil'], allergens: ['Fish', 'Gluten'] },

    // Desserts
    { id: 11, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with vanilla ice cream', price: 14.99, category: 'desserts', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400', rating: 4.7, ingredients: ['Chocolate', 'Flour', 'Eggs', 'Vanilla ice cream'], allergens: ['Dairy', 'Eggs', 'Gluten'] },
    { id: 44, name: 'Tiramisu', description: 'Classic Italian dessert with coffee and mascarpone', price: 12.99, category: 'desserts', image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=400', rating: 4.8, ingredients: ['Mascarpone', 'Coffee', 'Ladyfingers', 'Cocoa'], allergens: ['Dairy', 'Eggs', 'Gluten'] },
    { id: 45, name: 'Crème Brûlée', description: 'French custard with caramelized sugar', price: 13.99, category: 'desserts', image: 'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=400', rating: 4.6, ingredients: ['Cream', 'Eggs', 'Sugar', 'Vanilla'], allergens: ['Dairy', 'Eggs'] },
    { id: 46, name: 'Cheesecake', description: 'New York style cheesecake with berry compote', price: 11.99, category: 'desserts', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400', rating: 4.5, ingredients: ['Cream cheese', 'Eggs', 'Sugar', 'Berries'], allergens: ['Dairy', 'Eggs', 'Gluten'] },

    // Beverages
    { id: 19, name: 'Fresh Orange Juice', description: 'Freshly squeezed orange juice', price: 6.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1691079753718-2e25db7fc71a?w=400', rating: 4.5, ingredients: ['Fresh oranges'], allergens: [] },
    { id: 20, name: 'Green Smoothie', description: 'Healthy blend of spinach, apple, and banana', price: 8.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1651457158109-110138a278f3?w=400', rating: 4.4, ingredients: ['Spinach', 'Apple', 'Banana', 'Coconut water'], allergens: [] },
    { id: 21, name: 'Lemonade', description: 'Classic fresh lemonade', price: 5.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1623318215312-fa12e7690d9a?w=400', rating: 4.3, ingredients: ['Lemons', 'Sugar', 'Water', 'Mint'], allergens: [] },
    { id: 22, name: 'Herbal Tea', description: 'Selection of premium herbal teas', price: 4.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1588420998030-51623b765c83?w=400', rating: 4.2, ingredients: ['Herbal tea leaves', 'Hot water'], allergens: [] },
    { id: 23, name: 'Iced Coffee', description: 'Cold brew coffee with ice', price: 5.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1682530017002-34e2cb7b1653?w=400', rating: 4.6, ingredients: ['Coffee beans', 'Water', 'Ice'], allergens: [] },
    { id: 24, name: 'Sparkling Water', description: 'Premium sparkling water with lemon', price: 3.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1607690506833-498e04ab3ffa?w=400', rating: 4.1, ingredients: ['Sparkling water', 'Lemon'], allergens: [] },
    { id: 47, name: 'Mango Lassi', description: 'Creamy mango yogurt drink', price: 7.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1577805947697-89e18249d767?w=400', rating: 4.7, ingredients: ['Mango', 'Yogurt', 'Sugar', 'Cardamom'], allergens: ['Dairy'] },
    { id: 48, name: 'Matcha Latte', description: 'Traditional Japanese green tea latte', price: 6.99, category: 'beverages', image: 'https://images.unsplash.com/photo-1594736797933-d0bdb6a18b88?w=400', rating: 4.4, ingredients: ['Matcha powder', 'Milk', 'Sugar'], allergens: ['Dairy'] }
  ]; 

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-beige-50 to-brown-50">
      <nav className="bg-brown-800 shadow-lg p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link to="/home" className="text-2xl font-bold text-beige-100 flex items-center gap-2">
            <Home className="w-6 h-6" />
            DineEase
          </Link>
          <h1 className="text-3xl font-bold text-beige-100">Menu</h1>
          <div className="flex items-center gap-4">
            {user && <span className="text-beige-100">Hello, {user.name}</span>}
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
        <div className="mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 w-5 h-5 text-brown-400" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-brown-200 rounded-lg focus:ring-2 focus:ring-brown-500 focus:border-brown-500 bg-white shadow-sm"
            />
          </div>

                   <div className="flex flex-wrap gap-4 mb-8">
            {['all', 'appetizers', 'soups', 'salads', 'main', 'pasta', 'pizza', 'seafood', 'desserts', 'beverages'].map(category => ( 
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? 'bg-brown-700 text-beige-100 shadow-lg'
                    : 'bg-beige-200 text-brown-700 hover:bg-beige-300 shadow-md'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map(item => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="relative">
                <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-2 py-1 rounded-full flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-brown-600 ml-1 font-semibold">{item.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-brown-900 mb-2">{item.name}</h3>
                <p className="text-brown-600 mb-4 text-sm leading-relaxed">{item.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-amber-700">${item.price}</span>
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="text-brown-700 hover:text-brown-800 flex items-center gap-1 text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    Details
                  </button>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="w-full bg-brown-700 hover:bg-brown-800 text-beige-100 py-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <Plus className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <img src={selectedItem.image} alt={selectedItem.name} className="w-full h-48 object-cover rounded-lg mb-4" />
            <h3 className="text-2xl font-bold text-brown-900 mb-2">{selectedItem.name}</h3>
            <p className="text-brown-600 mb-4">{selectedItem.description}</p>
            <div className="mb-4">
              <h4 className="font-semibold text-brown-900 mb-2">Ingredients:</h4>
              <p className="text-brown-600 text-sm">{selectedItem.ingredients.join(', ')}</p>
            </div>
            {selectedItem.allergens.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-brown-900 mb-2">Allergens:</h4>
                <p className="text-red-600 text-sm">{selectedItem.allergens.join(', ')}</p>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-amber-700">${selectedItem.price}</span>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 border border-brown-300 text-brown-700 rounded-lg"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    addToCart(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="px-4 py-2 bg-brown-700 text-beige-100 rounded-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
 