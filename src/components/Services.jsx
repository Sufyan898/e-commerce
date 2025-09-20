import React from "react";
import { Link } from "react-router-dom";
import styles from "../Styling/Services.module.css";
// import servicesBanner from "../assets/services-banner.jpg";
function Services() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#sideNav"
            aria-controls="sideNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link className="navbar-brand fw-bold" to="/">
            MyStore
          </Link>

          <Link to="/" className="text-white me-3">
            <i className="fas fa-search"></i>
          </Link>

          {/* Offcanvas */}
          <div
            className="offcanvas offcanvas-start text-bg-dark"
            tabIndex="-1"
            id="sideNav"
            aria-labelledby="sideNavLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="sideNavLabel">Menu</h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav">
                <li><Link className="nav-link text-white" to="/">Home</Link></li>
                <li><Link className="nav-link text-white" to="/about">About Us</Link></li>
                <li><Link className="nav-link text-white" to="/services">Services</Link></li>
                <li><Link className="nav-link text-white" to="/contact">Contact Us</Link></li>
              </ul>
              <hr />
              <h6>Product Categories</h6>
              <ul className="list-unstyled">
                <li><Link to="/" className="nav-link">Electronics</Link></li>
                <li><Link to="/" className="nav-link">Clothin</Link></li>
                <li><Link to="/" className="nav-link">Shoes</Link></li>
                <li><Link to="/" className="nav-link">Grocerires</Link></li>
              </ul>
            </div>
            <hr className="bg-light" />
            <p className="mb-1 text-center">&copy; 2025 Sufyan Tariq. All Rights Reserved.</p>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <div className={`${styles.pageHeader} mt-5`}> {/* style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${servicesBanner})` }} */}
        <div className="container">
          <h1 className="display-4 fw-bold">Our Services</h1>
          <p className="lead">We provide top-notch services to enhance your shopping experience</p>
        </div>
      </div>

      {/* Services Section */}
      <div className="container my-5">
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-shipping-fast fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Fast Delivery</h5>
              <p className="card-text">Quick & safe delivery at your doorstep.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-headset fa-3x text-primary mb-3"></i>
              <h5 className="card-title">24/7 Support</h5>
              <p className="card-text">Always available customer support team.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-undo fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Easy Returns</h5>
              <p className="card-text">Hassle-free returns within 7 days.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-lock fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Secure Payments</h5>
              <p className="card-text">Encrypted and completely safe transactions.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-tags fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Best Prices</h5>
              <p className="card-text">Competitive prices with best deals.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className={`${styles.serviceCard} card h-100 p-4`}>
              <i className="fas fa-gift fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Gift Wrapping</h5>
              <p className="card-text">Send gifts with our premium wrapping.</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-dark text-white p-4">
        <div className="container text-center">
          <div className="row">
            <div className="col-sm-4">
              <h5>Quick Links</h5>
              <ul className="list-unstyled">
                <li>
                  <Link to="/" className="nav-link text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="nav-link text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="nav-link text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="nav-link text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="col-sm-4">
              <h5>Location</h5>
              <p>Karachi, Pakistan</p>
            </div>
            <div className="col-sm-4">
              <h5>Follow Us</h5>
              <div className={styles.socialIcons}>
                <Link to="https://www.facebook.com" target="_blank" rel="noreferrer" className={styles.icon}> <i className="fab fa-facebook"></i></Link>
                <Link to="https://www.instagram.com" target="_blank" rel="noreferrer" className={styles.icon}><i className="fab fa-instagram"></i></Link>
                <Link to="https://www.linkedin.com" target="_blank" rel="noreferrer" className={styles.icon}><i className="fab fa-linkedin"></i></Link>
                <Link to="https://www.youtube.com" target="_blank" rel="noreferrer" className={styles.icon}><i className="fab fa-youtube"></i></Link>
              </div>
            </div>
          </div>
          <hr className="bg-light" />
          <p className="mb-0">&copy; 2025 Sufyan Tariq. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Services;
