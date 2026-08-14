import React from 'react'
import './Footer.css'

export default function Footer() {
  return (
    <>
        <footer>
        <div className="footer-container">
            <div className="footer-box">
                <h2>SMILECARE DENTAL CLINIC</h2>
                <p>
                    Smilecare Dental Clinic is a trusted clinic providing compassionate, accessible, and quality medical care for patients and families.
                </p>
            </div>
            <div className="footer-box">
                <h2>Quick Links</h2>
                
                    <a href="/">Home</a>
                    <a href="/About">About</a>
                    <a href="/services">Services</a>
                    <a href="/directory ">Directory</a>
                    <a href="/appointment">Appointment</a>
                    <a href="/contact">Contact</a>

             

            </div>
            <div className="footer-box">
                <h2>Contact</h2>
                <p>📍 Hyderabad, Telangana</p>
                <p>📞 +91 92354 78234</p>
                <p>📧 info@smilecaredentalclinic.com</p>
                <p>🌐www@smilecaredentalclinic.com</p>
            </div>

            <div className="footer-box">
                <h2>Follow Us</h2>
                <a href="#">Facebook</a>
                <a href="#">Instagram</a>
                <a href="#">LinkedIn</a>
                <a href="#">Twitter</a>
            </div>
        </div>
        <hr/>
        <div className="copyright">
            <p>© 2026 SMILECARE DENTAL CLINIC. All Rights Reserved.</p>
        </div>
    </footer>


    </>
  )
}