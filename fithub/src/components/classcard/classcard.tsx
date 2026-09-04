"use client";

import Link from "next/link";
import { TeamListItem } from "../../types/types";
import styles from "./classcard.module.scss";

interface ClassCardProps {
  team: TeamListItem;
  variant?: "small" | "large";
}

export default function ClassCard({ team, variant = "small" }: ClassCardProps) {
  return (
    <Link
      href={`/class/${team.id}`}
      className={variant === "large" ? styles.cardLarge : styles.cardSmall}
    >
      <div className={styles.imageContainer}>
        <img src={team.image.url} alt={team.name} />
      </div>
      <div className={styles.info}>
        <h4>{team.name}</h4>
      </div>
    </Link>
  );
}