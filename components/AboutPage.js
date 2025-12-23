import React, { useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom
import '../styles/about.css'; // Your custom CSS

const AboutPage = () => {
  useEffect(() => {
    const teamMembers = document.querySelectorAll('.team-member');
    const cards = document.querySelectorAll('.card');

    // Animate team member hover
    teamMembers.forEach(member => {
      member.addEventListener('mouseover', () => {
        member.style.transform = 'translateY(-10px)';
        member.style.transition = 'transform 0.3s';
      });
      member.addEventListener('mouseout', () => {
        member.style.transform = 'translateY(0)';
      });
    });

    // Animate service cards hover
    cards.forEach(card => {
      card.addEventListener('mouseover', () => {
        card.style.transform = 'translateY(-10px)';
        card.style.transition = 'transform 0.3s';
      });
      card.addEventListener('mouseout', () => {
        card.style.transform = 'translateY(0)';
      });
    });

    // Handle feedback form submission
    const form = document.getElementById('feedbackForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your feedback!');
        form.reset();
      });
    }
  }, []);

  return (
    <div>
      {/* Navigation */}
      <nav>
        <div className="navigation-menu">
          <div className="logo-img">
            <img src="/images/logo.jpg" alt="Logo" />
          </div>
          <div className="menus">
            <ul>
              <li><Link to="/ArtGalleryPage ">home<i className="fa-solid fa-house"></i></Link></li>
              <li><Link to="/exhibition">Exhibition <i className="fa-solid fa-place-of-worship"></i></Link></li>
              <li><Link to="/about">About <i className="fa-brands fa-artstation"></i></Link></li>
              <li><Link to="/shop">Shop <i className="fa-solid fa-cart-shopping"></i></Link></li>
              <li><Link to="/login" target="_blank">Login <i className="fa-solid fa-user"></i></Link></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* About Section */}
      <section className="container about">
        <div className="about-image">
          <img src="/images/aboutimg1.jpg" alt="About" />
        </div>
        <div className="about-content">
          <h2>Welcome to our page! 🎨🖌️</h2>
          <p>
            A premier art gallery showcasing emerging and established artists. Our mission is to provide a platform for artists to share their vision and inspire audiences. We foster a community that values creativity, innovation, and self-expression. Our team of passionate art professionals is dedicated to bringing you the best of the art world. We are committed to excellence, diversity, and community engagement. Visit us today and discover the beauty of art!
          </p>
          <div className="button">
            <Link to="#">Read More</Link>
          </div>
          <div className="social">
            <Link to="#"><i className="fa-brands fa-facebook"></i></Link>
            <Link to="#"><i className="fa-brands fa-whatsapp"></i></Link>
            <Link to="#"><i className="fa-brands fa-instagram"></i></Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section>
        <div className="title1"><h1>Our Services 🎗️</h1></div>
        <div className="services">
          {[ 
            {
              icon: "fa-calendar-days",
              title: "Planning",
              desc: "Explore the beauty of art at our gallery, featuring a diverse collection of works by emerging and established artists. Discover the inspiration and creativity."
            },
            {
              icon: "fa-wrench",
              title: "Renovation",
              desc: "Renowned architects and designers have transformed our gallery into a stunning space, blending modern elegance with timeless sophistication."
            },
            {
              icon: "fa-handshake",
              title: "Support",
              desc: "Our team of art professionals is dedicated to providing a platform for artists to showcase their talent and connect with art enthusiasts. Welcome to Our Art Space!"
            }
          ].map((item, idx) => (
            <div className="card" key={idx}>
              <div className="icon"><i className={`fa-solid ${item.icon}`}></i></div>
              <h2>{item.title}</h2>
              <p>{item.desc}</p>
              <Link to="#" className="button">Read More</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="people"><h2>👭🏻 Meet Our Team 👬</h2></div>
        <div className="team-container">
          <div className="team-member">
            <img src="/images/person1.jpg" alt="John" />
            <h3>John</h3>
            <h4 className="title">CEO</h4>
            <p className="content">John is the CEO of the company and has over 10 years of experience in the industry.</p>
          </div>
          <div className="team-member">
            <img src="/images/person2.jpg" alt="Marshal" />
            <h3>Marshal</h3>
            <h4 className="title">CTO</h4>
            <p className="content">Sam is the CTO and leads the design team with his extensive knowledge and skills.</p>
          </div>
          <div className="team-member">
            <img src="/images/person3.jpg" alt="Juliet" />
            <h3>Juliet</h3>
            <h4 className="title">Marketing Head</h4>
            <p className="content">Juliet heads the marketing department and has a knack for innovative strategies.</p>
          </div>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="feedback">
        <div className="feedback-heading"><h1>Feedback 📝</h1></div>
        <div className="contact-box">
          <form id="feedbackForm">
            <input type="text" className="input-feild" placeholder="Enter your name" required />
            <input type="email" className="input-feild" placeholder="Your email" required />
            <input type="text" className="input-feild" placeholder="Phone number" required />
            <textarea className="input-feild" placeholder="Your message" required></textarea>
            <div className="bt">
              <button type="submit" className="submit-btn">Submit</button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="rights">
          <p>Copyright ©2024, HabibaArt. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;

