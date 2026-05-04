import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, ArrowRight } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      id: 1,
      name: "OBSIDIAN HEAVYWEIGHT HOODIE",
      category: "OUTERWEAR",
      price: "$145.00",
      image: "/hoodie.png"
    },
    {
      id: 2,
      name: "AEGIS TECHNICAL JACKET",
      category: "OUTERWEAR",
      price: "$285.00",
      image: "/jacket.png"
    },
    {
      id: 3,
      name: "SILVER ACCENT CARGOS",
      category: "BOTTOMS",
      price: "$180.00",
      image: "/jacket.png" // Reusing for demo
    }
  ];

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="nav-logo">
            <span className="text-accent-gradient">SGP</span>
            <span style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '0.2em' }}>APPAREL</span>
          </div>

          <ul className="nav-links">
            <li><a href="#new">New Arrivals</a></li>
            <li><a href="#collection">Collection</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="nav-actions">
            <button className="icon-btn"><Search size={20} /></button>
            <button className="icon-btn" style={{ position: 'relative' }}>
              <ShoppingBag size={20} />
              <span style={{ position: 'absolute', top: -5, right: -5, background: 'var(--accent)', color: '#000', fontSize: '0.6rem', fontWeight: 900, width: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>2</span>
            </button>
            <button className="icon-btn" style={{ display: 'none' }} onClick={() => setMobileMenuOpen(true)}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background" />
        <div className="hero-image-container">
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="/hero.png" 
            alt="Hero Fashion Model" 
          />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ maxWidth: '800px' }}
          >
            <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.3em', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: 800 }}>
              Collection 001 // Genesis
            </h4>
            <h1 style={{ fontSize: '5.5rem', lineHeight: 1, marginBottom: '2rem' }}>
              REDEFINE YOUR <br/>
              <span className="text-gradient">AESTHETIC.</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '500px', marginBottom: '3rem', fontWeight: 300 }}>
              Sibco Growth Partners Apparel introduces a new paradigm of technical streetwear. Form meets uncompromising function.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button className="btn-primary">Shop Collection</button>
              <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                View Lookbook <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Collection */}
      <section id="collection" className="collection-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', marginBottom: '0.5rem', fontWeight: 800 }}>Featured Drops</h4>
              <h2 style={{ fontSize: '3rem' }}>LATEST <span className="text-gradient">ARRIVALS</span></h2>
            </div>
            <button className="btn-outline" style={{ padding: '0.8rem 2rem', fontSize: '0.8rem' }}>View All</button>
          </div>

          <div className="product-grid">
            {products.map((product, i) => (
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                key={product.id} 
                className="product-card glass-panel"
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <button className="add-to-cart">
                    <ShoppingBag size={16} /> Add to Cart
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <div className="product-category">{product.category}</div>
                    <div className="product-title">{product.name}</div>
                  </div>
                  <div className="product-price">{product.price}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Feature */}
      <section className="feature-section">
        <div className="container">
          <div className="feature-grid">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="feature-image-wrapper"
            >
              <img src="/hoodie.png" alt="Detail shot" />
              <div className="feature-badge">
                Premium<br/>Quality
              </div>
            </motion.div>
            
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem', marginBottom: '1rem', fontWeight: 800 }}>The SGP Standard</h4>
              <h2 style={{ fontSize: '3.5rem', marginBottom: '2rem', lineHeight: 1.1 }}>ENGINEERED FOR <br/>THE <span className="text-gradient">FUTURE.</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                Every piece in our collection is crafted with meticulous attention to detail. We blend high-performance technical fabrics with minimalist, forward-thinking silhouettes.
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem' }}>
                SGP Apparel is designed for the modern trailblazer—those who demand luxury without sacrificing utility.
              </p>
              <button className="btn-primary">Discover Our Story</button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="nav-logo" style={{ marginBottom: '1.5rem' }}>
                <span className="text-accent-gradient">SGP</span>
                <span style={{ fontSize: '1rem', fontWeight: 600, letterSpacing: '0.2em' }}>APPAREL</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '300px', marginBottom: '2rem' }}>
                Redefining aesthetic boundaries. Technical streetwear designed for the modern visionary.
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="#" className="icon-btn" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}>IG</a>
                <a href="#" className="icon-btn" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}>TW</a>
                <a href="#" className="icon-btn" style={{ fontSize: '12px', fontWeight: 'bold', textDecoration: 'none' }}>FB</a>
              </div>
            </div>
            
            <div>
              <h4 className="footer-heading">Shop</h4>
              <ul className="footer-links">
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Best Sellers</a></li>
                <li><a href="#">Outerwear</a></li>
                <li><a href="#">Accessories</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Sustainability</a></li>
                <li><a href="#">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-heading">Newsletter</h4>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>Subscribe to receive updates, access to exclusive deals, and more.</p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: 'white', outline: 'none' }} />
                <button className="btn-primary" style={{ padding: '0.8rem 1.5rem' }}>Join</button>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 Sibco Growth Partners Apparel. All rights reserved.</p>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
              <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
