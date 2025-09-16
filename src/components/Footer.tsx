import styles from './Footer.module.css';
import { BackToTop } from '../components/BackToTop';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>© 2025 Purple Feed</p>
      <div className={styles.backToTopWrapper}>
        <BackToTop />
      </div>
    </footer>
  );
}