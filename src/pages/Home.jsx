import React from "react";
import "./Home.css";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";

const Home = () => {
  return (

    
    <div className="dental-home">
      <Navbar/>
      
      <main>
        <section className="dental-hero">
          <div className="dental-container hero-content">

            <div className="hero-text">

              <p className="hero-label">YOUR SMILE, OUR PRIORITY</p>

              <p className="p1">Healthy teeth.</p>
              <p className="p2">Confident smile.</p>

              <p>Professional dental care focused on your comfort, oral health and beautiful smile. From routine cleaning to advanced dental treatments, we're here to care for you.</p>

              <div className="hero-buttons">
                <a href="/appointment" className="primary-btn">Book an Appointment <span>→</span></a>
                <a href="/services" className="secondary-btn">Explore Services</a>
              </div>

              <div className="hero-trust">
                <div>
                  <strong>10+</strong>
                  <span>Years of Care</span>
                </div>
                <div>
                  <strong>5K+</strong>
                  <span>Happy Patients</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Patient Focused</span>
                </div>
              </div>

            </div>
            <div className="hero-visual">
              
              <img src="https://cdn.pixabay.com/photo/2023/08/30/15/42/ai-generated-8223597_1280.jpg" alt="Dentist image" />
              
            </div>
          </div>
        </section>
        <section className="intro-section">
          <div className="dental-container intro-content">
            <div className="intro-heading">
              <span className="section-label">WELCOME TO SMILECARE</span>
              <h2>Dental care designed around <span>you.</span></h2>
            </div>
            <div className="intro-text">
              <p>We provide quality dental services in a comfortable and welcoming environment. Our approach combines professional expertise, modern treatment practices and personalized patient care.</p>
              <a href="/about">Discover Our Clinic <span>→</span></a>
            </div>
          </div>
        </section>
        <section className="services-preview">
          <div className="dental-container">
            <div className="section-heading">
              <div>
                <span className="section-label">WHAT WE OFFER</span>
                <h2>Our dental services</h2>
              </div>
              <a href="/services" className="view-link">View All Services →</a>
            </div>
            <div className="service-cards">
              <div className="service-card">
                <div className="service-icon">✦</div>
                <span className="service-number">01</span>
                <h3>Teeth Cleaning</h3>
                <p>Professional cleaning to maintain healthy teeth, gums and fresh breath.</p>
                <a  href="/services">Learn More →</a>
              </div>
              <div className="service-card featured">
                <div className="service-icon">◇</div>
                <span className="service-number">02</span>
                <h3>Braces & Alignment</h3>
                <p>Personalized orthodontic care to help create a straighter, healthier smile.</p>
                <a className="a1" href="/services">Learn More →</a>
              </div>
              <div className="service-card">
                <div className="service-icon">○</div>
                <span className="service-number">03</span>
                <h3>Dental Implants</h3>
                <p>Reliable dental implant solutions designed to restore function and confidence.</p>
                <a  href="/services">Learn More →</a>
              </div>
            </div>
          </div>
        </section>
        <section className="care-section">
          <div className="dental-container care-content">
            <div className="care-visual">
              <div className="care-box">
                <span>SMILE</span>
                <strong>WITH<br />CONFIDENCE</strong>
                <small>Professional Dental Care</small>
              </div>
            </div>
            <div className="care-text">
              <span className="section-label">WHY SMILECARE</span>
              <h2>Comfortable care.<br /><span>Better smiles.</span></h2>
              <p>We believe visiting the dentist should feel comfortable and reassuring. Every treatment is planned with attention to your needs and long-term oral health.</p>
              <div className="care-points">
                <div>
                  <span>01</span>
                  <div>
                    <h4>Experienced Dental Team</h4>
                    <p>Professional care from qualified dental specialists.</p>
                  </div>
                </div>
                <div>
                  <span>02</span>
                  <div>
                    <h4>Patient-Focused Approach</h4>
                    <p>Clear communication and personalized treatment plans.</p>
                  </div>
                </div>
                <div>
                  <span>03</span>
                  <div>
                    <h4>Clean & Comfortable Clinic</h4>
                    <p>A hygienic environment designed around patient comfort.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="appointment-cta">
          <div className="dental-container cta-content">
            <div>
              <span className="section-label">TAKE CARE OF YOUR SMILE</span>
              <h2>Your smile deserves<br /><span>the best care.</span></h2>
            </div>
            <a href="/appointment" className="cta-btn">Schedule Your Visit <span>→</span></a>
          </div>
        </section>
      </main>
      <Footer/>
    </div>
  );
};

export default Home;