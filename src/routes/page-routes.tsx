import useAuth from '../services/hooks/useauth';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PrivateRoutes from './private-routes';
import LoginPage from '../pages/storefront/login';
import Storefront from '../pages/storefront/storefront';
import CartPage from '../pages/storefront/cart';
import OrdersPage from '../pages/storefront/orders';
import ProfilePage from '../pages/storefront/profile';
import StoreLayout from '../components/store/store-layout';
import AdminDashboard from '../pages/admin/admin-dashboard';

function PageRoutes() {
    const { auth } = useAuth(); 
    const isAuthenticated = Boolean(auth.token);

    return (
        <Router>
            <Routes>
                <Route element={<StoreLayout />}>
                    <Route path="/" element={<Storefront />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route
                        element={
                            <PrivateRoutes
                                isAuthenticated={isAuthenticated}
                                redirectPath="/login"
                            />
                        }
                    >
                        <Route path="/cart" element={<CartPage />} />
                        <Route path="/orders" element={<OrdersPage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                    </Route>
                    <Route
                        element={
                            <PrivateRoutes
                                isAuthenticated={isAuthenticated}
                                redirectPath="/login"
                                adminOnly
                            />
                        }
                    >
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Route>
                </Route>
            </Routes>
        </Router>
    );
}

export default PageRoutes;
