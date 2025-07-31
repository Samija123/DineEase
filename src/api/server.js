const  express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Mock database
let users = [];
let orders = [];
let menuItems = [
  {
    id: 1,
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with herbs and lemon',
    price: 28.99,
    category: 'seafood',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    rating: 4.8,
    reviews: []
  },
  {
    id: 2,
    name: 'Beef Tenderloin',
    description: 'Premium cut with roasted vegetables',
    price: 35.99,
    category: 'meat',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400',
    rating: 4.9,
    reviews: []
  }
];

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, 'secret', (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const user = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      role: 'customer'
    };
    
    users.push(user);
    
    const token = jwt.sign({ id: user.id, email: user.email }, 'secret');
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email);
    
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: user.id, email: user.email }, 'secret');
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

app.post('/api/orders', authenticateToken, (req, res) => {
  const { items, total } = req.body;
  const order = {
    id: orders.length + 1,
    userId: req.user.id,
    items,
    total,
    status: 'pending',
    createdAt: new Date()
  };
  
  orders.push(order);
  res.json(order);
});

app.get('/api/orders', authenticateToken, (req, res) => {
  const userOrders = orders.filter(order => order.userId === req.user.id);
  res.json(userOrders);
});

app.post('/api/reviews', authenticateToken, (req, res) => {
  const { itemId, rating, comment } = req.body;
  const item = menuItems.find(m => m.id === itemId);
  
  if (!item) return res.status(404).json({ error: 'Item not found' });
  
  const review = {
    id: Date.now(),
    userId: req.user.id,
    rating,
    comment,
    createdAt: new Date()
  };
  
  item.reviews.push(review);
  res.json(review);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 