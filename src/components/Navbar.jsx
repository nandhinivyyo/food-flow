import React, { useState, useContext } from 'react';
import { ShoppingCart, Menu, X, Search, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="font-bold text-2xl tracking-tighter text-gray-800">
              Food<span className="text-primary">Flow</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">Home</Link>
            <a href="/#menu" className="text-gray-600 hover:text-primary font-medium transition-colors">Menu</a>
            <a href="/#about" className="text-gray-600 hover:text-primary font-medium transition-colors">About</a>
            <a href="/#contact" className="text-gray-600 hover:text-primary font-medium transition-colors">Contact</a>
            {user && (
              <Link to="/add-recipe" className="text-gray-600 hover:text-primary font-medium transition-colors">Add Recipe</Link>
            )}
          </div>

          {/* Icons & Buttons */}
          <div className="hidden md:flex items-center space-x-5">
            <button className="text-gray-600 hover:text-primary transition-colors">
              <Search size={22} />
            </button>
            <Link to="/cart" className="relative cursor-pointer text-gray-600 hover:text-primary transition-colors">
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Link>
            
            {user ? (
               <div className="flex items-center gap-4">
                  <span className="text-gray-700 font-medium">Hi, {user.name}</span>
                  <button onClick={handleLogout} className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-semibold transition-colors text-gray-700">
                    Logout
                  </button>
               </div>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full text-sm font-semibold transition-colors text-gray-700">
                  <User size={18} />
                  <span>Login</span>
                </Link>
                <Link to="/signup" className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all transform hover:-translate-y-0.5">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary transition-colors">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link to="/" className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary">Home</Link>
            <a href="/#menu" className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary">Menu</a>
            {user && (
               <Link to="/add-recipe" className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary">Add Recipe</Link>
            )}
            {!user && (
              <div className="pt-4 flex gap-3">
                <Link to="/login" className="flex-1 bg-gray-100 py-3 rounded-xl font-semibold text-gray-700 text-center">Login</Link>
                <Link to="/signup" className="flex-1 bg-primary text-white py-3 rounded-xl font-semibold text-center">Sign Up</Link>
              </div>
            )}
            {user && (
               <button onClick={handleLogout} className="w-full mt-4 bg-gray-100 py-3 rounded-xl font-semibold text-gray-700">Logout</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
