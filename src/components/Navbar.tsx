"use client";

import { useState, useEffect } from "react";
import { Stethoscope, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ""}`}>
        <div className={styles.navContainer}>
          <div className={styles.logo} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <Stethoscope className={styles.logoIcon} size={28} />
            <span>Hafiz Dental Clinic</span>
          </div>

          <nav className={styles.navLinks}>
            <a href="#home" className={styles.navLink}>Home</a>
            <a href="#services" className={styles.navLink}>Services</a>
            <a href="#reviews" className={styles.navLink}>Reviews</a>
            <a href="#booking" className={styles.navLink}>Book Appointment</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </nav>

          <a href="#booking" className={styles.navBtn}>
            Book Appointment
          </a>

          <button className={styles.mobileMenuToggle} onClick={toggleMobileMenu} aria-label="Toggle menu">
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`${styles.overlay} ${isMobileMenuOpen ? styles.overlayVisible : ""}`} onClick={toggleMobileMenu} />
      
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <div className={styles.mobileMenuHeader}>
          <div className={styles.logo}>
            <Stethoscope className={styles.logoIcon} size={24} />
            <span>Hafiz Clinic</span>
          </div>
          <button className={styles.closeBtn} onClick={toggleMobileMenu} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <a href="#home" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Home</a>
        <a href="#services" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Services</a>
        <a href="#reviews" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Reviews</a>
        <a href="#booking" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Book Appointment</a>
        <a href="#contact" className={styles.mobileNavLink} onClick={toggleMobileMenu}>Contact</a>

        <a href="#booking" className={styles.mobileNavBtn} onClick={toggleMobileMenu}>
          Book Appointment
        </a>
      </div>
    </>
  );
}
