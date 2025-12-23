import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom'; // Importing NavLink from react-router-dom
import '../styles/home.css'; // Make sure the CSS path is correct

const ArtGalleryPage = () => {
  const artImagesRef = useRef([]);
  const musImagesRef = useRef([]);

  useEffect(() => {
    const handleMouseOver = (img) => {
      img.style.transform = 'scale(1.1)';
      img.parentElement.style.backgroundColor = 'grey';
    };

    const handleMouseOut = (img) => {
      img.style.transform = 'scale(1)';
      img.parentElement.style.backgroundColor = 'transparent';
    };

    const artImages = artImagesRef.current;
    const musImages = musImagesRef.current;

    artImages.forEach(img => {
      if (img) {
        img.addEventListener('mouseover', () => handleMouseOver(img));
        img.addEventListener('mouseout', () => handleMouseOut(img));
      }
    });

    musImages.forEach(img => {
      if (img) {
        img.addEventListener('mouseover', () => handleMouseOver(img));
        img.addEventListener('mouseout', () => handleMouseOut(img));
      }
    });

    return () => {
      artImages.forEach(img => {
        if (img) {
          img.removeEventListener('mouseover', () => handleMouseOver(img));
          img.removeEventListener('mouseout', () => handleMouseOut(img));
        }
      });

      musImages.forEach(img => {
        if (img) {
          img.removeEventListener('mouseover', () => handleMouseOver(img));
          img.removeEventListener('mouseout', () => handleMouseOut(img));
        }
      });
    };
  }, []);

  return (
    <div>
      {/* Updated navigation using NavLink for active styles */}
      <nav>
        <div className="navigation-menu">
          <div className="logo-img">
            <img src="images/logo.jpg" alt="Art Gallery Logo" />
          </div>
          <div className="menus">
            <ul>
              <li>
                <NavLink to="/ArtGalleryPage " activeClassName="active-link">home<i className="fa-solid fa-house"></i></NavLink>
              </li>
              <li>
                <NavLink to="/exhibition" activeClassName="active-link">Exhibition<i className="fa-solid fa-place-of-worship"></i></NavLink>
              </li>
              <li>
                <NavLink to="/about" activeClassName="active-link">About<i className="fa-brands fa-artstation"></i></NavLink>
              </li>
              <li>
                <NavLink to="/shop" activeClassName="active-link">Shop<i className="fa-solid fa-cart-shopping"></i></NavLink>
              </li>
              <li>
                <NavLink to="/login" activeClassName="active-link">Login<i className="fa-solid fa-user"></i></NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <section>
        <div className="art-title">
          <h1>OUR EXQUISITE ART COLLECTION 🎨🖌️</h1>
        </div>

        {/* Art Section 1 */}
        <div className="art-section">
          {[ 
            { src: 'images/artimage1.jpg', name: 'Kappari Kishan', size: '20 x 15 inches', price: '₹122,000.00' },
            { src: 'images/art image 2.jpg', name: 'Rahul Dangat', size: '18 x 36 inches', price: '₹108,000.00' },
            { src: 'images/art image 3.jpg', name: 'Pravin Utge', size: '30 x 36 inches', price: '₹110,000.00' },
            { src: 'images/art image 4.jpg', name: 'Shilpa Patel', size: '36 x 36 inches', price: '₹222,000.00' },
          ].map((item, i) => (
            <div className="art-details" key={i}>
              <div className="art-image">
                <img ref={el => artImagesRef.current[i] = el} src={item.src} alt={`Art ${i + 1}`} />
              </div>
              <div className="art-descr">
                <h3>{item.name}</h3>
                <p>{item.size}</p>
                <h4>{item.price}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Art Section 2 */}
        <div className="art-section2">
          {[ 
            { src: 'images/art image 5.jpg', name: 'Sangita Agarwal', size: '30 x 36 inches', price: '₹212,000.00' },
            { src: 'images/art image 6.jpg', name: 'Mega Chakrobarthy', size: '20 x 20 inches', price: '₹111,000.00' },
            { src: 'images/art image 7.jpg', name: 'Karan Mishra', size: '20 x 36 inches', price: '₹122,000.00' },
            { src: 'images/art image 8.jpg', name: 'Koushik Roy', size: '20 x 36 inches', price: '₹112,000.00' },
          ].map((item, i) => (
            <div className="art-details" key={i + 4}>
              <div className="art-image">
                <img ref={el => artImagesRef.current[i + 4] = el} src={item.src} alt={`Art ${i + 5}`} />
              </div>
              <div className="art-descr">
                <h3>{item.name}</h3>
                <p>{item.size}</p>
                <h4>{item.price}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Museum Section */}
      <section>
        <div className="mus-title1">
          <h1>FAMOUS MUSEUMS</h1>
        </div>
        <div className="mus-section">
          {[ 
            { src: 'images/kolkata art mueseum 3.jpg', title: 'ACADEMY OF FINEARTS', location: 'INDIA', time: '10am' },
            { src: 'images/london muesum 3.jpg', title: 'NATIONAL PORTRAIT GALLERY', location: 'LONDON', time: '10am' },
            { src: 'images/newyork art muesum 3.jpg', title: 'METROPOLITAN MUSEUM OF ART', location: 'NEWYORK', time: '9am' },
            { src: 'images/south africa museum.jpg', title: 'ZEITZ MUSEUM OF CONTEMPORARY ART', location: 'SOUTH AFRICA', time: '10am' },
          ].map((museum, i) => (
            <div className="mus-detail" key={i}>
              <div className="mus-image">
                <img ref={el => musImagesRef.current[i] = el} src={museum.src} alt={`Museum ${i + 1}`} />
              </div>
              <div className="mus-desc">
                <h2>{museum.title}</h2>
                <p>{museum.location}</p>
                <h5>{museum.time}</h5>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="footer-col">
              <h4>Gallery</h4>
              <ul>
                <li><a href="#">About</a></li>
                <li><a href="#">Our Services</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Get Help</h4>
              <ul>
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Shipping</a></li>
                <li><a href="#">Payment Options</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#"><i className="fa-brands fa-whatsapp"></i></a>
                <a href="#"><i className="fa-brands fa-twitter"></i></a>
                <a href="#"><i className="fa-brands fa-instagram"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
        </div>
        <div className="rights">
          <p>Copyright ©2024, HabibaArt. All rights reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default ArtGalleryPage;

