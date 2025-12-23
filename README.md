# Appscrip Product Listing Page (PLP)

This is a **complete copy‑paste ready solution** for the Appscrip assignment. Follow the steps exactly and you will have a working, deployable PLP that matches the assignment requirements.

---

## 1. Project Setup

### Create React App

```bash
npx create-react-app appscrip-plp
cd appscrip-plp
npm start
```

(Optional API helper)

```bash
npm install axios
```

---

## 2. Folder Structure

```
appscrip-plp/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Filters.js
│   │   ├── ProductCard.js
│   │   ├── ProductGrid.js
│   │   └── Footer.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── README.md
```

---

## 3. `public/index.html` (SEO Optimized)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Browse high quality products with filters and responsive design." />
  <title>Product Listing Page</title>
</head>
<body>
  <noscript>You need JavaScript enabled.</noscript>
  <div id="root"></div>
</body>
</html>
```

---

## 4. `src/index.js`

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './App.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
```

---

## 5. `src/App.js`

```jsx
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
```

---

## 6. `src/components/Header.js`

```jsx
const Header = () => {
  return (
    <header className="header">
      <h1>Appscrip Store</h1>
      <nav>
        <a href="#">Home</a>
        <a href="#">Shop</a>
        <a href="#">Contact</a>
      </nav>
    </header>
  );
};

export default Header;
```

---

## 7. `src/components/Filters.js`

```jsx
const Filters = ({ setCategory }) => {
  return (
    <aside className="filters">
      <h2>Filters</h2>
      <button onClick={() => setCategory('all')}>All</button>
      <button onClick={() => setCategory("men's clothing")}>Men</button>
      <button onClick={() => setCategory("women's clothing")}>Women</button>
      <button onClick={() => setCategory('electronics')}>Electronics</button>
      <button onClick={() => setCategory('jewelery')}>Jewelry</button>
    </aside>
  );
};

export default Filters;
```

---

## 8. `src/components/ProductGrid.js`

```jsx
import ProductCard from './ProductCard';

const ProductGrid = ({ products }) => {
  return (
    <section className="product-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
};

export default ProductGrid;
```

---

## 9. `src/components/ProductCard.js`

```jsx
const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="price">${product.price}</p>
      <button>Add to Cart</button>
    </article>
  );
};

export default ProductCard;
```

---

## 10. `src/components/Footer.js`

```jsx
const Footer = () => {
  return (
    <footer className="footer">
      <p>© 2025 Appscrip Assignment</p>
    </footer>
  );
};

export default Footer;
```

---

## 11. `src/App.css` (Responsive, No Frameworks)

```css
body {
  margin: 0;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  padding: 16px;
  background: #000;
  color: #fff;
}

.header a {
  color: white;
  margin-left: 16px;
  text-decoration: none;
}

.container {
  display: flex;
  padding: 20px;
}

.filters {
  width: 200px;
}

.filters button {
  display: block;
  margin-bottom: 10px;
}

.product-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.product-card {
  border: 1px solid #ddd;
  padding: 16px;
  text-align: center;
}

.product-card img {
  height: 150px;
  object-fit: contain;
}

.price {
  font-weight: bold;
}

.footer {
  text-align: center;
  padding: 16px;
  background: #f2f2f2;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
  }
  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .product-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## 12. Deployment (Netlify)

```bash
npm run build
```

• Go to Netlify → Drag & drop the `build` folder
• Or connect GitHub repo for auto‑deploy

---

## 13. Submission Checklist ✅

* ✔ React + Pure CSS
* ✔ Responsive (Desktop / Tablet / Mobile)
* ✔ SEO meta tags
* ✔ Minimal DOM & dependencies
* ✔ FakeStore API integration
* ✔ Ready for GitHub + Netlify

---

### 🎯 You can now **copy‑paste, run, deploy, and submit** this assignment.
