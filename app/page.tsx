'use client';

import { useState } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  Menu, 
  X, 
  Pill, 
  Stethoscope, 
  Activity, 
  Thermometer,
  Syringe,
  Droplet,
  Shield,
  Clock,
  Truck,
  Award,
  ChevronRight,
  Star,
  Plus,
  Minus
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  prescription?: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = [
    { name: 'All', icon: Pill, color: '#0066cc' },
    { name: 'Medicines', icon: Pill, color: '#00b894' },
    { name: 'Devices', icon: Stethoscope, color: '#6c5ce7' },
    { name: 'Wellness', icon: Activity, color: '#fd79a8' },
    { name: 'First Aid', icon: Shield, color: '#fdcb6e' },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      price: 4.99,
      originalPrice: 6.99,
      image: '💊',
      category: 'Medicines',
      rating: 4.8,
      reviews: 234,
      inStock: true,
      prescription: false
    },
    {
      id: 2,
      name: 'Digital Thermometer',
      price: 12.99,
      image: '🌡️',
      category: 'Devices',
      rating: 4.6,
      reviews: 156,
      inStock: true
    },
    {
      id: 3,
      name: 'Vitamin D3 Tablets',
      price: 8.99,
      originalPrice: 11.99,
      image: '💊',
      category: 'Wellness',
      rating: 4.7,
      reviews: 189,
      inStock: true
    },
    {
      id: 4,
      name: 'Blood Pressure Monitor',
      price: 45.99,
      image: '🩺',
      category: 'Devices',
      rating: 4.9,
      reviews: 312,
      inStock: true
    },
    {
      id: 5,
      name: 'First Aid Kit',
      price: 24.99,
      image: '🏥',
      category: 'First Aid',
      rating: 4.5,
      reviews: 98,
      inStock: true
    },
    {
      id: 6,
      name: 'Antiseptic Cream',
      price: 6.99,
      image: '🧴',
      category: 'First Aid',
      rating: 4.4,
      reviews: 145,
      inStock: true
    },
    {
      id: 7,
      name: 'Omega-3 Fish Oil',
      price: 15.99,
      originalPrice: 19.99,
      image: '💊',
      category: 'Wellness',
      rating: 4.6,
      reviews: 267,
      inStock: true
    },
    {
      id: 8,
      name: 'Pulse Oximeter',
      price: 29.99,
      image: '📱',
      category: 'Devices',
      rating: 4.8,
      reviews: 201,
      inStock: true
    }
  ];

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, change: number) => {
    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + change;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-600">MedEase</h1>
                <p className="text-xs text-gray-500">Your Health Partner</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-gray-700" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {cartItemCount}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mt-3 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search medicines, devices, wellness..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="medical-gradient text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Welcome to MedEase</h2>
            <p className="text-blue-100 mb-4">Your trusted online pharmacy for quality healthcare</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Shield className="w-4 h-4" />
                <span>100% Genuine</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Truck className="w-4 h-4" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full">
                <Award className="w-4 h-4" />
                <span>Licensed Pharmacy</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-white py-4 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.name;
              return (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`flex flex-col items-center gap-2 min-w-20 p-3 rounded-xl transition-all ${
                    isSelected 
                      ? 'bg-blue-50 border-2 border-blue-500' 
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                  }`}
                >
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-blue-500' : 'bg-white'
                    }`}
                    style={{ backgroundColor: isSelected ? category.color : 'white' }}
                  >
                    <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  <span className={`text-xs font-medium ${isSelected ? 'text-blue-600' : 'text-gray-600'}`}>
                    {category.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Banner */}
      <section className="px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-2">Special Offer!</h3>
              <p className="mb-4 text-purple-100">Get up to 30% off on wellness products</p>
              <button className="bg-white text-purple-600 px-6 py-2 rounded-full font-semibold hover:bg-purple-50 transition-colors">
                Shop Now
              </button>
            </div>
            <div className="absolute right-0 top-0 opacity-20 text-9xl">💊</div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-4 py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-800">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h3>
            <span className="text-sm text-gray-500">{filteredProducts.length} items</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center text-6xl">
                    {product.image}
                  </div>
                  {product.originalPrice && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      SALE
                    </div>
                  )}
                  {product.prescription && (
                    <div className="absolute top-2 right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      Rx
                    </div>
                  )}
                  <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-red-50 transition-colors">
                    <Heart className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                
                <div className="p-3">
                  <h4 className="font-semibold text-sm text-gray-800 mb-1 line-clamp-2">{product.name}</h4>
                  
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium text-gray-700">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviews})</span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-bold text-blue-600">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="px-4 py-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">100% Genuine</h4>
              <p className="text-xs text-gray-500">Verified Products</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Truck className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Fast Delivery</h4>
              <p className="text-xs text-gray-500">Within 24-48 hours</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">Licensed</h4>
              <p className="text-xs text-gray-500">Certified Pharmacy</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="font-semibold text-sm mb-1">24/7 Support</h4>
              <p className="text-xs text-gray-500">Always here to help</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold">MedEase</h1>
            </div>
            <p className="text-gray-400 text-sm">Your trusted healthcare partner</p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>About Us</li>
                <li>Contact</li>
                <li>FAQs</li>
                <li>Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Track Order</li>
                <li>Returns</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2025 MedEase. All rights reserved.</p>
            <p className="mt-2">Licensed Online Pharmacy</p>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setCartOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
              <h3 className="text-xl font-bold">Shopping Cart</h3>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 bg-gray-50 p-4 rounded-xl">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-50 to-green-50 rounded-xl flex items-center justify-center text-3xl flex-shrink-0">
                          {item.image}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-sm mb-1">{item.name}</h4>
                          <p className="text-blue-600 font-bold mb-2">${item.price}</p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="ml-auto text-red-500 text-sm font-medium"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Delivery</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-3">
                      <span>Total</span>
                      <span className="text-blue-600">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-semibold text-lg transition-colors">
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-80 bg-white shadow-2xl">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center">
                  <Pill className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">MedEase</h2>
                  <p className="text-sm text-gray-500">Menu</p>
                </div>
              </div>

              <nav className="space-y-2">
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Pill className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Medicines</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Stethoscope className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Healthcare Devices</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Activity className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Wellness</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">First Aid</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Heart className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">My Wishlist</span>
                </a>
                <a href="#" className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">Order History</span>
                </a>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
