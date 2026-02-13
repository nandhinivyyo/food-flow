import React from 'react';
import { Plus, Star } from 'lucide-react';

const items = [
  {
    id: 1,
    name: 'Spicy Peperoni',
    desc: 'With fresh mozzarella and spicy salami',
    price: '$12.99',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 2,
    name: 'Cheeseburger Deluxe',
    desc: 'Double patty with secret sauce',
    price: '$10.50',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 3,
    name: 'Rainbow Salad',
    desc: 'Standard healthy vegan bowl',
    price: '$9.99',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1000',
  },
  {
    id: 4,
    name: 'Salmon Poke',
    desc: 'Fresh salmon with rice and veggies',
    price: '$15.99',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=1000',
  },
];

const PopularItems = () => {
  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Popular Dishes</h2>
          <p className="text-gray-600">Our best-selling dishes that customers love</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-3xl shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group">
              <div className="relative overflow-hidden rounded-2xl h-48 mb-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-sm font-bold text-gray-800">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  {item.rating}
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-1">{item.desc}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                <button className="bg-gray-900 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary transition-colors">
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
