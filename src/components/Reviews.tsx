import { Star, CheckCircle } from "lucide-react";
import styles from "./Reviews.module.css";

const TESTIMONIALS = [
  {
    name: "Muhammad Ali",
    avatar: "MA",
    rating: 5,
    comment: "I had a severe toothache and visited Hafiz Dental Clinic for a root canal. The procedure was completely pain-free, and the dentist explained everything clearly. Excellent service and clean clinic!",
  },
  {
    name: "Ayesha Khan",
    avatar: "AK",
    rating: 5,
    comment: "Got my scaling and polishing done here. The results were fantastic, and their charges are very reasonable compared to other clinics on Walton Road. Very satisfied!",
  },
  {
    name: "Zainab Fatima",
    avatar: "ZF",
    rating: 5,
    comment: "Dr. Hafiz is very professional and patient. He did my brother's orthodontic braces treatment, and we've seen amazing progress in just a few months. Highly recommended!",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className={`section-padding ${styles.reviewsSection}`}>
      <div className="container">
        
        <div className={styles.layout}>
          
          {/* Left Column: Rating Card Summary */}
          <div className={styles.summaryCard}>
            <h3 className={styles.summaryTitle}>Google Review Summary</h3>
            <div className={styles.ratingBig}>4.9</div>
            
            <div className={styles.starsLarge}>
              <Star size={24} fill="currentColor" />
              <Star size={24} fill="currentColor" />
              <Star size={24} fill="currentColor" />
              <Star size={24} fill="currentColor" />
              <Star size={24} fill="currentColor" />
            </div>

            <span className={styles.totalReviewsText}>Based on 320 Google Reviews</span>

            {/* Ratings distribution bars */}
            <div className={styles.barContainer}>
              <div className={styles.barRow}>
                <span className={styles.barLabel}>5</span>
                <div className={styles.barOuter}>
                  <div className={styles.barInner} style={{ width: "95%" }}></div>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.barLabel}>4</span>
                <div className={styles.barOuter}>
                  <div className={styles.barInner} style={{ width: "4%" }}></div>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.barLabel}>3</span>
                <div className={styles.barOuter}>
                  <div className={styles.barInner} style={{ width: "0%" }}></div>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.barLabel}>2</span>
                <div className={styles.barOuter}>
                  <div className={styles.barInner} style={{ width: "0%" }}></div>
                </div>
              </div>
              <div className={styles.barRow}>
                <span className={styles.barLabel}>1</span>
                <div className={styles.barOuter}>
                  <div className={styles.barInner} style={{ width: "1%" }}></div>
                </div>
              </div>
            </div>

            <div className={styles.googleLogo}>
              <span>Verified Google reviews</span>
            </div>
          </div>

          {/* Right Column: Reviews List */}
          <div className={styles.reviewsGrid}>
            {TESTIMONIALS.map((review, index) => (
              <div key={index} className={styles.testimonialCard}>
                
                <div className={styles.testimonialHeader}>
                  <div className={styles.patientInfo}>
                    <div className={styles.avatar}>{review.avatar}</div>
                    <div>
                      <h4 className={styles.name}>{review.name}</h4>
                      <span className={styles.verified}>
                        <CheckCircle size={12} style={{ display: "inline", marginRight: "4px", verticalAlign: "middle" }} />
                        Verified Patient
                      </span>
                    </div>
                  </div>

                  <div className={styles.starsSmall}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>

                <p className={styles.comment}>"{review.comment}"</p>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
