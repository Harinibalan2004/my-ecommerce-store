import React, { useState, useMemo } from 'react';
import { ShoppingCart, Search, Filter, X, Plus, Minus, Star, Heart, Menu, User, Truck, Shield, CreditCard, ChevronRight, TrendingUp, Package } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones Pro', price: 299.99, category: 'Electronics', image: '🎧', rating: 4.9, reviews: 2128, description: 'Premium noise-cancelling with spatial audio', tag: 'Bestseller', color: 'from-purple-400 to-pink-400' },
  { id: 2, name: 'Smart Watch Ultra', price: 599.99, category: 'Electronics', image: '⌚', rating: 4.8, reviews: 3342, description: 'Advanced health tracking & fitness metrics', tag: 'New', color: 'from-blue-400 to-cyan-400' },
  { id: 3, name: 'Premium Leather Backpack', price: 149.99, category: 'Accessories', image: '🎒', rating: 4.7, reviews: 892, description: 'Handcrafted genuine leather with laptop sleeve', tag: 'Limited', color: 'from-amber-400 to-orange-400' },
  { id: 4, name: 'Mechanical Keyboard RGB', price: 179.99, category: 'Electronics', image: '⌨️', rating: 4.9, reviews: 1256, description: 'Custom switches with per-key RGB lighting', tag: 'Hot', color: 'from-indigo-400 to-purple-400' },
  { id: 5, name: 'USB-C Hub Pro', price: 89.99, category: 'Accessories', image: '🔌', rating: 4.6, reviews: 1167, description: '12-in-1 multiport with 100W charging', tag: '', color: 'from-green-400 to-emerald-400' },
  { id: 6, name: 'Gaming Mouse Elite', price: 79.99, category: 'Electronics', image: '🖱️', rating: 4.8, reviews: 2203, description: '20K DPI sensor with wireless charging', tag: 'Bestseller', color: 'from-red-400 to-pink-400' },
  { id: 7, name: 'Aluminum Phone Stand', price: 49.99, category: 'Accessories', image: '📱', rating: 4.7, reviews: 4445, description: 'Premium adjustable stand for all devices', tag: '', color: 'from-gray-400 to-slate-400' },
  { id: 8, name: 'Power Bank 30000mAh', price: 69.99, category: 'Electronics', image: '🔋', rating: 4.6, reviews: 3312, description: 'Fast charging with LED display', tag: '', color: 'from-yellow-400 to-amber-400' },
  { id: 9, name: 'Smart Desk Lamp', price: 119.99, category: 'Home', image: '💡', rating: 4.8, reviews: 1178, description: 'App-controlled with circadian rhythm', tag: 'New', color: 'from-teal-400 to-cyan-400' },
  { id: 10, name: 'Insulated Water Bottle', price: 39.99, category: 'Home', image: '🍶', rating: 4.7, reviews: 5521, description: '24hr cold, 12hr hot with smart lid', tag: 'Hot', color: 'from-blue-400 to-indigo-400' },
  { id: 11, name: 'Pro Yoga Mat', price: 79.99, category: 'Fitness', image: '🧘', rating: 4.9, reviews: 2289, description: 'Eco-friendly with alignment markers', tag: '', color: 'from-green-400 to-lime-400' },
  { id: 12, name: 'Running Shoes Carbon', price: 189.99, category: 'Fitness', image: '👟', rating: 4.9, reviews: 6634, description: 'Carbon fiber plate for maximum energy return', tag: 'Bestseller', color: 'from-orange-400 to-red-400' },
];

export default function EcommerceStore() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [wishlist, setWishlist] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
    ).filter(item => item.quantity > 0));
  };

  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-blue-50">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white py-2 px-4 text-center text-sm font-medium">
        <span className="inline-flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          Free shipping on orders over $100 | 30-day returns
        </span>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-40 border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-xl shadow-lg">
                <ShoppingCart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  LuxeShop
                </h1>
                <p className="text-xs text-gray-500">Premium Lifestyle Store</p>
              </div>
            </div>
            
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search for premium products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-transparent rounded-2xl focus:outline-none focus:border-purple-500 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-3 hover:bg-purple-50 rounded-xl transition-all">
                <User className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={() => setShowCart(true)}
                className="relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
              >
                <ShoppingCart className="w-5 h-5" />
                <span className="font-semibold">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs rounded-full w-7 h-7 flex items-center justify-center font-bold shadow-lg animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Features Bar */}
      <div className="bg-white border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-around">
            <div className="flex items-center gap-2 text-sm">
              <div className="bg-green-100 p-2 rounded-lg">
                <Truck className="w-5 h-5 text-green-600" />
              </div>
              <span className="font-medium text-gray-700">Free Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <span className="font-medium text-gray-700">Secure Payment</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <span className="font-medium text-gray-700">Easy Returns</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="bg-orange-100 p-2 rounded-lg">
                <CreditCard className="w-5 h-5 text-orange-600" />
              </div>
              <span className="font-medium text-gray-700">Best Prices</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/70 backdrop-blur-xl border-b border-purple-100 sticky top-[73px] z-30">
        <div className="max-w-7xl mx-auto px-4 py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-gray-700 font-medium">
                <Filter className="w-5 h-5" />
                <span>Categories:</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-700 hover:bg-purple-50 border-2 border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 font-medium">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border-2 border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-purple-500 font-medium text-gray-700"
              >
                <option value="featured">✨ Featured</option>
                <option value="price-low">💰 Price: Low to High</option>
                <option value="price-high">💎 Price: High to Low</option>
                <option value="rating">⭐ Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white rounded-3xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-transparent hover:border-purple-200 hover:-translate-y-2">
              {/* Product Image Section */}
              <div className={`relative bg-gradient-to-br ${product.color} p-10`}>
                {product.tag && (
                  <div className="absolute top-3 left-3 bg-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {product.tag}
                    </span>
                  </div>
                )}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 p-2.5 bg-white rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-110"
                >
                  <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                </button>
                <div className="text-7xl text-center transform group-hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
              </div>
              
              {/* Product Info */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-bold text-gray-900">{product.rating}</span>
                    <span className="text-xs text-gray-500">({product.reviews.toLocaleString()})</span>
                  </div>
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                
                <h3 className="font-bold text-gray-900 mb-2 text-lg group-hover:text-purple-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Price</p>
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      ${product.price}
                    </span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 font-semibold"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-8xl mb-4">🔍</div>
            <p className="text-gray-500 text-xl font-medium">No products found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search query</p>
          </div>
        )}
      </main>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowCart(false)} />
          
          <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl flex flex-col">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Shopping Cart</h2>
                <p className="text-purple-100 text-sm">{cartCount} items in cart</p>
              </div>
              <button onClick={() => setShowCart(false)} className="p-2 hover:bg-white/20 rounded-xl transition-all">
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingCart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg font-medium">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition-all border-2 border-gray-100">
                      <div className={`text-5xl bg-gradient-to-br ${item.color} p-4 rounded-xl`}>
                        {item.image}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          ${item.price}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
                        >
                          <Minus className="w-4 h-4 text-gray-700" />
                        </button>
                        <span className="w-10 text-center font-bold text-lg">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 bg-white border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
                        >
                          <Plus className="w-4 h-4 text-gray-700" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t-2 border-gray-200 p-6 bg-white space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping:</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="border-t-2 border-gray-200 pt-2 flex justify-between items-center">
                    <span className="font-bold text-xl text-gray-900">Total:</span>
                    <span className="font-bold text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      ${cartTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm">
          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-8 border-2 border-purple-100">
              <button
                onClick={() => setShowCheckout(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-xl transition-all"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="mb-8">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  Checkout
                </h2>
                <p className="text-gray-500">Complete your purchase</p>
              </div>

              <div className="space-y-8">
                {/* Order Summary */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border-2 border-purple-100">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-purple-600" />
                    Order Summary
                  </h3>
                  <div className="space-y-3">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between items-center text-sm bg-white p-3 rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{item.image}</span>
                          <span className="font-medium">{item.name} × {item.quantity}</span>
                        </div>
                        <span className="font-bold text-purple-600">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t-2 border-purple-200 pt-3 flex justify-between font-bold text-xl">
                      <span>Total:</span>
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        ${cartTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="text-lg font-bold mb-4">Contact Information</h3>
                  <input
                    type="email"
                    placeholder="your.email@example.com"
                    className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-all"
                  />
                </div>

                {/* Shipping Address */}
                <div>
                  <h3 className="text-lg font-bold mb-4">Shipping Address</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Full name"
                      className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-all"
                    />
                    <input
                      type="text"
                      placeholder="Street address"
                      className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-all"
                    />
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="City"
                        className="border-2 border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-all"
                      />
                      <input
                        type="text"
                        placeholder="Postal code"
                        className="border-2 border-gray-200 rounded-xl px-5 py-4 focus:outline-none focus:border-purple-500 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    alert('🎉 Order placed successfully! Thank you for shopping with LuxeShop!');
                    setCart([]);
                    setShowCheckout(false);
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
                >
                  Place Order - ${cartTotal.toFixed(2)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}