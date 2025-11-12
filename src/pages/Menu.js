import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const donuts = [
    {
      id: 1,
      name: "Classic Glazed",
      category: "classic",
      price: 3.50,
      description: "Our signature soft, fluffy donut with sweet glaze",
      image: "glazed"
    },
    {
      id: 2,
      name: "Chocolate Frosted",
      category: "chocolate",
      price: 4.00,
      description: "Rich chocolate frosting topped with sprinkles",
      image: "chocolate"
    },
    {
      id: 3,
      name: "Boston Cream",
      category: "filled",
      price: 4.50,
      description: "Vanilla custard filled with chocolate glaze",
      image: "boston-cream"
    },
    {
      id: 4,
      name: "Jelly Filled",
      category: "filled",
      price: 4.25,
      description: "Strawberry jelly filled with powdered sugar",
      image: "jelly"
    },
    {
      id: 5,
      name: "Maple Bacon",
      category: "specialty",
      price: 5.00,
      description: "Maple glaze topped with crispy bacon bits",
      image: "maple-bacon"
    },
    {
      id: 6,
      name: "Cinnamon Sugar",
      category: "classic",
      price: 3.75,
      description: "Cinnamon sugar coated cake donut",
      image: "cinnamon"
    },
    {
      id: 7,
      name: "Red Velvet",
      category: "specialty",
      price: 4.75,
      description: "Red velvet cake with cream cheese frosting",
      image: "red-velvet"
    },
    {
      id: 8,
      name: "Old Fashioned",
      category: "classic",
      price: 3.25,
      description: "Traditional buttermilk old fashioned donut",
      image: "old-fashioned"
    }
  ];

  const categories = ['all', 'classic', 'chocolate', 'filled', 'specialty'];

  const filteredDonuts = activeCategory === 'all' 
    ? donuts 
    : donuts.filter(donut => donut.category === activeCategory);

  return (
    <div className="menu-page">
      <div className="container">
        <h1>Our Donut Menu</h1>
        
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredDonuts.map(donut => (
            <div key={donut.id} className="menu-item">
              <div className={`donut-image ${donut.image}`}></div>
              <div className="item-info">
                <div className="item-header">
                  <h3>{donut.name}</h3>
                  <span className="price">${donut.price.toFixed(2)}</span>
                </div>
                <p className="description">{donut.description}</p>
                <button className="add-to-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;