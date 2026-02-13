import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalAmount, clearCart } = useContext(CartContext);
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  const handlePlaceOrder = async () => {
    if (!user) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    try {
      const orderData = {
        userId: user.id || user._id, // Handle both id formats
        items: cart.map(item => ({
          foodId: item._id,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount
      };

      await axios.post('http://localhost:5000/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Order placed successfully!');
      clearCart();
      navigate('/');
    } catch (error) {
      console.error('Order failed:', error);
      alert('Failed to place order.');
    }
  };

  if (cart.length === 0) {
    return <div className="text-center mt-20 text-2xl">Your cart is empty</div>;
  }

  return (
    <div className="container mx-auto mt-10 p-4">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>
      <div className="bg-white shadow-md rounded-lg p-6">
        {cart.map((item) => (
          <div key={item._id} className="flex items-center justify-between border-b py-4">
            <div className="flex items-center">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded mr-4" />
              <div>
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-gray-600">${item.price}</p>
              </div>
            </div>
            <div className="flex items-center">
              <button
                className="bg-gray-200 px-3 py-1 rounded"
                onClick={() => updateQuantity(item._id, item.quantity - 1)}
              >
                -
              </button>
              <span className="mx-4">{item.quantity}</span>
              <button
                className="bg-gray-200 px-3 py-1 rounded"
                onClick={() => updateQuantity(item._id, item.quantity + 1)}
              >
                +
              </button>
              <button
                className="ml-4 text-red-500 hover:text-red-700"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <div className="mt-6 flex justify-between items-center">
          <h3 className="text-2xl font-bold">Total: ${totalAmount.toFixed(2)}</h3>
          <button
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600"
            onClick={handlePlaceOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
