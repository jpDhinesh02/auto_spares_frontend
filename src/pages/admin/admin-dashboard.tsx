import React, { useMemo, useState } from "react";
import { SparePart } from "../../data/spare-parts";
import { OrderItem, ShopUser, useShop } from "../../services/context/shop-provider";

type AdminSection = "overview" | "products" | "orders" | "users" | "categories" | "brands" | "vehicles";

const emptyProductForm = {
  name: "",
  category: "",
  vehicle: "",
  brand: "",
  price: "0",
  rating: "4.5",
  stock: "0",
  image: "",
  description: "",
  features: "",
};

const emptyUserForm = {
  email: "",
  name: "",
  role: "customer" as ShopUser["role"],
};

function AdminDashboard() {
  const {
    products,
    orders,
    users,
    categories,
    brands,
    vehicles,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    addBrand,
    deleteBrand,
    addVehicle,
    deleteVehicle,
    addUser,
    updateUserRole,
    deleteUser,
    updateOrderStatus,
  } = useShop();

  const [activeSection, setActiveSection] = useState<AdminSection>("overview");
  const [editingProductId, setEditingProductId] = useState("");
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [userForm, setUserForm] = useState(emptyUserForm);
  const [categoryName, setCategoryName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [vehicleName, setVehicleName] = useState("");

  const stats = useMemo(
    () => [
      { label: "Products", value: products.length },
      { label: "Orders", value: orders.length },
      { label: "Users", value: users.length },
      { label: "Categories", value: categories.length },
    ],
    [categories.length, orders.length, products.length, users.length]
  );

  const startEditProduct = (product: SparePart) => {
    setEditingProductId(product.id);
    setProductForm({
      name: product.name,
      category: product.category,
      vehicle: product.vehicle,
      brand: product.brand,
      price: String(product.price),
      rating: String(product.rating),
      stock: String(product.stock),
      image: product.image,
      description: product.description,
      features: product.features.join(", "),
    });
    setActiveSection("products");
  };

  const resetProductForm = () => {
    setEditingProductId("");
    setProductForm(emptyProductForm);
  };

  const submitProduct = (event: React.FormEvent) => {
    event.preventDefault();

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category.trim(),
      vehicle: productForm.vehicle.trim(),
      brand: productForm.brand.trim(),
      price: Number(productForm.price),
      rating: Number(productForm.rating),
      stock: Number(productForm.stock),
      image: productForm.image.trim(),
      description: productForm.description.trim(),
      features: productForm.features
        .split(",")
        .map((feature) => feature.trim())
        .filter(Boolean),
    };

    if (editingProductId) {
      updateProduct(editingProductId, payload);
    } else {
      addProduct(payload);
    }

    resetProductForm();
  };

  const submitUser = (event: React.FormEvent) => {
    event.preventDefault();
    addUser(userForm);
    setUserForm(emptyUserForm);
  };

  const renderTaxonomySection = (
    title: string,
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
    items: string[],
    onAdd: (value: string) => void,
    onDelete: (value: string) => void
  ) => (
    <section className="admin-panel">
      <div className="admin-panel-header">
        <div>
          <span className="eyebrow">Admin master data</span>
          <h3>{title}</h3>
        </div>
      </div>

      <form
        className="admin-inline-form"
        onSubmit={(event) => {
          event.preventDefault();
          onAdd(value);
          setValue("");
        }}
      >
        <input value={value} onChange={(event) => setValue(event.target.value)} placeholder={`Add ${title.toLowerCase()}`} />
        <button type="submit" className="primary-action">
          Add
        </button>
      </form>

      <div className="admin-tag-grid">
        {items.map((item) => (
          <div key={item} className="admin-tag-card">
            <span>{item}</span>
            <button type="button" className="secondary-action" onClick={() => onDelete(item)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="admin-page">

      <section className="admin-overview-grid">
        {stats.map((stat) => (
          <article key={stat.label} className="admin-stat-card">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </section>

      <section className="admin-layout">
        <aside className="admin-sidebar">
          {[
            ["overview", "Overview"],
            ["products", "Products"],
            ["orders", "Orders"],
            ["users", "Users"],
            ["categories", "Categories"],
            ["brands", "Brands"],
            ["vehicles", "Vehicles"],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={activeSection === key ? "admin-nav-button active" : "admin-nav-button"}
              onClick={() => setActiveSection(key as AdminSection)}
            >
              {label}
            </button>
          ))}
        </aside>

        <div className="admin-content">
          {activeSection === "overview" ? (
            <section className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <span className="eyebrow">Back office summary</span>
                  <h3>Recent orders</h3>
                </div>
              </div>

              <div className="admin-table">
                <div className="admin-table-head">
                  <span>Order</span>
                  <span>Customer</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className="admin-table-row">
                    <span>{order.id}</span>
                    <span>{order.customerEmail}</span>
                    <span>Rs. {order.total.toLocaleString("en-IN")}</span>
                    <span>{order.status}</span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {activeSection === "products" ? (
            <>
              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <span className="eyebrow">Catalog manager</span>
                    <h3>{editingProductId ? "Edit product" : "Add product"}</h3>
                  </div>
                  {editingProductId ? (
                    <button type="button" className="secondary-action" onClick={resetProductForm}>
                      Cancel Edit
                    </button>
                  ) : null}
                </div>

                <form className="admin-form-grid" onSubmit={submitProduct}>
                  <label className="admin-field">
                    <span>Product Name</span>
                    <input
                      value={productForm.name}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, name: event.target.value }))}
                      placeholder="Enter product name"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Category</span>
                    <select
                      value={productForm.category}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, category: event.target.value }))}
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="admin-field">
                    <span>Brand</span>
                    <select
                      value={productForm.brand}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, brand: event.target.value }))}
                    >
                      <option value="">Select brand</option>
                      {brands.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="admin-field">
                    <span>Vehicle</span>
                    <select
                      value={productForm.vehicle}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, vehicle: event.target.value }))}
                    >
                      <option value="">Select vehicle</option>
                      {vehicles.map((vehicle) => (
                        <option key={vehicle} value={vehicle}>
                          {vehicle}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="admin-field">
                    <span>Price</span>
                    <input
                      type="number"
                      min="0"
                      value={productForm.price}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, price: event.target.value }))}
                      placeholder="Enter price"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Rating</span>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={productForm.rating}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, rating: event.target.value }))}
                      placeholder="Enter rating"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Stock</span>
                    <input
                      type="number"
                      min="0"
                      value={productForm.stock}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, stock: event.target.value }))}
                      placeholder="Enter stock quantity"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Image URL</span>
                    <input
                      value={productForm.image}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, image: event.target.value }))}
                      placeholder="Enter image URL"
                    />
                  </label>

                  <label className="admin-field admin-field-full">
                    <span>Description</span>
                    <textarea
                      value={productForm.description}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, description: event.target.value }))}
                      placeholder="Enter product description"
                    />
                  </label>

                  <label className="admin-field admin-field-full">
                    <span>Features</span>
                    <textarea
                      value={productForm.features}
                      onChange={(event) => setProductForm((previous) => ({ ...previous, features: event.target.value }))}
                      placeholder="Enter features separated by commas"
                    />
                  </label>

                  <button type="submit" className="primary-action">
                    {editingProductId ? "Update Product" : "Add Product"}
                  </button>
                </form>
              </section>

              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <span className="eyebrow">Catalog records</span>
                    <h3>All products</h3>
                  </div>
                </div>
                <div className="admin-table">
                  <div className="admin-table-head products">
                    <span>Name</span>
                    <span>Category</span>
                    <span>Brand</span>
                    <span>Vehicle</span>
                    <span>Price</span>
                    <span>Actions</span>
                  </div>
                  {products.map((product) => (
                    <div key={product.id} className="admin-table-row products">
                      <span>{product.name}</span>
                      <span>{product.category}</span>
                      <span>{product.brand}</span>
                      <span>{product.vehicle}</span>
                      <span>Rs. {product.price.toLocaleString("en-IN")}</span>
                      <span className="action-cell">
                        <button type="button" className="secondary-action" onClick={() => startEditProduct(product)}>
                          Edit
                        </button>
                        <button type="button" className="secondary-action" onClick={() => deleteProduct(product.id)}>
                          Delete
                        </button>
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : null}

          {activeSection === "orders" ? (
            <section className="admin-panel">
              <div className="admin-panel-header">
                <div>
                  <span className="eyebrow">Order manager</span>
                  <h3>Track and update orders</h3>
                </div>
              </div>
              <div className="admin-table">
                <div className="admin-table-head orders">
                  <span>Order</span>
                  <span>Customer</span>
                  <span>Items</span>
                  <span>Total</span>
                  <span>Status</span>
                </div>
                {orders.map((order: OrderItem) => (
                  <div key={order.id} className="admin-table-row orders">
                    <span>{order.id}</span>
                    <span>{order.customerEmail}</span>
                    <span>{order.items.reduce((count, item) => count + item.quantity, 0)}</span>
                    <span>Rs. {order.total.toLocaleString("en-IN")}</span>
                    <span>
                      <select value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value as OrderItem["status"])}>
                        {["Pending", "Packed", "Shipped", "Delivered"].map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {activeSection === "users" ? (
            <>
              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <span className="eyebrow">User manager</span>
                    <h3>Add user</h3>
                  </div>
                </div>
                <form className="admin-inline-form user-form" onSubmit={submitUser}>
                  <input
                    value={userForm.name}
                    onChange={(event) => setUserForm((previous) => ({ ...previous, name: event.target.value }))}
                    placeholder="Name"
                  />
                  <input
                    type="email"
                    value={userForm.email}
                    onChange={(event) => setUserForm((previous) => ({ ...previous, email: event.target.value }))}
                    placeholder="Email"
                  />
                  <select
                    value={userForm.role}
                    onChange={(event) => setUserForm((previous) => ({ ...previous, role: event.target.value as ShopUser["role"] }))}
                  >
                    <option value="customer">Customer</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button type="submit" className="primary-action">
                    Add User
                  </button>
                </form>
              </section>

              <section className="admin-panel">
                <div className="admin-panel-header">
                  <div>
                    <span className="eyebrow">Access manager</span>
                    <h3>Users and roles</h3>
                  </div>
                </div>
                <div className="admin-table">
                  <div className="admin-table-head users">
                    <span>Name</span>
                    <span>Email</span>
                    <span>Created</span>
                    <span>Role</span>
                    <span>Actions</span>
                  </div>
                  {users.map((user) => (
                    <div key={user.email} className="admin-table-row users">
                      <span>{user.name}</span>
                      <span>{user.email}</span>
                      <span>{new Date(user.createdAt).toLocaleDateString("en-IN")}</span>
                      <span>
                        <select value={user.role} onChange={(event) => updateUserRole(user.email, event.target.value as ShopUser["role"])}>
                          <option value="customer">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </span>
                      <span className="action-cell">
                        <button type="button" className="secondary-action" onClick={() => deleteUser(user.email)}>
                          Delete
                        </button>
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </>
          ) : null}

          {activeSection === "categories"
            ? renderTaxonomySection("Categories", categoryName, setCategoryName, categories, addCategory, deleteCategory)
            : null}
          {activeSection === "brands"
            ? renderTaxonomySection("Brands", brandName, setBrandName, brands, addBrand, deleteBrand)
            : null}
          {activeSection === "vehicles"
            ? renderTaxonomySection("Vehicles", vehicleName, setVehicleName, vehicles, addVehicle, deleteVehicle)
            : null}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
