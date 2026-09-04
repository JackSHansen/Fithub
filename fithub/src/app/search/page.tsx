"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Header from "../../components/header/header";
import SearchInput from "../../components/searchinput/searchinput";
import TrainerResultCard from "../../components/trainerresultcard/trainerresultcard";
import { TeamListItem, UserListItem } from "../../types/types";
import styles from "./search.module.scss";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [teams, setTeams] = useState<TeamListItem[]>([]);
  const [trainers, setTrainers] = useState<UserListItem[]>([]);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/api/teams`).then((r) => r.json()),
      fetch(`${API}/api/users`).then((r) => r.json()),
    ]).then(([t, u]) => {
      setTeams(t);
      setTrainers(u);
    });
  }, []);

  const search = q.toLowerCase().trim();

  const filteredTeams = teams.filter(
    (t) => t.name.toLowerCase().includes(search) || t.user.name.toLowerCase().includes(search)
  );

  const filteredTrainers = trainers.filter(
    (tr) => teams.some((t) => t.user.id === tr.id) && tr.name.toLowerCase().includes(search)
  );

  return (
    <div className={styles.pageWrapper}>
      <Header title="Search" />
      <main className={styles.container}>
        
        {/* Komponent: SearchInput */}
        <SearchInput value={q} onChange={setQ} />

        {/* Hold-sektion: Hardcoded ClassCard direkte i mappen */}
        {filteredTeams.length > 0 && (
          <section className={styles.section}>
            <h3>{q ? "Classes" : "Popular classes"}</h3>
            <div className={styles.horizontalScroll}>
              {filteredTeams.map((team) => (
                <Link key={team.id} href={`/class/${team.id}`} className={styles.classCard}>
                  <div className={styles.imageContainer}>
                    <img src={team.image.url} alt={team.name} />
                  </div>
                  <div className={styles.info}>
                    <h4>{team.name}</h4>
                    <div className={styles.accentBar} />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Træner-sektion: Komponent TrainerResultCard */}
        {filteredTrainers.length > 0 && (
          <section className={styles.section}>
            <h3>{q ? "Trainers" : "Popular trainers"}</h3>
            <div className={styles.verticalList}>
              {filteredTrainers.map((tr) => (
                <TrainerResultCard
                  key={tr.id}
                  trainer={tr}
                  team={teams.find((t) => t.user.id === tr.id)}
                />
              ))}
            </div>
          </section>
        )}

      </main>
    </div>
  );
}