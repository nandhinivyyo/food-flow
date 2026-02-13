import React, { useState, useEffect, useContext } from 'react';
import { Plus, Star } from 'lucide-react';
import axios from 'axios';
import { CartContext } from '../context/CartContext';

const PopularItems = () => {
  const [items, setItems] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/food');
        setItems(res.data);
      } catch (error) {
        console.error('Error fetching food items:', error);
      }
    };
    fetchItems();
  }, []);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Dishes</h2>
          <p className="text-gray-600">Our best-selling dishes that customers love</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item._id} className="bg-white p-4 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group">
              <div className="relative overflow-hidden rounded-2xl h-48 mb-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-bold text-gray-800">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {/* Rating is assumed to be part of item or hardcoded for now if not in schema */}
                  {item.rating || 4.5}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-1">{item.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">${item.price}</span>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-gray-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer"
                >
                  <Plus size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularItems;
