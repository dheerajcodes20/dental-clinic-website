import { Link } from "react-router-dom";
import "./Directory.css";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Navbar/Navbar";


function Directory() {
  return (
    <>
      <Navbar/>
      {/* Hero Section */}
 
      <section className="doctor-hero">
 
        <div className="doctor-overlay"></div>
 
        <div className="doctor-hero-content">
          <h1> Meet Our Doctor </h1>
          <p>
            Dedicated to providing quality dental care with compassion,
            expertise, and the latest dental technology.
          </p>
        </div>
 
      </section>
 
      {/* Doctor Profile */}
 
      <section className="doctor-section">
 
        <div className="doctor-image">
 
          <img src="https://lh3.googleusercontent.com/a/ACg8ocKU4tqXRuTARMeSZVOc29zQRavSSRAD6w9axXsvbNLwOalFq50=s432-c-no" alt="Doctor" />
 
        </div>
 
        <div className="doctor-content">
 
          <h2> Dr. Jay Swami </h2>
 
          <h4> BDS, MDS (Prosthodontics)</h4>
 
          <p className="intro">
            Dr. Jay Swami is a highly experienced dental surgeon
            committed to providing exceptional dental care.
            He focuses on patient comfort while delivering
            high-quality treatments using advanced technology.
          </p>
 
          <div className="doctor-info">
 
            <div className="info-card">
              <h3> Experience </h3>
              <p>12+ Years</p>
            </div>
 
            <div className="info-card">
              <h3> Patients Treated </h3>
              <p>1000+</p>
            </div>
 
            <div className="info-card">
              <h3> Qualification </h3>
              <p>BDS, MDS</p>
            </div>
 
          </div>
 
          <div className="expertise">
 
            <h2> Areas of Expertise </h2>
 
            <ul>
 
              <li>✔ Root Canal Treatment</li>
 
              <li>✔ Teeth Whitening</li>
 
              <li>✔ Dental Implants</li>
 
              <li>✔ Smile Designing</li>
 
              <li>✔ Cosmetic Dentistry</li>
 
              <li>✔ Tooth Extraction</li>
 
              <li>✔ Braces Consultation</li>
 
            </ul>
 
          </div>
 
          <button className="appointment-btn1">
            Book Appointment
          </button>
 
        </div>
 
      </section>
 
      {/* Why Choose Doctor */}
 
      <section className="doctor-quality">
 
        <h2> Why Choose Our Dentist? </h2>
 
        <div className="quality-container">
 
          <div className="quality-box">
            <h3> Experienced Care </h3>
            <p>
              Over 12 years of successful dental practice with thousands
              of satisfied patients.
            </p>
          </div>
 
          <div className="quality-box">
            <h3> Advanced Technology </h3>
            <p>
              Modern dental equipment ensures safe, painless and accurate
              treatment.
            </p>
          </div>
 
          <div className="quality-box">
            <h3> Personalized Treatment </h3>
            <p>
              Every patient receives customized treatment based on
              individual dental needs.
            </p>
          </div>
 
        </div>
 
      </section>
      <Footer/>
    </>
  );
}
 
export default Directory;