import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import PopularItems from '../components/PopularItems';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <PopularItems />
      <Footer />
    </>
  );
};

export default Home;
