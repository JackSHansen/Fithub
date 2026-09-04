import Link from "next/link";
import Image from "next/image";
import styles from "./page.module.scss";

export default function WelcomePage() {
  return (
    <main className={styles.container}>
      <div className={styles.topSection}>
        <Image
          src="/image/cover1.jpg"
          alt="Fitness hero"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className={styles.overlayText}>
          <h1>Believe Yourself</h1>
          <p>Train like a pro</p>
        </div>
      </div>

      <div className={styles.bottomSection}>
        <Image
          src="/image/cover2.jpg"
          alt="Start training"
          fill
          style={{ objectFit: "cover" }}
        />
        <Link href="/home" className={styles.startButton}>
          Start training
        </Link>
      </div>
    </main>
  );
}