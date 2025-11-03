// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AllItems from './AllItems'; // 👈 added this new component

const Home = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* 🌟 Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 text-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-5xl font-bold mb-4">🍕 Order Food Online</h1>
          <p className="text-xl text-red-100 mb-8">
            Get your favorite food delivered fresh and hot to your doorstep
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/restaurants"
              className="bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-red-50 transition font-bold text-lg"
            >
              Browse Restaurants
            </Link>

            {isAuthenticated && user?.role === 'customer' && (
              <Link
                to="/apply-owner"
                className="bg-yellow-400 text-red-600 px-8 py-4 rounded-lg hover:bg-yellow-300 transition font-bold text-lg"
              >
                🏪 List Your Restaurant
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 🧾 Features Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Get your food delivered in 30 minutes or less
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">🍽️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Wide Variety
              </h3>
              <p className="text-gray-600">
                Choose from hundreds of restaurants and cuisines
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="text-5xl mb-4">💳</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Easy Payment
              </h3>
              <p className="text-gray-600">
                Multiple payment options available for your convenience
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 🍔 All Items Section */}
      <div className="bg-white py-10">
        <div className="container mx-auto px-4">
          <AllItems /> {/* 👈 Zomato-style item display */}
        </div>
      </div>

      {/* 🏪 Owner CTA Section - Only for customers */}
      {isAuthenticated && user?.role === 'customer' && (
        <div className="py-16 bg-gradient-to-r from-yellow-400 to-orange-400">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              🏪 Own a Restaurant?
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              Join our platform and reach thousands of hungry customers
            </p>
            <Link
              to="/apply-owner"
              className="bg-red-600 text-white px-10 py-4 rounded-lg hover:bg-red-700 transition font-bold text-lg inline-block"
            >
              Apply to List Your Restaurant
            </Link>
          </div>
        </div>
      )}

      {/* ✨ CTA Section for non-authenticated users */}
      {!isAuthenticated && (
        <div className="py-16 bg-red-600 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <p className="text-xl text-red-100 mb-8">
            Sign up now and get your first order delivered!
          </p>
          <Link
            to="/signup"
            className="bg-white text-red-600 px-8 py-4 rounded-lg hover:bg-red-50 transition font-bold text-lg inline-block"
          >
            Sign Up Now
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
