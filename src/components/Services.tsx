import { Activity, Sparkles, AlignCenterHorizontal, Layers, Shield, Heart, ArrowRight } from "lucide-react";
import styles from "./Services.module.css";

const SERVICES_DATA = [
  {
    icon: <Activity size={24} />,
    title: "General Checkup",
    description: "Comprehensive oral examinations, diagnostic X-rays, and deep cleaning to ensure your oral hygiene remains in top shape.",
  },
  {
    icon: <Sparkles size={24} />,
    title: "Teeth Whitening",
    description: "Get a brighter, stain-free smile with our premium scaling, polishing, and professional teeth whitening treatments.",
  },
  {
    icon: <AlignCenterHorizontal size={24} />,
    title: "Orthodontics / Braces",
    description: "Correct misaligned teeth and bite issues with our advanced metallic, ceramic, and invisible braces options.",
  },
  {
    icon: <Layers size={24} />,
    title: "Root Canal Treatment",
    description: "Relieve severe tooth pain and save your natural teeth with our pain-free, specialized root canal procedures.",
  },
  {
    icon: <Shield size={24} />,
    title: "Dental Implants",
    description: "Permanent and natural-looking tooth replacements using high-quality titanium implants and porcelain crowns.",
  },
  {
    icon: <Heart size={24} />,
    title: "Pediatric Dentistry",
    description: "Gentle and friendly dental care specifically tailored for children to build healthy dental habits from an early age.",
  },
];

export default function Services() {
  return (
    <section id="services" className={`section-padding ${styles.servicesSection}`}>
      <div className="container">
        
        <div className={styles.headerContainer}>
          <span className={styles.subTitle}>Our Services</span>
          <h2 className={styles.sectionTitle}>Smile Care Treatments</h2>
          <p className={styles.sectionDesc}>
            We provide a wide array of professional dental solutions under one roof, using state-of-the-art sterilization and tools.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES_DATA.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>
                {service.icon}
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <a href="#booking" className={styles.learnMore}>
                <span>Book Appointment</span>
                <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
