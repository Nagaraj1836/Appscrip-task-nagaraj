import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

const App = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts = category === 'all'
    ? products
    : products.filter(p => p.category === category);

  return (
    <div className="app">
      <Header />
      <main className="container">
        <Filters setCategory={setCategory} />
        <ProductGrid products={filteredProducts} />
      </main>
      <Footer />
    </div>
  );
};

export default App;