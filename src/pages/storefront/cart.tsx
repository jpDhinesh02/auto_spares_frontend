import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../services/hooks/useauth";
import { useShop } from "../../services/context/shop-provider";

function CartPage() {
  const { user } = useAuth();
  const { cartItems, cartTotal, removeFromCart, updateQuantity, placeOrder } = useShop();
  const [placedOrderId, setPlacedOrderId] = useState("");

  const shippingCharge = useMemo(() => (cartItems.length ? 250 : 0), [cartItems.length]);
  const grandTotal = cartTotal + shippingCharge;

  const handlePlaceOrder = () => {
    const order = placeOrder(user?.email || "customer@example.com");
    if (order) {
      setPlacedOrderId(order.id);
    }
  };

  return (
    <div className="cart-page">
      <section className="page-heading">
        <div>
          <span className="eyebrow">Protected checkout</span>
          <h2>Cart and order flow</h2>
          <p>Only logged-in users can reach this page and place orders.</p>
        </div>
      </section>

      {placedOrderId ? (
        <div className="success-banner">Order placed successfully. Reference: {placedOrderId}</div>
      ) : null}

      <div className="cart-layout">
        <div className="cart-list">
          {cartItems.length ? (
            cartItems.map((item) => (
              <article key={item.product.id} className="cart-item-card">
                <div>
                  <h3>
                    <Link to={`/?product=${item.product.id}`} className="product-page-link">
                      {item.product.name}
                    </Link>
                  </h3>
                  <p>{item.product.category}</p>
                </div>
                <div className="cart-item-actions">
                  <label htmlFor={`quantity-${item.product.id}`}>Qty</label>
                  <input
                    id={`quantity-${item.product.id}`}
                    type="number"
                    min={1}
                    max={item.product.stock}
                    value={item.quantity}
                    onChange={(event) => updateQuantity(item.product.id, Number(event.target.value))}
                  />
                  <strong>Rs. {(item.product.price * item.quantity).toLocaleString("en-IN")}</strong>
                  <button className="secondary-action" onClick={() => removeFromCart(item.product.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h3>Your cart is empty</h3>
              <p>Add spare parts from the product listing to continue.</p>
            </div>
          )}
        </div>

        <aside className="summary-card">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items total</span>
            <strong>Rs. {cartTotal.toLocaleString("en-IN")}</strong>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <strong>Rs. {shippingCharge.toLocaleString("en-IN")}</strong>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <strong>Rs. {grandTotal.toLocaleString("en-IN")}</strong>
          </div>
          <button className="primary-action wide" disabled={!cartItems.length} onClick={handlePlaceOrder}>
            Place Order
          </button>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
