import React, { useMemo, useState } from 'react';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Ainsworth Wool Blazer',
    category: 'Tailoring',
    price: 165,
    image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80',
    description: 'Structure-forward wool blazer for modern formalwear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Navy', 'Charcoal', 'Olive'],
  },
  {
    id: 2,
    name: 'Siena Knit Polo',
    category: 'Essentials',
    price: 84,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    description: 'Soft knit polo designed for polished comfort.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Navy', 'Gray', 'Burgundy'],
  },
  {
    id: 3,
    name: 'Ainsworth Chino',
    category: 'Bottoms',
    price: 112,
    image: 'https://images.unsplash.com/photo-1520975916253-3d8e2d3df8b7?auto=format&fit=crop&w=900&q=80',
    description: 'Refined chinos with stretch for everyday flexibility.',
    sizes: ['28', '30', '32', '34', '36', '38', '40'],
    colors: ['Khaki', 'Navy', 'Charcoal', 'Olive'],
  },
  {
    id: 4,
    name: 'Heritage Trench Coat',
    category: 'Outerwear',
    price: 212,
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80',
    description: 'Timeless trench coat with a tailored silhouette.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Beige', 'Navy', 'Black'],
  },
  {
    id: 5,
    name: 'Ainsworth Leather Belt',
    category: 'Accessories',
    price: 48,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    description: 'Minimal leather belt finished with antique hardware.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Brown', 'Cognac'],
  },
  {
    id: 6,
    name: 'Merino Crew Sweater',
    category: 'Knitwear',
    price: 128,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    description: 'Fine-gauge merino crewneck for year-round layering.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Cream', 'Navy', 'Charcoal', 'Gray'],
  },
];

const categories = [
  {
    id: 1,
    title: 'Tailoring',
    description: 'Signature jackets, blazers, and smart separates.',
  },
  {
    id: 2,
    title: 'Outerwear',
    description: 'Layered essentials for every season.',
  },
  {
    id: 3,
    title: 'Knitwear',
    description: 'Soft knits that elevate any outfit.',
  },
  {
    id: 4,
    title: 'Accessories',
    description: 'Finishing pieces with premium details.',
  },
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [email, setEmail] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const cartCount = cartItems.length;
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems],
  );

  const openProductDetail = (product) => {
    setSelectedProduct(product);
    setSelectedSize('');
    setSelectedColor('');
    setSelectedQuantity(1);
  };

  const closeProductDetail = () => {
    setSelectedProduct(null);
  };

  const addToCart = () => {
    if (!selectedSize || !selectedColor) {
      showNotification('Please select size and color', 'error');
      return;
    }
    
    const cartItem = {
      ...selectedProduct,
      size: selectedSize,
      color: selectedColor,
      quantity: selectedQuantity,
      cartItemId: Date.now(),
    };
    
    setCartItems((prev) => [...prev, cartItem]);
    showNotification(`${selectedProduct.name} added to cart!`, 'success');
    closeProductDetail();
  };

  const addToCartFromProduct = (product) => {
    setCartItems((prev) => [...prev, { ...product, quantity: 1, cartItemId: Date.now() }]);
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email) return;
    showNotification(`Welcome! Check your email at ${email} for updates.`, 'success');
    setEmail('');
  };

  return (
    <div className="app-shell">
      {notification && (
        <div className={`notification notification-${notification.type}`}>
          <div className="notification-content">
            <span className="notification-message">{notification.message}</span>
            <button 
              className="notification-close"
              onClick={() => setNotification(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="header-inner">
          <div className="brand">Ainsworth</div>
          <nav className="menu">
            <a href="#hero">Home</a>
            <a href="#categories">Categories</a>
            <a href="#featured">Products</a>
            <a href="#newsletter">Newsletter</a>
          </nav>
          <div className="cart-summary">
            <span>Cart: {cartCount} item{cartCount === 1 ? '' : 's'}</span>
            {cartCount > 0 && <strong>${cartTotal.toFixed(2)}</strong>}
            {cartCount > 0 && (
              <button 
                className="view-cart-btn"
                onClick={() => setShowCart(!showCart)}
              >
                {showCart ? 'Hide Cart' : 'View Cart'}
              </button>
            )}
          </div>
        </div>
      </header>

      {showCart && (
        <section className="cart-modal">
          <div className="cart-container">
            <h2>Your Cart</h2>
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                <div className="cart-items-list">
                  {cartItems.map((item) => (
                    <div key={item.cartItemId} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <p className="cart-item-category">{item.category}</p>
                        {item.size && <p className="cart-item-detail">Size: {item.size}</p>}
                        {item.color && <p className="cart-item-detail">Color: {item.color}</p>}
                        {item.quantity && <p className="cart-item-detail">Qty: {item.quantity}</p>}
                        <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <button 
                        className="remove-btn"
                        onClick={() => removeFromCart(item.cartItemId)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary-footer">
                  <p className="cart-total">Total: <strong>${cartTotal.toFixed(2)}</strong></p>
                  <button className="checkout-btn">Proceed to Checkout</button>
                </div>
              </>
            )}
            <button 
              className="close-cart-btn"
              onClick={() => setShowCart(false)}
            >
              Close Cart
            </button>
          </div>
        </section>
      )}

      {selectedProduct && (
        <section className="product-detail-modal">
          <div className="product-detail-container">
            <button 
              className="close-detail-btn"
              onClick={closeProductDetail}
            >
              ✕
            </button>
            <div className="product-detail-content">
              <div className="product-detail-image">
                <img src={selectedProduct.image} alt={selectedProduct.name} />
              </div>
              <div className="product-detail-info">
                <span className="product-detail-category">{selectedProduct.category}</span>
                <h2>{selectedProduct.name}</h2>
                <p className="product-detail-description">{selectedProduct.description}</p>
                <p className="product-detail-price">${selectedProduct.price}</p>

                <div className="detail-section">
                  <label>Select Size:</label>
                  <div className="size-options">
                    {selectedProduct.sizes.map((size) => (
                      <button
                        key={size}
                        className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                        onClick={() => setSelectedSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="detail-section">
                  <label>Select Color:</label>
                  <div className="color-options">
                    {selectedProduct.colors.map((color) => (
                      <button
                        key={color}
                        className={`color-btn ${selectedColor === color ? 'active' : ''}`}
                        onClick={() => setSelectedColor(color)}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="detail-section">
                  <label>Quantity:</label>
                  <div className="quantity-selector">
                    <button 
                      onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
                    >
                      −
                    </button>
                    <input 
                      type="number" 
                      min="1" 
                      value={selectedQuantity}
                      onChange={(e) => setSelectedQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    />
                    <button 
                      onClick={() => setSelectedQuantity(selectedQuantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button 
                  className="add-to-cart-detail-btn"
                  onClick={addToCart}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div>
            <p className="hero-tag">Premium menswear</p>
            <h1>A modern clothing store with a classic soul.</h1>
            <p className="hero-text">
              Discover a curated collection of tailored essentials, elevated outerwear,
              and sharp accessories for polished everyday style.
            </p>
            <div className="hero-buttons">
              <a href="#featured" className="button primary">Shop best sellers</a>
              <a href="#categories" className="button secondary">Browse categories</a>
            </div>
          </div>
          <div className="hero-images">
            <img src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80" alt="Model wearing classic clothing" />
            <img src="https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80" alt="Stylish blazer" />
          </div>
        </div>
      </section>

      <main className="main-content">
        <section id="categories" className="category-section">
          <div className="section-header">
            <span className="section-label">Collections</span>
            <h2>Shop by category</h2>
            <p>Four essential collections designed to make dressing effortless and refined.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <div key={category.id} className="category-card">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="featured" className="product-section">
          <div className="section-header">
            <span className="section-label">Featured</span>
            <h2>Highest-rated essentials.</h2>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                <img 
                  src={product.image} 
                  alt={product.name}
                  onClick={() => openProductDetail(product)}
                  className="product-clickable"
                />
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price}</span>
                    <button onClick={() => openProductDetail(product)}>View Details</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="info-cards">
          <div className="info-card">
            <h3>Why Ainsworth?</h3>
            <p>We create wardrobe foundations with premium fabrics and elevated silhouettes.</p>
          </div>
          <div className="info-card">
            <h3>Free shipping</h3>
            <p>Enjoy complimentary shipping on all orders over $120.</p>
          </div>
          <div className="info-card">
            <h3>Easy returns</h3>
            <p>Hassle-free returns within 30 days and free exchanges.</p>
          </div>
        </section>

        <section id="newsletter" className="newsletter-section">
          <div className="newsletter-card">
            <div>
              <span className="section-label">Stay updated</span>
              <h2>Get early access to new collections.</h2>
              <p>Subscribe for launch alerts, exclusive offers, and style updates.</p>
            </div>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Ainsworth Apparel. Crafted for a polished wardrobe.</p>
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#categories">Shop</a>
          <a href="#newsletter">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
