import './App.css';
import { useEffect, useRef, useState } from 'react';
import About from './components/About';
import Cart from './components/Cart';
import Crops from './components/Crops';
import Header from './components/Header';
import Hero from './components/Hero';
import Livestock from './components/Livestock';
import SeedsSeedlings from './components/SeedsSeedlings';

function getCurrentPage() {
  const hash = window.location.hash;

  if (hash === '#about') {
    return 'about';
  }

  if (hash === '#livestock' || hash === '#produce') {
    return 'livestock';
  }

  if (hash === '#crops') {
    return 'crops';
  }

  if (hash === '#seeds-seedlings') {
    return 'seeds-seedlings';
  }

  if (hash === '#cart') {
    return 'cart';
  }

  return 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState(getCurrentPage);
  const [activeHash, setActiveHash] = useState(window.location.hash || '#home');
  const [cartItems, setCartItems] = useState([]);
  const [cartNotice, setCartNotice] = useState(null);
  const noticeTimerRef = useRef(null);

  const navigateToHash = (hash) => {
    window.location.hash = hash;
    setCurrentPage(getCurrentPage());
    setActiveHash(hash);
  };

  const addToCart = (product) => {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.product.slug === product.slug);

      if (existingItem) {
        return items.map((item) =>
          item.product.slug === product.slug
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...items, { product, quantity: 1 }];
    });

    setCartNotice(product.name);
    window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setCartNotice(null);
    }, 2800);
  };

  const updateCartItemQuantity = (slug, quantity) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.product.slug === slug
            ? { ...item, quantity: Math.max(0, quantity) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (slug) => {
    setCartItems((items) => items.filter((item) => item.product.slug !== slug));
  };

  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getCurrentPage());
      setActiveHash(window.location.hash || '#home');
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      if (currentPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetId = activeHash.replace('#', '') || 'home';
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, [activeHash, currentPage]);

  useEffect(() => {
    return () => {
      window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  return (
    <>
      <Header
        currentPage={currentPage}
        cartItemCount={cartItemCount}
        onNavigate={navigateToHash}
      />
      <main>
        {currentPage === 'about' && <About />}
        {currentPage === 'livestock' && <Livestock onAddToCart={addToCart} />}
        {currentPage === 'crops' && <Crops onAddToCart={addToCart} />}
        {currentPage === 'seeds-seedlings' && (
          <SeedsSeedlings onAddToCart={addToCart} />
        )}
        {currentPage === 'cart' && (
          <Cart
            items={cartItems}
            onNavigate={navigateToHash}
            onRemoveItem={removeCartItem}
            onUpdateQuantity={updateCartItemQuantity}
          />
        )}
        {currentPage === 'home' && <Hero />}
      </main>
      <div
        className={`cart-notice${cartNotice ? ' is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="m5 12 4 4L19 6"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
            />
          </svg>
        </span>
        <p>
          <strong>{cartNotice || 'Product'}</strong>
          added to cart
        </p>
        <button type="button" onClick={() => navigateToHash('#cart')}>
          View Cart
        </button>
      </div>
    </>
  );
}

export default App;
