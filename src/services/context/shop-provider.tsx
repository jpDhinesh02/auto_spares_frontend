import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { SparePart, spareParts } from "../../data/spare-parts";

export interface CartItem {
  product: SparePart;
  quantity: number;
}

export interface OrderItem {
  id: string;
  customerEmail: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  status: "Pending" | "Packed" | "Shipped" | "Delivered";
}

export interface ShopUser {
  email: string;
  name: string;
  role: "admin" | "customer";
  createdAt: string;
}

interface ProductInput {
  id?: string;
  name: string;
  category: string;
  vehicle: string;
  brand: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
  features: string[];
}

interface ShopContextType {
  products: SparePart[];
  cartItems: CartItem[];
  orders: OrderItem[];
  users: ShopUser[];
  categories: string[];
  brands: string[];
  vehicles: string[];
  addToCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  placeOrder: (customerEmail: string) => OrderItem | null;
  cartCount: number;
  cartTotal: number;
  addProduct: (product: ProductInput) => void;
  updateProduct: (productId: string, product: ProductInput) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (name: string) => void;
  deleteCategory: (name: string) => void;
  addBrand: (name: string) => void;
  deleteBrand: (name: string) => void;
  addVehicle: (name: string) => void;
  deleteVehicle: (name: string) => void;
  addUser: (user: Omit<ShopUser, "createdAt">) => void;
  updateUserRole: (email: string, role: ShopUser["role"]) => void;
  deleteUser: (email: string) => void;
  updateOrderStatus: (orderId: string, status: OrderItem["status"]) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const PRODUCTS_STORAGE_KEY = "spare-parts-products";
const CART_STORAGE_KEY = "spare-parts-cart";
const ORDER_STORAGE_KEY = "spare-parts-orders";
const USERS_STORAGE_KEY = "spare-parts-users";
const CATEGORIES_STORAGE_KEY = "spare-parts-categories";
const BRANDS_STORAGE_KEY = "spare-parts-brands";
const VEHICLES_STORAGE_KEY = "spare-parts-vehicles";

const defaultUsers: ShopUser[] = [
  {
    email: "admin@roadready.com",
    name: "Admin",
    role: "admin",
    createdAt: new Date("2026-01-01").toISOString(),
  },
  {
    email: "customer@roadready.com",
    name: "Customer",
    role: "customer",
    createdAt: new Date("2026-01-02").toISOString(),
  },
];

function getStoredValue<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getSeedCategories() {
  return Array.from(new Set(spareParts.map((product) => product.category))).sort();
}

function getSeedBrands() {
  return Array.from(new Set(spareParts.map((product) => product.brand))).sort();
}

function getSeedVehicles() {
  return Array.from(new Set(spareParts.map((product) => product.vehicle))).sort();
}

export const ShopProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState<SparePart[]>(() => getStoredValue(PRODUCTS_STORAGE_KEY, spareParts));
  const [cartItems, setCartItems] = useState<CartItem[]>(() => getStoredValue(CART_STORAGE_KEY, []));
  const [orders, setOrders] = useState<OrderItem[]>(() => getStoredValue(ORDER_STORAGE_KEY, []));
  const [users, setUsers] = useState<ShopUser[]>(() => getStoredValue(USERS_STORAGE_KEY, defaultUsers));
  const [categories, setCategories] = useState<string[]>(() => getStoredValue(CATEGORIES_STORAGE_KEY, getSeedCategories()));
  const [brands, setBrands] = useState<string[]>(() => getStoredValue(BRANDS_STORAGE_KEY, getSeedBrands()));
  const [vehicles, setVehicles] = useState<string[]>(() => getStoredValue(VEHICLES_STORAGE_KEY, getSeedVehicles()));

  useEffect(() => {
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    const syncUsers = () => {
      setUsers(getStoredValue(USERS_STORAGE_KEY, defaultUsers));
    };

    window.addEventListener("shop-users-updated", syncUsers);

    return () => {
      window.removeEventListener("shop-users-updated", syncUsers);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(BRANDS_STORAGE_KEY, JSON.stringify(brands));
  }, [brands]);

  useEffect(() => {
    localStorage.setItem(VEHICLES_STORAGE_KEY, JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) => {
          const currentProduct = products.find((product) => product.id === item.product.id);

          if (!currentProduct) {
            return null;
          }

          return {
            product: currentProduct,
            quantity: Math.min(item.quantity, currentProduct.stock),
          };
        })
        .filter((item): item is CartItem => Boolean(item && item.quantity > 0))
    );
  }, [products]);

  const addToCart = (productId: string) => {
    const product = products.find((item) => item.id === productId);
    if (!product) {
      return;
    }

    setCartItems((previousItems) => {
      const existingItem = previousItems.find((item) => item.product.id === productId);
      if (existingItem) {
        return previousItems.map((item) =>
          item.product.id === productId
            ? { ...item, product, quantity: Math.min(item.quantity + 1, product.stock) }
            : item
        );
      }

      return [...previousItems, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: Math.max(1, Math.min(quantity, item.product.stock)),
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCartItems((previousItems) => previousItems.filter((item) => item.product.id !== productId));
  };

  const placeOrder = (customerEmail: string) => {
    if (!cartItems.length) {
      return null;
    }

    const order: OrderItem = {
      id: `ORD-${Date.now()}`,
      customerEmail,
      items: cartItems,
      total: cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0),
      createdAt: new Date().toISOString(),
      status: "Pending",
    };

    const existingUser = users.find((user) => user.email === customerEmail);
    if (!existingUser) {
      setUsers((previousUsers) => [
        {
          email: customerEmail,
          name: customerEmail.split("@")[0] || "Customer",
          role: "customer",
          createdAt: new Date().toISOString(),
        },
        ...previousUsers,
      ]);
    }

    setOrders((previousOrders) => [order, ...previousOrders]);
    setCartItems([]);
    return order;
  };

  const addProduct = (product: ProductInput) => {
    const nextProduct: SparePart = {
      ...product,
      id: product.id?.trim() ? product.id : createSlug(product.name),
      features: product.features.filter(Boolean),
    };

    setProducts((previousProducts) => [nextProduct, ...previousProducts.filter((item) => item.id !== nextProduct.id)]);
    setCategories((previous) => Array.from(new Set([...previous, nextProduct.category])).sort());
    setBrands((previous) => Array.from(new Set([...previous, nextProduct.brand])).sort());
    setVehicles((previous) => Array.from(new Set([...previous, nextProduct.vehicle])).sort());
  };

  const updateProduct = (productId: string, product: ProductInput) => {
    const nextProduct: SparePart = {
      ...product,
      id: productId,
      features: product.features.filter(Boolean),
    };

    setProducts((previousProducts) =>
      previousProducts.map((item) => (item.id === productId ? nextProduct : item))
    );
    setCategories((previous) => Array.from(new Set([...previous, nextProduct.category])).sort());
    setBrands((previous) => Array.from(new Set([...previous, nextProduct.brand])).sort());
    setVehicles((previous) => Array.from(new Set([...previous, nextProduct.vehicle])).sort());
  };

  const deleteProduct = (productId: string) => {
    setProducts((previousProducts) => previousProducts.filter((item) => item.id !== productId));
    setCartItems((previousItems) => previousItems.filter((item) => item.product.id !== productId));
  };

  const addCategory = (name: string) => {
    const normalized = name.trim();
    if (!normalized) {
      return;
    }

    setCategories((previous) => Array.from(new Set([...previous, normalized])).sort());
  };

  const deleteCategory = (name: string) => {
    setCategories((previous) => previous.filter((item) => item !== name));
  };

  const addBrand = (name: string) => {
    const normalized = name.trim();
    if (!normalized) {
      return;
    }

    setBrands((previous) => Array.from(new Set([...previous, normalized])).sort());
  };

  const deleteBrand = (name: string) => {
    setBrands((previous) => previous.filter((item) => item !== name));
  };

  const addVehicle = (name: string) => {
    const normalized = name.trim();
    if (!normalized) {
      return;
    }

    setVehicles((previous) => Array.from(new Set([...previous, normalized])).sort());
  };

  const deleteVehicle = (name: string) => {
    setVehicles((previous) => previous.filter((item) => item !== name));
  };

  const addUser = (user: Omit<ShopUser, "createdAt">) => {
    if (!user.email.trim()) {
      return;
    }

    setUsers((previousUsers) => {
      const nextUser: ShopUser = {
        ...user,
        email: user.email.trim().toLowerCase(),
        name: user.name.trim() || user.email.trim().split("@")[0],
        createdAt: new Date().toISOString(),
      };

      return [nextUser, ...previousUsers.filter((item) => item.email !== nextUser.email)];
    });
  };

  const updateUserRole = (email: string, role: ShopUser["role"]) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) => (user.email === email ? { ...user, role } : user))
    );
  };

  const deleteUser = (email: string) => {
    setUsers((previousUsers) => previousUsers.filter((user) => user.email !== email));
  };

  const updateOrderStatus = (orderId: string, status: OrderItem["status"]) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };

  const value = useMemo(
    () => ({
      products,
      cartItems,
      orders,
      users,
      categories,
      brands,
      vehicles,
      addToCart,
      updateQuantity,
      removeFromCart,
      placeOrder,
      cartCount: cartItems.reduce((count, item) => count + item.quantity, 0),
      cartTotal: cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0),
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
    }),
    [brands, cartItems, categories, orders, products, users, vehicles]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used within ShopProvider");
  }

  return context;
};
