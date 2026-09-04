"use client";

import { useEffect, useState } from "react";
import Header from "../../components/header/header";
import ClassCard from "../../components/classcard/classcard";
import { TeamListItem } from "../../types/types";
import styles from "./home.module.scss";

export default function HomePage() {
  const [teams, setTeams] = useState<TeamListItem[]>([]);
  const [featuredTeam, setFeaturedTeam] = useState<TeamListItem | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/teams`)
      .then((res) => res.json())
      .then((data: TeamListItem[]) => {
        setTeams(data);
        if (data.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.length);
          setFeaturedTeam(data[randomIndex]);
        }
      });
  }, []);

  return (
    <div className={styles.page}>
      <Header title="Popular Classes" />
      <main className={styles.container}>
        {featuredTeam && (
          <section className={styles.featuredSection}>
            <ClassCard team={featuredTeam} variant="large" />
          </section>
        )}

        <section className={styles.classesSection}>
          <h3>Classes for you</h3>
          <div className={styles.slider}>
            {teams.map((team) => (
              <ClassCard key={team.id} team={team} variant="small" />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}