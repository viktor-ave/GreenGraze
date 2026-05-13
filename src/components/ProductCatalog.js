import { useEffect, useState } from 'react';
import './ProductCatalog.css';

const formats = ['avif', 'webp', 'jpg', 'jpeg', 'png'];

function imageSources(slug, fallback) {
  return [
    ...formats.map((format) => `/${slug}.${format}`),
    ...formats.map((format) => `/products/${slug}.${format}`),
    fallback,
  ];
}

function ProductImage({ slug, fallback, alt, sources: customSources }) {
  const [imageIndex, setImageIndex] = useState(0);
  const sources = customSources || imageSources(slug, fallback);

  useEffect(() => {
    setImageIndex(0);
  }, [slug, customSources]);

  return (
    <img
      src={sources[imageIndex]}
      alt={alt}
      onError={() => {
        setImageIndex((currentIndex) =>
          Math.min(currentIndex + 1, sources.length - 1)
        );
      }}
    />
  );
}

function ProductDetail({ product, onAddToCart, onClose }) {
  const gallery = product.gallery || [product.slug];
  const gallerySources = product.gallerySources || [];

  return (
    <section className="product-detail" aria-label={`${product.name} details`}>
      <button className="detail-close" type="button" onClick={onClose}>
        Close
      </button>

      <div className="detail-gallery">
        {gallery.slice(0, 3).map((imageSlug, index) => (
          <figure key={imageSlug}>
            <ProductImage
              slug={imageSlug}
              fallback={product.fallback}
              alt={`${product.name} view ${index + 1}`}
              sources={gallerySources[index]}
            />
          </figure>
        ))}
      </div>

      <div className="detail-copy">
        <p className="catalog-eyebrow">{product.category}</p>
        <h2>{product.name}</h2>
        <p>{product.description}</p>

        <dl className="detail-specs">
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div className="detail-footer">
          <strong>{product.price}</strong>
          <button type="button" onClick={() => onAddToCart(product)}>
            Add To Cart
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAddToCart, onSelect }) {
  return (
    <article className="product-card">
      {product.offer && <span className="product-offer">{product.offer}</span>}

      <button
        className="product-image-button"
        type="button"
        onClick={() => onSelect(product)}
        aria-label={`View ${product.name} details`}
      >
        <ProductImage
          slug={product.slug}
          fallback={product.fallback}
          alt={product.name}
          sources={product.imageSources}
        />
      </button>

      <div className="product-card-copy">
        <p>{product.category}</p>
        <h3>{product.name}</h3>
        <dl>
          {product.specs.slice(0, 3).map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
        <span className="delivery-note">{product.delivery}</span>
        <div className="product-card-footer">
          <strong>{product.price}</strong>
          <button type="button" onClick={() => onAddToCart(product)}>
            Add To Cart
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductCatalog({
  id,
  eyebrow,
  title,
  intro,
  products,
  featuredSlug,
  onAddToCart,
}) {
  const featuredProduct =
    products.find((product) => product.slug === featuredSlug) || products[0];
  const [selectedProduct, setSelectedProduct] = useState(featuredProduct);

  return (
    <section className="catalog-page" id={id}>
      <div className="catalog-header">
        <p className="catalog-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={onAddToCart}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.name}
            product={product}
            onAddToCart={onAddToCart}
            onSelect={setSelectedProduct}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductCatalog;
