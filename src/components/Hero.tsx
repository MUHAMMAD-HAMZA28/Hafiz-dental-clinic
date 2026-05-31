import { Calendar, PhoneCall, Star, Clock } from "lucide-react";
import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.heroSection}>
      <div className="container">
        <div className={styles.grid}>
          
          {/* Left Content */}
          <div className={styles.leftColumn}>
            <div className={styles.ratingBadge}>
              <div className={styles.stars}>
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <span>4.9 / 5.0 Rating (320+ Reviews)</span>
            </div>

            <h1 className={styles.title}>
              Modern Dental Care <br />
              <span className={styles.titleHighlight}>For Your Family</span>
            </h1>

            <p className={styles.description}>
              Hafiz Dental Clinic provides state-of-the-art dental treatments near Al Rehman Clinic, Main Walton Road, Lahore. We offer professional, pain-free dental care tailored to your unique smile.
            </p>

            <div className={styles.ctaContainer}>
              <a href="#booking" className={styles.primaryBtn}>
                <Calendar size={20} />
                Book Appointment
              </a>
              <a href="tel:03004374908" className={styles.secondaryBtn}>
                <PhoneCall size={20} />
                Call 0300 4374908
              </a>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>320+</span>
                <span className={styles.statLabel}>Happy Patients</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>4.9★</span>
                <span className={styles.statLabel}>Google Rating</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Safe & Sterilized</span>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className={styles.rightColumn}>
            <div className={styles.imageWrapper}>
              <Image 
                src="/hero-dentist.png" 
                alt="Hafiz Dental Clinic" 
                width={500} 
                height={400} 
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
            
            {/* Floating Card */}
            <div className={styles.floatingCard}>
              <div className={styles.floatingIcon}>
                <Clock size={20} />
              </div>
              <div className={styles.floatingText}>
                <span className={styles.floatingTitle}>Opens at 5:00 PM</span>
                <span className={styles.floatingSub}>Mon - Sat Schedule</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
