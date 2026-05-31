import { Stethoscope } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        
        <div className={styles.grid}>
          
          {/* Col 1: About */}
          <div className={styles.column}>
            <div className={styles.logo}>
              <Stethoscope className={styles.logoIcon} size={28} />
              <span>Hafiz Dental Clinic</span>
            </div>
            <p className={styles.desc}>
              Providing the finest quality dental services in Lahore. Our patient-first philosophy ensures pain-free treatments with absolute sterilization.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linksList}>
              <li><a href="#home" className={styles.link}>Home</a></li>
              <li><a href="#services" className={styles.link}>Services</a></li>
              <li><a href="#reviews" className={styles.link}>Reviews</a></li>
              <li><a href="#booking" className={styles.link}>Book Appointment</a></li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>Treatments</h4>
            <ul className={styles.linksList}>
              <li><a href="#services" className={styles.link}>General Checkups</a></li>
              <li><a href="#services" className={styles.link}>Teeth Whitening</a></li>
              <li><a href="#services" className={styles.link}>Dental Braces</a></li>
              <li><a href="#services" className={styles.link}>Root Canal Therapy</a></li>
            </ul>
          </div>

          {/* Col 4: Schedule */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>Weekly Schedule</h4>
            <div className={styles.linksList}>
              <div className={styles.hoursRow}>
                <span>Mon - Sat</span>
                <span style={{ fontWeight: 600 }}>5:00 PM - 10:00 PM</span>
              </div>
              <div className={styles.hoursRow}>
                <span>Sunday</span>
                <span style={{ color: "rgba(255,255,255,0.4)" }}>Closed</span>
              </div>
              <p style={{ fontSize: "0.8rem", opacity: 0.7, marginTop: "8px" }}>
                Emergency call line is available 24/7.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className={styles.bottomBar}>
          <p>© {new Date().getFullYear()} Hafiz Dental Clinic. All rights reserved.</p>
          <p>
            Main Walton Road, Lahore. Contact: <a href="tel:03004374908" style={{ color: "var(--secondary)", fontWeight: 600 }}>0300 4374908</a>
          </p>
        </div>

      </div>
    </footer>
  );
}
