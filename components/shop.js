import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import '../styles/shop.css';

const Shop = () => {
  const [cartMessageVisible, setCartMessageVisible] = useState(false);
  const [ratings, setRatings] = useState({}); // To hold product ratings

  const togglePopupMessage = () => {
    setCartMessageVisible(true);
    setTimeout(() => setCartMessageVisible(false), 2000);
  };

  const handleStarClick = (productId, rating) => {
    setRatings((prevRatings) => ({
      ...prevRatings,
      [productId]: rating,
    }));
  };

  const products = [
    { id: 1, image: 'images/shp1.jpg', price: 10.99, delivery: 'Free Delivery', rating: 5 },
    { id: 2, image: 'images/shp2.jpg', price: 9.99, delivery: 'Delivery $0.5', rating: 4 },
    { id: 3, image: 'images/shp3.jpg', price: 12.99, delivery: 'Free Delivery', rating: 5 },
    { id: 4, image: 'images/shp4.jpg', price: 11.99, delivery: 'Delivery $9.0', rating: 4 },
    { id: 5, image: 'images/shp5.jpg', price: 10.99, delivery: 'Free Delivery', rating: 5 },
    { id: 6, image: 'images/shp6.jpg', price: 19.99, delivery: 'Delivery $2.3', rating: 3 },
    { id: 7, image: 'images/shp7.jpg', price: 12.99, delivery: 'Free Delivery', rating: 5 },
    { id: 8, image: 'images/shp8.jpg', price: 20.99, delivery: 'Delivery $4.5', rating: 4 },
    { id: 9, image: 'images/shp9.jpg', price: 10.99, delivery: 'Free Delivery', rating: 5 },
  ];

  const ProductCard = ({ product }) => {
    const [quantity, setQuantity] = useState(1);
    const [heartClicked, setHeartClicked] = useState(false);

    const handleIncrement = () => setQuantity(quantity + 1);
    const handleDecrement = () => setQuantity(quantity > 1 ? quantity - 1 : 1);
    const toggleHeart = () => setHeartClicked(!heartClicked);

    return (
      <div className="col-4">
        <div className="image-wrapper">
          <img src={product.image} alt={product.id} />
        </div>
        <p>Amount: ${product.price}</p>
        <p>{product.delivery}</p>
        <p>Rating</p>
        <div className="rating">
          {[...Array(5)].map((_, index) => (
            <i
              key={index}
              className={`fa-solid fa-star ${index < (ratings[product.id] || product.rating) ? 'filled' : ''}`}
              onClick={() => handleStarClick(product.id, index + 1)}
            ></i>
          ))}
        </div>
        <button className="add-to-cart" onClick={() => { togglePopupMessage(); toggleHeart(); }}>
          Add to Cart
          <i className={`fa-solid fa-heart ${heartClicked ? 'pop' : ''}`}></i>
        </button>
        <div className="quantity">
          <button className="increment" onClick={handleIncrement}>+</button>
          <input type="number" value={quantity} readOnly />
          <button className="decrement" onClick={handleDecrement}>-</button>
        </div>
      </div>
    );
  };

  const PopupMessage = ({ message }) => {
    return (
      <div className="popup-message show">
        <p>{message}</p>
      </div>
    );
  };

  return (
    <div>
      <nav>
        <div className="navigation-menu">
          <div className="logo-img">
            <img src="images/logo.jpg" alt="logo" />
          </div>
          <div className="menus">
            <ul>
              <li><Link to="/ExhibitionPage">home<i className="fa-solid fa-house"></i></Link></li>
              <li><Link to="/exhibition">Exhibition<i className="fa-solid fa-place-of-worship"></i></Link></li>
              <li><Link to="/about">About<i className="fa-brands fa-artstation"></i></Link></li>
              <li><Link to="/shop">Shop<i className="fa-solid fa-cart-shopping"></i></Link></li>
              <li><Link to="/login" target="_blank">Login</Link><i className="fa-solid fa-user"></i></li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="shop-content">
        <div className="heading">
          <h1>Shop with us!!🛒🛍️</h1>
        </div>

        <div className="product-list">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {cartMessageVisible && <PopupMessage message="Item added to cart!" />}
      </div>

      <footer>
        <div className="rights">
          <p>Copyright ©2024, HabibaArt. All rights reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default Shop;


