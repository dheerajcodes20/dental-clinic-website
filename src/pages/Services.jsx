import { Link } from "react-router-dom";
import "./Services.css";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";
 
function Services() {
  return (
    <>
      <Navbar/>
      {/* Hero */}
 
      <section className="services-hero">
        <div className="services-overlay"></div>
 
        <div className="services-content">
          <h1> Our Dental Services </h1>
          <p>
            Complete dental care for healthy, confident and beautiful
            smiles.
          </p>
        </div>
      </section>
 
      {/* Services */}
 
      <section className="services-section">
 
        <h2> What We Offer </h2>
 
        <div className="services-container">
 
          <div className="service-box">
            <h3> 🦷 Teeth Cleaning </h3>
            <p>
              Professional cleaning removes plaque, stains and keeps
              your teeth healthy.
            </p>
          </div>
 
          <div className="service-box">
            <h3>  😁 Teeth Whitening </h3>
            <p>
              Brighten your smile with safe and advanced whitening
              treatment.
            </p>
          </div>
 
          <div className="service-box">
            <h3> 🩺 Root Canal</h3>
            <p>
              Pain-free root canal treatment using modern dental
              technology.
            </p>
          </div>
 
          <div className="service-box">
            <h3>  🦷 Dental Implants </h3>
            <p>
              Permanent replacement for missing teeth with natural
              appearance.
            </p>
          </div>
 
          <div className="service-box">
            <h3> 😁 Braces </h3>
            <p>
              Correct crooked teeth and improve your smile with braces.
            </p>
          </div>
 
          <div className="service-box">
            <h3> 🦷 Tooth Extraction </h3>
            <p>
              Safe and comfortable extraction with proper aftercare.
            </p>
          </div>
 
        </div>
 
      </section>
 
      {/* Process */}
 
      <section className="process">
 
        <h2> Our Treatment Process </h2>
 
        <div className="process-container">
 
          <div className="process-card">
            <span>1</span>
            <h3> Consultation </h3>
            <p>Dental examination and discussion of your concerns.</p>
          </div>
 
          <div className="process-card">
            <span>2</span>
            <h3>  Diagnosis </h3>
            <p>Identify the problem using modern equipment.</p>
          </div>
 
          <div className="process-card">
            <span>3</span>
            <h3> Treatment </h3>
            <p>Perform painless and effective dental treatment.</p>
          </div>
 
          <div className="process-card">
            <span>4</span>
            <h3> Follow Up </h3>
            <p>Regular check-ups to maintain oral health.</p>
          </div>
 
        </div>
 
      </section>
 
      {/* Why Choose */}
 
      <section className="choose-service">
 
        <h2> Why Choose Our Services? </h2>
 
        <div className="choose-container">
 
          <div className="choose-box">
            <h3> ✔ Modern Equipment </h3>
            <p>Advanced technology for accurate treatment.</p>
          </div>
 
          <div className="choose-box">
            <h3> ✔ Affordable Pricesh </h3>
            <p>Quality treatment at reasonable cost.</p>
          </div>
 
          <div className="choose-box">
            <h3> ✔ Experienced Dentist </h3>
            <p>12+ years of professional dental experience.</p>
          </div>
 
        </div>
 
      </section>
      <Footer/>
 
    </>
  );
}
 
export default Services;