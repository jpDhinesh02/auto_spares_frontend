import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuth from "../../services/hooks/useauth";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const helperMessage = useMemo(() => {
    const state = location.state as { message?: string } | null;
    return state?.message || "Login to manage cart and place customer orders.";
  }, [location.state]);

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const response = login({ email, password });

    if (!response.success) {
      setErrorMessage(response.message || "Login failed.");
      return;
    }

    const state = location.state as { from?: { pathname?: string } } | null;
    navigate(state?.from?.pathname || "/cart", { replace: true });
  };

  return (
    <div className="login-page-shell">
      <div className="login-panel">
        <div className="login-copy">
          <span className="eyebrow">Customer access</span>
          <h2>Login only when the customer wants to buy.</h2>
          <p>{helperMessage}</p>
          <ul>
            <li>Browse all spare parts without login</li>
            <li>Protect add-to-cart and order actions</li>
            <li>Keep the storefront visible from first load</li>
          </ul>
        </div>

        <form className="login-form-card" onSubmit={onSubmit}>
          <h3>Sign In</h3>
          <p>Use any email and password to continue. Emails containing `admin` open the admin module.</p>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="customer@example.com"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter password"
          />

          {errorMessage ? <div className="form-error">{errorMessage}</div> : null}

          <button type="submit" className="primary-action wide">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
