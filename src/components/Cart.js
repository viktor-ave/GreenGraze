import { useEffect, useState } from 'react';
import './Cart.css';

const formats = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

function imageSources(product) {
  return [
    ...(product.imageSources || []),
    ...formats.map((format) => `/${product.slug}.${format}`),
    ...formats.map((format) => `/products/${product.slug}.${format}`),
    product.fallback,
  ].filter(Boolean);
}

function CartProductImage({ product }) {
  const [imageIndex, setImageIndex] = useState(0);
  const sources = imageSources(product);

  useEffect(() => {
    setImageIndex(0);
  }, [product.slug]);

  return (
    <img
      src={sources[imageIndex]}
      alt={product.name}
      onError={() => {
        setImageIndex((currentIndex) =>
          Math.min(currentIndex + 1, sources.length - 1)
        );
      }}
    />
  );
}

function priceValue(price) {
  const match = price.match(/[\d,]+/);
  return match ? Number(match[0].replace(/,/g, '')) : 0;
}

function formatPrice(value) {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(value);
}

function Cart({ items, onNavigate, onRemoveItem, onUpdateQuantity }) {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + priceValue(item.product.price) * item.quantity,
    0
  );
  const orderLines = items
    .map(
      ({ product, quantity }) =>
        `${quantity} x ${product.name} (${product.price})`
    )
    .join('\n');
  const checkoutHref = `mailto:vynxdevofficial@gmail.com?subject=${encodeURIComponent(
    'GreenGraze cart order inquiry'
  )}&body=${encodeURIComponent(
    `Hello GreenGraze,\n\nI would like to confirm availability and delivery for this order:\n\n${orderLines}\n\nEstimated subtotal: ${formatPrice(
      subtotal
    )}\nItems: ${itemCount}\n\nName:\nPhone:\nDelivery location:\nPreferred delivery date:\n\nThank you.`
  )}`;

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3 4h2l2.2 10.4a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
              <circle cx="10" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
          </div>
          <p className="cart-eyebrow">Your Cart</p>
          <h1>Nothing has been added yet.</h1>
          <p>
            Browse GreenGraze products and add the farm items you want to order.
            They will appear here with quantity controls and an order summary.
          </p>
          <div className="empty-actions">
            <button type="button" onClick={() => onNavigate('#livestock')}>
              Shop Livestock
            </button>
            <button type="button" onClick={() => onNavigate('#crops')}>
              Shop Crops
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <p className="cart-eyebrow">Shopping Cart</p>
          <h1>Review your GreenGraze order.</h1>
        </div>
        <span>{itemCount} item{itemCount === 1 ? '' : 's'}</span>
      </div>

      <div className="cart-layout">
        <div className="cart-items" aria-label="Cart items">
          <div className="cart-shop-strip">
            <strong>GreenGraze Farm Store</strong>
            <span>Local delivery and pickup available</span>
          </div>

          {items.map(({ product, quantity }) => {
            const unitPrice = priceValue(product.price);
            const lineTotal = unitPrice * quantity;

            return (
              <article className="cart-item" key={product.slug}>
                <figure className="cart-item-image">
                  <CartProductImage product={product} />
                </figure>

                <div className="cart-item-copy">
                  <p>{product.category}</p>
                  <h2>{product.name}</h2>
                  <span>{product.delivery}</span>
                  {product.offer && <strong>{product.offer}</strong>}
                </div>

                <div className="cart-item-price">
                  <strong>{product.price}</strong>
                  {lineTotal > 0 && <span>{formatPrice(lineTotal)}</span>}
                </div>

                <div className="quantity-control" aria-label={`${product.name} quantity`}>
                  <button
                    type="button"
                    aria-label={`Decrease ${product.name} quantity`}
                    onClick={() =>
                      onUpdateQuantity(product.slug, quantity - 1)
                    }
                  >
                    -
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase ${product.name} quantity`}
                    onClick={() =>
                      onUpdateQuantity(product.slug, quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="cart-remove"
                  type="button"
                  onClick={() => onRemoveItem(product.slug)}
                >
                  Remove
                </button>
              </article>
            );
          })}
        </div>

        <aside className="cart-summary" aria-label="Cart summary">
          <h2>Order Summary</h2>
          <div>
            <span>Items</span>
            <strong>{itemCount}</strong>
          </div>
          <div>
            <span>Subtotal estimate</span>
            <strong>{formatPrice(subtotal)}</strong>
          </div>
          <div>
            <span>Delivery</span>
            <strong>Confirm on order</strong>
          </div>
          <p>
            Prices are estimated from listed units. GreenGraze will confirm
            seasonal availability, quantity, and delivery before payment.
          </p>
          <a className="checkout-link" href={checkoutHref}>
            Send Order Inquiry
          </a>
          <button
            className="summary-secondary"
            type="button"
            onClick={() => onNavigate('#crops')}
          >
            Continue Shopping
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Cart;
