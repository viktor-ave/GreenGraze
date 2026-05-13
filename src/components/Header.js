import { useEffect, useRef, useState } from 'react';
import './Header.css';

function Header({ currentPage, cartItemCount = 0, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const [isOverHero, setIsOverHero] = useState(true);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const productsDropdownRef = useRef(null);

  const handleNavigation = (event, hash) => {
    event.preventDefault();
    setIsMenuOpen(false);
    setIsProductsOpen(false);
    onNavigate(hash);
  };

  const toggleProductsDropdown = () => {
    setIsProductsOpen((open) => !open);
    setIsHeaderVisible(true);
  };

  useEffect(() => {
    const closeMenu = () => {
      setIsMenuOpen(false);
      setIsProductsOpen(false);
    };

    window.addEventListener('hashchange', closeMenu);

    return () => {
      window.removeEventListener('hashchange', closeMenu);
    };
  }, []);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (
        isProductsOpen &&
        productsDropdownRef.current &&
        !productsDropdownRef.current.contains(event.target)
      ) {
        setIsProductsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
    };
  }, [isProductsOpen]);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let hideTimer;

    const showTemporarily = () => {
      setIsHeaderVisible(true);
      window.clearTimeout(hideTimer);

      hideTimer = window.setTimeout(() => {
        if (
          !isMenuOpen &&
          !isProductsOpen &&
          !(currentPage === 'home' && window.scrollY < window.innerHeight - 120)
        ) {
          setIsHeaderVisible(false);
        }
      }, 4000);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const overSlideshowHero =
        currentPage === 'home' && currentScrollY < window.innerHeight - 120;

      setIsOverHero(overSlideshowHero);

      if (overSlideshowHero || isMenuOpen || isProductsOpen) {
        setIsHeaderVisible(true);
      } else if (currentScrollY < lastScrollY) {
        showTemporarily();
      } else if (currentScrollY > lastScrollY + 8) {
        setIsHeaderVisible(false);
      }

      lastScrollY = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(hideTimer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentPage, isMenuOpen, isProductsOpen]);

  const revealHeader = () => {
    setIsHeaderVisible(true);

    if (
      !isProductsOpen &&
      !(currentPage === 'home' && window.scrollY < window.innerHeight - 120)
    ) {
      window.setTimeout(() => {
        setIsHeaderVisible(false);
      }, 4000);
    }
  };

  const headerClasses = [
    'site-header',
    isHeaderVisible || isMenuOpen || isProductsOpen ? '' : 'is-hidden',
    isOverHero ? 'is-over-hero' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
    <div className="header-hover-zone" onMouseEnter={revealHeader} />
    <header className={headerClasses} onMouseEnter={revealHeader}>
      <a
        className="logo-link"
        href="#home"
        aria-label="GreenGraze home"
        onClick={(event) => handleNavigation(event, '#home')}
      >
        <img
          className="logo-image"
          src="/logo-transparent.png"
          alt="GreenGraze logo"
        />
      </a>

      <button
        className="mobile-menu-button"
        type="button"
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        onClick={() => {
          setIsMenuOpen((open) => {
            if (open) {
              setIsProductsOpen(false);
            }

            return !open;
          });
        }}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`mobile-menu-backdrop${isMenuOpen ? ' is-open' : ''}`}
        aria-hidden="true"
        onClick={() => {
          setIsMenuOpen(false);
          setIsProductsOpen(false);
        }}
      />

      <nav
        className={`navbar${isMenuOpen ? ' is-open' : ''}`}
        aria-label="Main navigation"
      >
        <a
          className="nav-link"
          href="#home"
          onClick={(event) => handleNavigation(event, '#home')}
        >
          Home
        </a>
        <a
          className="nav-link"
          href="#about"
          onClick={(event) => handleNavigation(event, '#about')}
        >
          About Us
        </a>

        <div
          className={`nav-dropdown${isProductsOpen ? ' is-open' : ''}`}
          ref={productsDropdownRef}
        >
          <button
            className="nav-link dropdown-trigger"
            type="button"
            aria-expanded={isProductsOpen}
            aria-controls="products-dropdown-menu"
            onClick={toggleProductsDropdown}
          >
            Products
          </button>
          <div className="dropdown-menu" id="products-dropdown-menu">
            <a
              href="#livestock"
              onClick={(event) => handleNavigation(event, '#livestock')}
            >
              Livestock
            </a>
            <a href="#crops" onClick={(event) => handleNavigation(event, '#crops')}>
              Crops
            </a>
            <a
              href="#seeds-seedlings"
              onClick={(event) => handleNavigation(event, '#seeds-seedlings')}
            >
              Seeds & Seedlings
            </a>
          </div>
        </div>
      </nav>

      <a
        className="cart-link"
        href="#cart"
        aria-label={`View cart with ${cartItemCount} item${
          cartItemCount === 1 ? '' : 's'
        }`}
        onClick={(event) => handleNavigation(event, '#cart')}
      >
        <svg
          className="cart-icon"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M3 4h2l2.2 10.4a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="20" r="1.5" fill="currentColor" />
          <circle cx="18" cy="20" r="1.5" fill="currentColor" />
        </svg>
        <span>Cart</span>
        {cartItemCount > 0 && (
          <strong className="cart-count" aria-label={`${cartItemCount} items`}>
            {cartItemCount}
          </strong>
        )}
      </a>
    </header>
    </>
  );
}

export default Header;
