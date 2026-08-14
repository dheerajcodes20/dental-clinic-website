import React from "react";
import "./About.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const About = () => {
  return (
    <main className="about-page">

      <Navbar/>
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">ABOUT SMILECARE</span>
          <h1>
            Caring for your smile.
            <span> Caring for you.</span>
          </h1>
          <p>
            At SmileCare Dental Clinic, we combine professional dental care
            with a comfortable and friendly approach to help every patient
            achieve a healthy, confident smile.
          </p>
        </div>
        <div className="about-hero-card">
          <div className="hero-symbol">✦</div>
          <span>SMILECARE</span>
          <strong>Dental Care</strong>
          <p>Healthy teeth. Confident smiles.</p>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-intro-image">
          <div className="intro-box">
            <span>SMILE</span>
            <h2>WITH<br />CONFIDENCE</h2>
            <p>Professional Dental Care</p>
          </div>
        </div>
        <div className="about-intro-content">
          <span className="about-label">WHO WE ARE</span>
          <h2>Comfortable care.<br /><span>Better smiles.</span></h2>
          <p>
            SmileCare Dental Clinic is committed to providing reliable,
            compassionate, and personalized dental care for patients of all
            ages.
          </p>
          <p>
            We believe that visiting a dentist should feel comfortable and
            reassuring. Our approach focuses on understanding your needs,
            explaining your treatment clearly, and helping you maintain your
            oral health for the long term.
          </p>
          <div className="about-points">
            <div className="about-point">
              <span className="point-number">01</span>
              <div>
                <h3>Patient First</h3>
                <p>Your comfort and concerns always come first.</p>
              </div>
            </div>
            <div className="about-point">
              <span className="point-number">02</span>
              <div>
                <h3>Personalized Care</h3>
                <p>Treatment planned around your individual needs.</p>
              </div>
            </div>
            <div className="about-point">
              <span className="point-number">03</span>
              <div>
                <h3>Modern Approach</h3>
                <p>Professional care with a focus on modern dentistry.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="stats-heading">
          <span className="about-label">SMILECARE BY THE NUMBERS</span>
          <h2>Care you can <span>count on.</span></h2>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <strong>10+</strong>
            <span>Years of Experience</span>
          </div>
          <div className="stat-card">
            <strong>5K+</strong>
            <span>Happy Patients</span>
          </div>
          <div className="stat-card">
            <strong>20+</strong>
            <span>Dental Treatments</span>
          </div>
          <div className="stat-card">
            <strong>100%</strong>
            <span>Patient Focused</span>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="values-heading">
          <span className="about-label">WHAT WE BELIEVE</span>
          <h2>Our values guide<br /><span>every smile.</span></h2>
          <p>
            Good dentistry is not only about treatment. It is about trust,
            communication, comfort, and building long-term relationships with
            our patients.
          </p>
        </div>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">✦</div>
            <span>01</span>
            <h3>Compassion</h3>
            <p>
              We create a welcoming environment where every patient feels
              comfortable and respected.
            </p>
          </div>
          <div className="value-card featured-value">
            <div className="value-icon">◇</div>
            <span>02</span>
            <h3>Quality Care</h3>
            <p>
              We focus on professional dental care designed around your oral
              health and individual needs.
            </p>
          </div>
          <div className="value-card">
            <div className="value-icon">○</div>
            <span>03</span>
            <h3>Trust</h3>
            <p>
              Clear communication and honest guidance help you make confident
              decisions about your dental care.
            </p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div>
          <span>YOUR SMILE MATTERS</span>
          <h2>Ready for a healthier,<br />more confident smile?</h2>
        </div>
        <button className="about-cta-button">
          Book an Appointment <span>→</span>
        </button>
      </section>
      <Footer/>
    </main>
  );
};

export default About;