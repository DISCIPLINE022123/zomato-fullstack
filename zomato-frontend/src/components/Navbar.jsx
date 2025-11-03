// src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="bg-red-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold">
            🍕 Zomato
          </Link>

          <div className="flex items-center gap-6">
            <Link to="/" className="hover:text-red-200 transition">
              Home
            </Link>
            <Link to="/restaurants" className="hover:text-red-200 transition">
              Restaurants
            </Link>

            {isAuthenticated ? (
              <>
                {/* Show Admin Dashboard for admin */}
                {user?.role === 'admin' && (
                  <Link 
                    to="/admin-dashboard" 
                    className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition font-semibold"
                  >
                    👑 Admin
                  </Link>
                )}
                
                {/* Show Owner Dashboard for owner */}
                {user?.role === 'owner' && (
                  <Link 
                    to="/owner-dashboard" 
                    className="bg-yellow-400 text-red-600 px-4 py-2 rounded-lg hover:bg-yellow-300 transition font-semibold"
                  >
                    📊 Dashboard
                  </Link>
                )}
                
                <Link to="/cart" className="relative hover:text-red-200 transition">
                  🛒 Cart
                  {getItemCount() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                      {getItemCount()}
                    </span>
                  )}
                </Link>
                
                <div className="flex items-center gap-3">
                  <div className="text-sm">
                    <div className="font-semibold">Hi, {user?.name}!</div>
                    <div className="text-xs text-red-200 capitalize">{user?.role}</div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition font-semibold"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hover:text-red-200 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-white text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition font-semibold"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;