import React from 'react'
import './Navbar.css'

export default function Navbar() {
  return (
    <>
       <header>

        <div className="header-container">

            <div className="logo">

                <img src="https://img.freepik.com/premium-vector/hospital-logo-illustration-design-modern-medical-logo-inspiration-template-vector_937058-1140.jpg?w=2000"
                    alt=""/>
                <h2>SmileCare Dental Clinic </h2>
            </div>

            <nav>

                <ul>
                        <li><a href="/">HOME</a></li>
                        <li><a href="/About">ABOUT</a></li>
                        <li><a href="/services">SERVICES</a></li>
                        <li><a href="/directory">DIRECTORY</a></li>
                        <li><a href="/appointment">APPOINTMENT</a></li>
                        <li><a href="/contact">CONTACT</a></li>

                </ul>


            </nav>

        </div>

    </header>

    </>
  )
}