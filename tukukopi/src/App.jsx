import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import MotoSection from './components/MotoSection';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('tukukopi-cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem('tukukopi-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    setLoading(true);
    
    axios.get('https://jsonplaceholder.typicode.com/posts?_limit=12')
      .then(() => {
        setTimeout(() => {
          const menuData = [
            { title: 'Kopi Susu Tuku', category: 'Kopi Susu', price: 18000, desc: 'Espresso bold dengan susu segar', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&h=400&fit=crop' },
            { title: 'Kopi Aren', category: 'Kopi Susu', price: 20000, desc: 'Gula aren asli Jawa', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&h=400&fit=crop' },
            { title: 'Cappuccino Cream', category: 'Kopi Hitam', price: 22000, desc: 'Foam susu micro-texture', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500&h=400&fit=crop' },
            { title: 'Matcha Latte', category: 'Non Kopi', price: 24000, desc: 'Matcha Uji premium', image: 'https://images.unsplash.com/photo-1515825838458-f2a94b20105a?w=500&h=400&fit=crop' },
            { title: 'Americano Tuku', category: 'Kopi Hitam', price: 15000, desc: 'Arabika Gayo single origin', image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=500&h=400&fit=crop' },
            { title: 'Caramel Macchiato', category: 'Kopi Susu', price: 26000, desc: 'Homemade caramel drizzle', image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&h=400&fit=crop' },
            { title: 'Red Velvet Latte', category: 'Non Kopi', price: 23000, desc: 'Cream cheese foam', image: 'https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=500&h=400&fit=crop' },
            { title: 'Espresso Tonic', category: 'Kopi Hitam', price: 21000, desc: 'Espresso + tonic premium', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&h=400&fit=crop' },
            { title: 'Chocolate Cream', category: 'Non Kopi', price: 22000, desc: 'Belgian dark chocolate', image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=500&h=400&fit=crop' },
            { title: 'Pandan Latte', category: 'Kopi Susu', price: 25000, desc: 'Syrup pandan homemade', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&h=400&fit=crop' },
            { title: 'Hazelnut Latte', category: 'Kopi Susu', price: 24000, desc: 'Roasted hazelnut', image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&h=400&fit=crop' },
            { title: 'Cold Brew Tuku', category: 'Kopi Hitam', price: 19000, desc: '12-hour steeped cold brew', image: 'https://images.unsplash.com/photo-1517701604599-bb29b5dd7359?w=500&h=400&fit=crop' }
          ];

          const coffeeData = menuData.map((item, index) => ({
            id: index + 1,
            ...item,
            rating: (4.2 + Math.random() * 0.8).toFixed(1)
          }));

          setProducts(coffeeData);
          setLoading(false);
        }, 800);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, qty: item.qty + 1 } 
            : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, qty } : item
    ));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const categories = ['Semua', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = activeCategory === 'Semua' || product.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="min-vh-100 bg-cream-50">
      <Header 
        cartCount={cartCount} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <main style={{ marginRight: isCartOpen ? '380px' : '0', transition: 'margin-right 0.3s ease' }}>
        <HeroBanner />
        <AboutSection />
        <MenuSection 
          products={filteredProducts} 
          loading={loading}
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddToCart={addToCart}
        />
        <MotoSection />
      </main>
      
      <Footer />
      
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
        total={cartTotal}
      />
    </div>
  );
}

export default App;