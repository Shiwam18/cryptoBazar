"use client"
import styles from './ComingSoon.module.css';

const ComingSoon = () => {
  return (
    <section className={styles.container}>
 <div className={`container ${styles.container}`}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Page coming soon.</h1>
        <p className={styles.subtext}>
          Something amazing is on its way. Stay tuned for our launch!
        </p>
      </div>
    </div>
    </section>
   
  );
};

export default ComingSoon;
