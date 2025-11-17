import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { plants } from '../data/plants';
import Header from '../components/Header';
import './ProductListingPage.css';

function ProductListingPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const isInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  const categories = [...new Set(plants.map(plant => plant.category))];

  return (
    <div>
      <Header />
      <div className="product-listing-page">
        <h1>Our Plants</h1>
        {categories.map(category => (
          <div key={category} className="category-section">
            <h2 className="category-title">{category}</h2>
            <div className="products-grid">
              {plants.filter(plant => plant.category === category).map(plant => (
                <div key={plant.id} className="product-card">
                  <img src={plant.thumbnail} alt={plant.name} className="product-image" />
                  <h3 className="product-name">{plant.name}</h3>
                  <p className="product-price">${plant.price.toFixed(2)}</p>
                  <button
                    className={`add-to-cart-btn ${isInCart(plant.id) ? 'disabled' : ''}`}
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.id)}
                  >
                    {isInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListingPage;
