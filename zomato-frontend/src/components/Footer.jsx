// src/components/Footer.jsx
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">🍕 Zomato Clone</h3>
            <p className="text-gray-400">
              Order your favorite food from top restaurants near you.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/restaurants" className="hover:text-white transition">
                  Restaurants
                </a>
              </li>
              <li>
                <a href="/cart" className="hover:text-white transition">
                  Cart
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>📧 support@zomato.com</li>
              <li>📞 +91 1234567890</li>
              <li>📍 Mumbai, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2025 Zomato Clone. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;