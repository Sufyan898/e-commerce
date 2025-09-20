import { Link } from "react-router-dom";
import styles from "../Styling/About.module.css";
import workbench from "../Images/workbench.jpg";
import johnDoe from "../Images/johnDoe.jpg";
import mikeRose from "../Images/mikeRose.jpg";
import danStar from "../Images/danStar.jpg";

function About() {
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark fixed-top">
        <div className="container-fluid">
          {/* Hamburger */}
          <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#sideNav" aria-controls="sideNav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <Link to="/" className="navbar-brand fw-bold">MyStore</Link>
          <span className="text-white me-3"><i className="fas fa-search"></i></span>

          {/* Offcanvas */}
          <div className="offcanvas offcanvas-start text-bg-dark" tabIndex="-1" id="sideNav">
            <div className="offcanvas-header">
              <h5 className="offcanvas-title">Menu</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav">
                <li>
                  <Link className="nav-link text-white" to="/">Home</Link>
                </li>
                <li>
                  <Link className="nav-link text-white" to="/about">About Us</Link>
                </li>
                <li>
                  <Link className="nav-link text-white" to="/services">Services</Link>
                </li>
                <li>
                  <Link className="nav-link text-white" to="/contact">Contact Us</Link>
                </li>
              </ul>
              <hr />
              <h6>Product Categories</h6>
              <ul className={`list-unstyled ${styles.categories}`}>
                <li>
                  <Link to="/" className="nav-link">Electronics</Link>
                </li>
                <li>
                  <Link to="/" className="nav-link">Clothing</Link>
                </li>
                <li>
                  <Link to="/" className="nav-link">Shoes</Link>
                </li>
                <li>
                  <Link to="/" className="nav-link">Groceries</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-dark text-white text-center p-5 mt-5">
        <h1>About Us</h1>
        <p className="lead">We are passionate about delivering the best products to our customers.</p>
      </section>

      {/* Company Story */}
      <section className="container my-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img src={workbench} className="img-fluid rounded" alt="Company" />
          </div>
          <div className="col-md-6">
            <h2>Our Story</h2>
            <p>
              Founded in 2025, our mission is to provide high-quality, affordable, and stylish
              products for everyone. We started as a small team with a big dream, and today, we
              proudly serve thousands of happy customers.
            </p>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <div className="row">
            <div className="col-md-4">
              <h4>Our Mission</h4>
              <p>To deliver excellence and innovation in every product we offer.</p>
            </div>
            <div className="col-md-4">
              <h4>Our Vision</h4>
              <p>To be the most trusted and customer-focused brand worldwide.</p>
            </div>
            <div className="col-md-4">
              <h4>Our Values</h4>
              <p>Integrity, Quality, and Customer Satisfaction drive everything we do.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="container my-5">
        <h2 className="text-center mb-4">Meet Our Team</h2>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <img src={johnDoe} className="card-img-top" alt="Team Member" />
              <div className="card-body text-center">
                <h5 className="card-title">John Doe</h5>
                <p className="card-text">Founder & CEO</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <img src={mikeRose} className="card-img-top" alt="Team Member" />
              <div className="card-body text-center">
                <h5 className="card-title">Jane Smith</h5>
                <p className="card-text">Head of Marketing</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <img src={danStar} className="card-img-top" alt="Team Member" />
              <div className="card-body text-center">
                <h5 className="card-title">Michael Brown</h5>
                <p className="card-text">Product Manager</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-light text-dark p-5">
        <h2>Want to Work With Us?</h2>
        <p>Contact us today and let's start building something amazing together!</p>
        <Link to="/contact" className="btn btn-primary">
          Contact Us
        </Link>
      </section>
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
                <Link to="https://www.facebook.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-facebook"></i>
                </Link>
                <Link to="https://www.instagram.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-instagram"></i>
                </Link>
                <Link to="https://www.linkedin.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-linkedin"></i>
                </Link>
                <Link to="https://www.youtube.com" target="_blank" rel="noreferrer">
                  <i className="fab fa-youtube"></i>
                </Link>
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

export default About;