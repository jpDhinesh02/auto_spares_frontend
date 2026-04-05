import React, { useMemo } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import useAuth from "../../services/hooks/useauth";
import { useShop } from "../../services/context/shop-provider";
import shoppingCartIcon from "../../assets/shopping-cart.svg";

function Storefront() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { auth } = useAuth();
  const { products, addToCart } = useShop();

  const selectedCategory = searchParams.get("category") || "All";
  const selectedVehicle = searchParams.get("vehicle") || "All";
  const selectedBrand = searchParams.get("brand") || "All";
  const searchTerm = searchParams.get("q") || "";
  const selectedProductId = searchParams.get("product") || "";

  const filteredProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesVehicle = selectedVehicle === "All" || product.vehicle === selectedVehicle;
      const matchesBrand = selectedBrand === "All" || product.brand === selectedBrand;
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.vehicle.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term);

      return matchesCategory && matchesVehicle && matchesBrand && matchesSearch;
    });
  }, [products, searchTerm, selectedBrand, selectedCategory, selectedVehicle]);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) || null,
    [products, selectedProductId]
  );

  const relatedProducts = useMemo(() => {
    if (!selectedProduct) {
      return [];
    }

    return products
      .filter(
        (product) =>
          product.id !== selectedProduct.id &&
          (product.category === selectedProduct.category ||
            product.brand === selectedProduct.brand ||
            product.vehicle === selectedProduct.vehicle)
      )
      .slice(0, 4);
  }, [products, selectedProduct]);

  const updateProductSelection = (productId: string) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("product", productId);
    setSearchParams(nextParams);
  };

  const clearProductSelection = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("product");
    setSearchParams(nextParams);
  };

  const handleProtectedAction = (productId: string) => {
    if (!auth?.token) {
      navigate("/login", {
        state: {
          from: location,
          message: "Login to add products to cart and place your order.",
        },
      });
      return;
    }

    addToCart(productId);
  };

  return (
    <div className="storefront-page">
      {selectedProduct ? (
        <section className="product-detail-panel">
          <div
            className="product-detail-media"
            style={{ backgroundImage: `linear-gradient(180deg, rgba(6,18,36,0.08), rgba(6,18,36,0.45)), url(${selectedProduct.image})` }}
          />

          <div className="product-detail-content">
            <div className="product-detail-header">
              <div>
                <span className="eyebrow">Selected product</span>
                <h2>{selectedProduct.name}</h2>
                <p>{selectedProduct.description}</p>
              </div>
              <button type="button" className="text-back-button" onClick={clearProductSelection}>
                Back
              </button>
            </div>

            <div className="product-highlights">
              <span>{selectedProduct.brand}</span>
              <span>{selectedProduct.category}</span>
              <span>{selectedProduct.vehicle}</span>
            </div>

            <div className="product-detail-grid">
              <div className="detail-card">
                <span>Price</span>
                <strong>Rs. {selectedProduct.price.toLocaleString("en-IN")}</strong>
              </div>
              <div className="detail-card">
                <span>Rating</span>
                <strong>{selectedProduct.rating}</strong>
              </div>
              <div className="detail-card">
                <span>Availability</span>
                <strong>{selectedProduct.stock} in stock</strong>
              </div>
            </div>

            <div className="feature-list">
              {selectedProduct.features.map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>

            <div className="product-detail-actions">
              <button
                type="button"
                className="cart-icon-button"
                onClick={() => handleProtectedAction(selectedProduct.id)}
                aria-label="Add to cart"
                title="Add to cart"
              >
                <img src={shoppingCartIcon} alt="" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="results-header">
        <div>
          <strong>{filteredProducts.length}</strong>
          <span> products found</span>
        </div>
        <p>
          Search: {searchTerm || "All"} | Category: {selectedCategory} | Vehicle: {selectedVehicle} | Brand: {selectedBrand}
        </p>
      </section>

      <section className="products-grid">
        {filteredProducts.map((product) => (
          <article key={product.id} className="product-card">
            <div
              className="product-image"
              style={{ backgroundImage: `linear-gradient(180deg, rgba(6,18,36,0.18), rgba(6,18,36,0.72)), url(${product.image})` }}
              onClick={() => updateProductSelection(product.id)}
            >
              <span>{product.category}</span>
            </div>

            <div className="product-content">
              <div className="product-meta">
                <h3>
                  <button type="button" className="product-link-button" onClick={() => updateProductSelection(product.id)}>
                    {product.name}
                  </button>
                </h3>
                <span>{product.vehicle}</span>
              </div>

              <p>{product.description}</p>

              <div className="product-highlights">
                <span>{product.brand}</span>
                <span>{product.category}</span>
              </div>

              <div className="feature-list">
                {product.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>

              <div className="product-footer">
                <div>
                  <strong>Rs. {product.price.toLocaleString("en-IN")}</strong>
                  <span>
                    {product.rating} rating | {product.stock} in stock
                  </span>
                </div>
                <button
                  type="button"
                  className="cart-icon-button"
                  onClick={() => handleProtectedAction(product.id)}
                  aria-label="Add to cart"
                  title="Add to cart"
                >
                  <img src={shoppingCartIcon} alt="" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}

        {!filteredProducts.length ? (
          <div className="empty-state">
            <h3>No matching products</h3>
            <p>Try another category, vehicle, brand, or clear the filters.</p>
          </div>
        ) : null}
      </section>

      {selectedProduct && relatedProducts.length ? (
        <section className="related-products-section">
          <div className="section-heading-row">
            <div>
              <span className="eyebrow">You may also need</span>
              <h3>Related products</h3>
            </div>
          </div>

          <div className="related-products-grid">
            {relatedProducts.map((product) => (
              <article key={product.id} className="related-product-card">
                <div
                  className="related-product-image"
                  style={{ backgroundImage: `linear-gradient(180deg, rgba(6,18,36,0.08), rgba(6,18,36,0.55)), url(${product.image})` }}
                />
                <div className="related-product-content">
                  <button type="button" className="product-link-button" onClick={() => updateProductSelection(product.id)}>
                    {product.name}
                  </button>
                  <p>{product.brand} | {product.category}</p>
                  <strong>Rs. {product.price.toLocaleString("en-IN")}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default Storefront;
