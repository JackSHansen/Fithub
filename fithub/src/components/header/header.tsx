"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import NavigationOverlay from "../navigation/navigationoverlay";
import styles from "./header.module.scss";

export default function Header({ title }: { title?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const showBack = pathname !== "/home";

  return (
    <>
      <header className={styles.header}>
        {showBack ? (
          <button onClick={() => router.back()} className={styles.backBtn}>
            &#9664;
          </button>
        ) : (
          <div />
        )}
        {title && <h1>{title}</h1>}
        <button onClick={() => setIsOpen(true)} className={styles.burgerBtn}>
          &#9776;
        </button>
      </header>

      {isOpen && <NavigationOverlay onClose={() => setIsOpen(false)} />}
    </>
  );
}