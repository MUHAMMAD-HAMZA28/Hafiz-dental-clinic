import { Star, CheckCircle } from "lucide-react";
import styles from "./Reviews.module.css";

const TESTIMONIALS = [
  {
    name: "Hafiz Muhammad Haseeb",
    avatar: "H",
    rating: 5,
    comment: "I had a great experience at this dental clinic. The staff was welcoming, the environment was hygienic, and the dentist was extremely skilled and patient.",
  },
  {
    name: "Abdul Rahman",
    avatar: "A",
    rating: 5,
    comment: "He is a very competent doctor. I'm very satisfied with him n also recommend all of you.",
  },
  {
    name: "Bushra Rizwan",
    avatar: "B",
    rating: 5,
    comment: "He is good dentist and orthodontist. Highly recommended.",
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
