import React from "react";
import { Link } from "react-router-dom";
import { useShop } from "../../services/context/shop-provider";

function OrdersPage() {
  const { orders } = useShop();

  return (
    <div className="orders-page">
      <section className="page-heading">
        <div>
          <span className="eyebrow">Customer orders</span>
          <h2>Recent order list</h2>
          <p>This page shows the orders placed after login inside the storefront.</p>
        </div>
      </section>

      <div className="orders-list">
        {orders.length ? (
          orders.map((order) => (
            <article key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <strong>{order.id}</strong>
                  <span>{new Date(order.createdAt).toLocaleString("en-IN")}</span>
                </div>
                <div>
                  <strong>Rs. {order.total.toLocaleString("en-IN")}</strong>
                  <span>{order.status}</span>
                </div>
              </div>

              <p>{order.customerEmail}</p>

              <div className="order-tags">
                {order.items.map((item) => (
                  <Link key={`${order.id}-${item.product.id}`} to={`/?product=${item.product.id}`} className="product-page-link order-product-link">
                    {item.product.name} x {item.quantity}
                  </Link>
                ))}
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state">
            <h3>No orders yet</h3>
            <p>Place the first spare parts order from the cart page.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersPage;
