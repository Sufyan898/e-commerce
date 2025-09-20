import React from "react";
import { Link } from "react-router-dom";
import styles from "../Styling/Contact.module.css";
// import contactBanner from "../assets/contact-banner.jpg";

function Contact() {
    return (
        <>
            {/* Navbar */}
            <nav className="navbar navbar-dark bg-dark fixed-top">
                <div className="container-fluid">
                    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#sideNav" aria-controls="sideNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <Link className="navbar-brand fw-bold" to="/">MyStore</Link>
                    <Link to="/" className="text-white me-3"><i className="fas fa-search"></i></Link>

                    {/* Offcanvas Sidebar */}
                    <div className="offcanvas offcanvas-start text-bg-dark" tabIndex="-1" id="sideNav" aria-labelledby="sideNavLabel">
                        <div className="offcanvas-header">
                            <h5 className="offcanvas-title" id="sideNavLabel">Menu</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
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
                            <h6>Products Categories</h6>
                            <ul className="list-unstyled">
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
                        <hr className="bg-light" />
                        <p className="mb-1 text-center">&copy; 2025 Sufyan Tariq. All Rights Reserved.</p>
                    </div>
                </div>
            </nav>

            <main className={styles.mainSection}>
                <div className="container mt-5">

                    <div className={`${styles.pageHeader} mt-5`}> {/*  style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${contactBanner})`,}} */}
                        <div className="container">
                            <h1 className="display-4">Contact Us</h1>
                            <p className="lead">We’d love to hear from you – let’s get in touch!</p>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="container mt-5">
                        <div className="row g-4">
                            {/* Contact Info */}
                            <div className="col-md-5">
                                <h3 className="mb-4">Get in Touch</h3>
                                <p><i className="fas fa-map-marker-alt text-primary me-2"></i> Karachi, Pakistan</p>
                                <p><i className="fas fa-phone text-primary me-2"></i> +92 300 1234567</p>
                                <p><i className="fas fa-envelope text-primary me-2"></i>{" "}support@mystore.com</p>
                                <p><i className="fas fa-clock text-primary me-2"></i> Mon - Sat: 9:00 AM - 9:00 PM</p>
                                <div className={`${styles.socialIcons} mt-3`}>
                                    <Link to="https://www.facebook.com" target="_blank" rel="noreferrer">
                                        <i className="fab fa-facebook fa-lg"></i>
                                    </Link>
                                    <Link to="https://www.instagram.com" target="_blank" rel="noreferrer">
                                        <i className="fab fa-instagram fa-lg"></i>
                                    </Link>
                                    <Link to="https://www.linkedin.com" target="_blank" rel="noreferrer">
                                        <i className="fab fa-linkedin fa-lg"></i>
                                    </Link>
                                    <Link to="https://www.youtube.com" target="_blank" rel="noreferrer">
                                        <i className="fab fa-youtube fa-lg"></i>
                                    </Link>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="col-md-7">
                                <h3 className="mb-4">Send Us a Message</h3>
                                <form>
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="Your Name" required />
                                    </div>
                                    <div className="mb-3">
                                        <input type="email" className="form-control" placeholder="Your Email" required />
                                    </div>
                                    <div className="mb-3">
                                        <input type="text" className="form-control" placeholder="Subject" />
                                    </div>
                                    <div className="mb-3">
                                        <textarea className="form-control" rows="5" placeholder="Your Message" required></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary px-4 mb-4">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            {/* Footer */}
            <footer className="bg-dark text-white p-4">
                <div className="container text-center">
                    <div className="row">
                        <div className="col-sm-4">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li>
                                    <Link to="/" className="nav-link text-white">Home</Link>
                                </li>
                                <li>
                                    <Link to="/about" className="nav-link text-white">About Us</Link>
                                </li>
                                <li>
                                    <Link to="/services" className="nav-link text-white">Services</Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="nav-link text-white">Contact Us</Link>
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

export default Contact;