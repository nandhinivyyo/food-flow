import React from 'react';
import { ArrowRight, Star, Clock, ShieldCheck } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-orange-50/50 to-white">
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-gradient-to-bl from-orange-100/30 to-transparent blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-primary rounded-full text-sm font-semibold uppercase tracking-wide">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              #1 Food Delivery Service
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.15]">
              Savor the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Flavor</span>, <br />
              Delivered Fast
            </h1>
            
            <p className="text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Experience gourmet dining from the comfort of your home. We deliver hot, fresh, and delicious meals from top-rated local chefs directly to your doorstep.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all transform hover:-translate-y-1">
                Order Now <ArrowRight size={20} />
              </button>
              <button className="flex items-center justify-center gap-3 bg-white text-gray-800 border-2 border-gray-100 px-8 py-4 rounded-full text-lg font-bold hover:border-primary/30 hover:bg-orange-50 transition-all">
                View Menu
              </button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-green-100 rounded-full text-green-600">
                  <Star size={20} fill="#16a34a" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">4.9/5</p>
                  <p className="text-xs text-gray-500">Ratings</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">30 Mins</p>
                  <p className="text-xs text-gray-500">Fast Delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-2 bg-purple-100 rounded-full text-purple-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">100%</p>
                  <p className="text-xs text-gray-500">Fresh Food</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=2070" 
              alt="Delicious Food" 
              className="w-full h-auto object-cover rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 ring-4 ring-white"
            />
            
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow max-w-xs">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">🔥</div>
              <div>
                <p className="font-bold text-gray-800">Hot & Spicy</p>
                <p className="text-xs text-gray-500">Best seller of the week</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
