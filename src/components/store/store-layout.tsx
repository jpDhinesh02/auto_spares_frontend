import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import useAuth from "../../services/hooks/useauth";
import { useShop } from "../../services/context/shop-provider";
import userIcon from "../../assets/user.svg";
import filterIcon from "../../assets/filter.svg";
import "../../styles/store/storefront.scss";

function StoreLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { auth, user, logout, isAdmin } = useAuth();
  const { cartCount, categories, brands, vehicles } = useShop();
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [filterPanelOpen, setFilterPanelOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const buildFilterPath = (key: string, value: string) => `/?${new URLSearchParams({ [key]: value }).toString()}`;
  const isProductsActive = location.pathname === "/";
  const isCartActive = location.pathname === "/cart";
  const isOrdersActive = location.pathname === "/orders";
  const isAdminActive = location.pathname === "/admin";
  const isStorefrontPage = location.pathname === "/";
  const searchTerm = searchParams.get("q") || "";
  const selectedCategory = searchParams.get("category") || "All";
  const selectedVehicle = searchParams.get("vehicle") || "All";
  const selectedBrand = searchParams.get("brand") || "All";

  const updateFilter = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (!value.trim() || value === "All") {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("category");
    nextParams.delete("vehicle");
    nextParams.delete("brand");
    setSearchParams(nextParams);
  };

  useEffect(() => {
    if (!filterPanelOpen) {
      return;
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFilterPanelOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [filterPanelOpen]);

  return (
    <div className="storefront-shell">
      <header className="storefront-header">
        <div className="header-topline">
          <Link to="/" className="brand-block">
            <div className="brand-mark">
              <span>RR</span>
            </div>
            <div className="brand-copy">
              <span className="brand-kicker">Auto Parts Marketplace</span>
              <h1>RoadReady Spares</h1>
              <p>Quality spare parts for cars, SUVs, and commercial vehicles</p>
            </div>
          </Link>

          <div className="storefront-actions">
            {auth?.token ? (
              <div
                className={`profile-menu ${profileMenuOpen ? "open" : ""}`}
                onMouseEnter={() => setProfileMenuOpen(true)}
                onMouseLeave={() => setProfileMenuOpen(false)}
                onFocus={() => setProfileMenuOpen(true)}
                onBlur={() => setProfileMenuOpen(false)}
              >
                <button
                  className="secondary-action compact-action user-profile"
                  onClick={() => setProfileMenuOpen((previous) => !previous)}
                  aria-label="My profile"
                  title={user?.email || "My profile"}
                >
                  <img src={userIcon} alt="" aria-hidden="true" />
                </button>

                <div className="profile-menu-dropdown">
                  <button
                    type="button"
                    className="profile-menu-item"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate("/profile");
                    }}
                  >
                    My Profile
                  </button>
                  <button
                    type="button"
                    className="profile-menu-item"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      logout();
                      navigate("/");
                    }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                className="primary-action compact-action user-profile"
                onClick={() => navigate("/login", { state: { from: location } })}
                aria-label="Login"
                title="Login"
              >
                <img src={userIcon} alt="" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="header-navigation-bar">
          <nav className="storefront-nav">
            <div
              className={`catalog-menu ${catalogOpen ? "open" : ""}`}
              onMouseEnter={() => setCatalogOpen(true)}
              onMouseLeave={() => setCatalogOpen(false)}
            >
              <button
                type="button"
                className={`catalog-trigger ${isProductsActive ? "active" : ""}`}
                onClick={() => {
                  setCatalogOpen((previous) => !previous);
                  navigate("/");
                }}
              >
                Products
              </button>

              <div className="catalog-dropdown">
                <div className="catalog-column">
                  <span className="catalog-title">Category</span>
                  {categories.map((category) => (
                    <Link key={category} to={buildFilterPath("category", category)} onClick={() => setCatalogOpen(false)}>
                      {category}
                    </Link>
                  ))}
                </div>

                <div className="catalog-column">
                  <span className="catalog-title">Vehicle</span>
                  {vehicles.map((vehicle) => (
                    <Link key={vehicle} to={buildFilterPath("vehicle", vehicle)} onClick={() => setCatalogOpen(false)}>
                      {vehicle}
                    </Link>
                  ))}
                </div>

                <div className="catalog-column">
                  <span className="catalog-title">Brand</span>
                  {brands.map((brand) => (
                    <Link key={brand} to={buildFilterPath("brand", brand)} onClick={() => setCatalogOpen(false)}>
                      {brand}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/cart" className={isCartActive ? "active" : ""}>
              Cart
              <span className="nav-count">{cartCount}</span>
            </Link>

            <Link to="/orders" className={isOrdersActive ? "active" : ""}>
              Orders
            </Link>

            {isAdmin ? (
              <Link to="/admin" className={isAdminActive ? "active" : ""}>
                Admin
              </Link>
            ) : null}
          </nav>

          {isStorefrontPage ? (
            <div className="header-tools">
              <div className="header-search">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => updateFilter("q", event.target.value)}
                  placeholder="Search products, brands, vehicles"
                />
              </div>

              <button
                type="button"
                className="secondary-action header-filter-button"
                onClick={() => setFilterPanelOpen(true)}
                aria-label="Open filters"
                title="Filters"
              >
                <img src={filterIcon} alt="" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </header>

      {isStorefrontPage && filterPanelOpen ? (
        <div className="filter-overlay" onClick={() => setFilterPanelOpen(false)}>
          <aside className="filter-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="filter-drawer-header">
              <div>
                <span className="eyebrow">Refine catalog</span>
                <h3>Filter products</h3>
              </div>
              <button type="button" className="text-back-button" onClick={() => setFilterPanelOpen(false)}>
                Back
              </button>
            </div>

            <div className="filter-drawer-body">
              <label>
                <span>Category</span>
                <select value={selectedCategory} onChange={(event) => updateFilter("category", event.target.value)}>
                  <option value="All">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Vehicle</span>
                <select value={selectedVehicle} onChange={(event) => updateFilter("vehicle", event.target.value)}>
                  <option value="All">All Vehicles</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle} value={vehicle}>
                      {vehicle}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Brand</span>
                <select value={selectedBrand} onChange={(event) => updateFilter("brand", event.target.value)}>
                  <option value="All">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="filter-drawer-footer">
              <button type="button" className="secondary-action" onClick={clearFilters}>
                Clear Filters
              </button>
              <button type="button" className="apply-filter-button" onClick={() => setFilterPanelOpen(false)}>
                Apply
              </button>
            </div>
          </aside>
        </div>
      ) : null}

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default StoreLayout;
