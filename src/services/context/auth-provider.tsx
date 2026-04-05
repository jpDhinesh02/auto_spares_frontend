import { createContext, useEffect, useMemo, useState } from "react";
import { getCookie, removeCookie, setCookie } from "../utils/cookie-utils";

const USERS_STORAGE_KEY = "spare-parts-users";
interface AuthContextType {
  auth: any;
  setAuth: React.Dispatch<React.SetStateAction<any>>;
  user: any;
  updateUser: (updatedUser: any) => void;
  login: (credentials: { email: string; password: string }) => { success: boolean; message?: string };
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  auth: {},
  setAuth: () => { },
  user: {},
  updateUser: () => { },
  login: () => ({ success: false }),
  logout: () => { },
  isAdmin: false,
});

interface Props {
  children?: React.ReactNode;
}

export const AuthProvider = ({ children }: Props) => {
  const persistedUser = localStorage.getItem("shopUser");
  const initialUser = persistedUser ? JSON.parse(persistedUser) : {};
  const token = { token: getCookie("token") || "" };
  const [auth, setAuth] = useState<any>(token);
  const [user, setUser] = useState<any>(initialUser);

  const updateUser = (updatedUser: any) => {
    const nextUser = {
      ...user,
      ...updatedUser,
    };

    setUser(nextUser);
    localStorage.setItem("shopUser", JSON.stringify(nextUser));

    const existingUsers = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
    const nextUsers = existingUsers.map((existingUser: any) =>
      existingUser.email === nextUser.email
        ? {
            ...existingUser,
            name: nextUser.name || existingUser.name,
            phone: nextUser.phone || existingUser.phone,
            city: nextUser.city || existingUser.city,
            address: nextUser.address || existingUser.address,
          }
        : existingUser
    );

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    window.dispatchEvent(new CustomEvent("shop-users-updated"));
  };

  const login = ({ email, password }: { email: string; password: string }) => {
    if (!email.trim() || !password.trim()) {
      return { success: false, message: "Enter email and password." };
    }

    const normalizedEmail = email.trim().toLowerCase();
    const role = normalizedEmail.includes("admin") ? "admin" : "customer";
    const shopUser = {
      email: normalizedEmail,
      name: email.trim().split("@")[0] || "Customer",
      role,
      phone: "",
      city: "",
      address: "",
    };
    const tokenValue = `shop-token-${Date.now()}`;

    setAuth({
      token: tokenValue,
      email: shopUser.email,
      role,
    });
    setUser(shopUser);
    setCookie("token", tokenValue);
    localStorage.setItem("shopUser", JSON.stringify(shopUser));
    const existingUsers = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]");
    const nextUsers = [
      {
        email: shopUser.email,
        name: shopUser.name,
        role,
        createdAt: new Date().toISOString(),
      },
      ...existingUsers.filter((existingUser: any) => existingUser.email !== shopUser.email),
    ];
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(nextUsers));
    window.dispatchEvent(new CustomEvent("shop-users-updated"));

    return { success: true };
  };

  const logout = () => {
    setAuth({ token: "" });
    setUser({});
    removeCookie("token");
    localStorage.removeItem("shopUser");
  };

  useEffect(() => {
    if (!auth?.token) {
      return;
    }

    const storedUser = localStorage.getItem("shopUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [auth?.token]);

  const value = useMemo(
    () => ({
      auth,
      setAuth,
      user,
      updateUser,
      login,
      logout,
      isAdmin: user?.role === "admin" || auth?.role === "admin",
    }),
    [auth, user]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext;
