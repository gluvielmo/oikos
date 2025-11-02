'use client'

import TickerInsights from '@/components/TickerInsights/page';
import Chat from '@/components/Chat/page';
import Sector from '@/components/Sector/page';

import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.leftSection}>
        <TickerInsights />
      </div>

      <div className={styles.rightSection}>
        <div className={styles.rightTop}>
          <Sector />
        </div>
        <div className={styles.rightBottom}>
          <Chat />
        </div>
      </div>
    </div>
  );
}
