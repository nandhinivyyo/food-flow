import React from 'react';

const categories = [
  { id: 1, name: 'Pizza', icon: '🍕', color: 'bg-red-100' },
  { id: 2, name: 'Burger', icon: '🍔', color: 'bg-orange-100' },
  { id: 3, name: 'Sushi', icon: '🍣', color: 'bg-blue-100' },
  { id: 4, name: 'Asian', icon: '🍜', color: 'bg-yellow-100' },
  { id: 5, name: 'Dessert', icon: '🍩', color: 'bg-pink-100' },
  { id: 6, name: 'Healthy', icon: '🥗', color: 'bg-green-100' },
];

const Categories = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore by Category</h2>
          <p className="text-gray-600">Find your favorite meal from our wide range of categories</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="group cursor-pointer p-6 rounded-2xl border border-gray-100 hover:border-white hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex flex-col items-center gap-4 bg-white"
            >
              <div className={`w-20 h-20 ${cat.color} rounded-full flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300`}>
                {cat.icon}
              </div>
              <span className="font-semibold text-gray-800 text-lg group-hover:text-primary transition-colors">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
