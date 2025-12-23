// ExhibitionPage.js
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom"; // Import NavLink from react-router-dom
import "../styles/exhibition.css";

const exhibitions = [
  {
    id: 1,
    img: "images/exh1.jpg",
    alt: "Exhibition 1",
    title: "The 15th edition of the India Art Fair",
    subtitle: "Attention All Art Enthusiasts!",
    description: "The long-awaited India Art Fair 2024 has finally arrived, offering an immersive experience into South Asia's contemporary art scene. Make sure to mark your calendars, brush up on your art knowledge, and get ready to be amazed! It's time for the curtains to open as art connoisseurs from India and abroad head to South Delhi to witness the 15th edition of the India Art Fair.",
    time: "10am"
  },
  {
    id: 2,
    img: "images/exh2.jpg",
    alt: "Exhibition 2",
    title: "Dans La Lumière",
    subtitle: "Calling All Art Lovers!",
    description: "Perrotin Paris presents Dans La Lumière, an exhibition delving into CHIROPTERA, the monumental ballet by JR, Damien Jalet, and Thomas Bangalter. The exhibition features JR's Back to the Cavern photographic series, with two installations: a cave entrance and an interior with handprint-covered walls. Additionally, Aletheia 19, a sound installation by Thomas Bangalter, runs until June 15th.",
    time: "10am"
  },
  {
    id: 3,
    img: "images/exh3.jpg",
    alt: "Exhibition 3",
    title: "The Harlem Renaissance and Transatlantic Modernism",
    subtitle: "Dear Art Lovers,",
    description: "Years in the making, the highly anticipated show reflects the Met's efforts to place the work of Black artists in a new light. Expect works by Harlem Renaissance artists including Charles Alston, Archibald Motley, and James Van Der Zee to hang alongside those of European contemporaries such as Matisse, Munch, and Picasso.",
    time: "11am"
  }
];

function ExhibitionPage() {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalImg, setModalImg] = useState("");
  const [captionText, setCaptionText] = useState("");

  const handleMouseOver = (e) => {
    e.target.style.transform = "scale(1.1)";
    e.target.parentElement.style.backgroundColor = "pink";
  };

  const handleMouseOut = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.parentElement.style.backgroundColor = "transparent";
  };

  const handleImageClick = (src, alt) => {
    setModalImg(src);
    setCaptionText(alt);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById("back-to-top");
      if (btn) {
        btn.style.display = window.scrollY > 100 ? "block" : "none";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <nav>
        <div className="navigation-menu">
          <div className="logo-img">
            <img src="images/logo.jpg" alt="Logo" />
          </div>
          <div className="menus">
            <ul>
              <li>
                <NavLink to="/ArtGalleryPage" activeClassName="active">
                 home<i className="fa-solid fa-house"></i>
                </NavLink>
              </li>
              <li>
                <NavLink to="/exhibition" activeClassName="active">
                  Exhibition<i className="fa-solid fa-place-of-worship"></i>
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" activeClassName="active">
                  About <i className="fa-brands fa-artstation"></i>
                </NavLink>
              </li>
              <li>
                <NavLink to="/shop" activeClassName="active">
                  Shop<i className="fa-solid fa-cart-shopping"></i>
                </NavLink>
              </li>
              <li>
                <NavLink to="/login" target="_blank" rel="noreferrer" activeClassName="active">
                  Login<i className="fa-solid fa-user"></i>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {exhibitions.map((exh) => (
        <section className="para" key={exh.id}>
          <div className="exh">
            <div
              className="exh_img"
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >
              <img
                src={exh.img}
                alt={exh.alt}
                onClick={() => handleImageClick(exh.img, exh.title)}
              />
            </div>
            <div className="text-box">
              <h2>{exh.title}</h2>
              <h3>{exh.subtitle}</h3>
              <p>{exh.description}</p>
              <div className="time-icon">
                <i className="fa-solid fa-clock"></i>
                <p>Timing: {exh.time}</p>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Modal */}
      {modalVisible && (
        <div id="modal" className="modal">
          <span className="close" onClick={handleCloseModal}>
            &times;
          </span>
          <img className="modal-content" id="modal-img" src={modalImg} alt="" />
          <div id="caption">{captionText}</div>
        </div>
      )}

      {/* Back to Top Button */}
      <button id="back-to-top" title="Back to Top" onClick={handleBackToTop} style={{ display: "none" }}>
        <i className="fas fa-chevron-up"></i>
      </button>

      <footer>
        <div className="rights">
          <p>Copyright ©2024, HabibaArt. All right reserved</p>
        </div>
      </footer>
    </div>
  );
}

export default ExhibitionPage;

