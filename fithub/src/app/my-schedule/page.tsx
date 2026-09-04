"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "../../components/header/header";
import { useAuth } from "../../context/authcontext";
import styles from "./my-schedule.module.scss";

type ScheduleBooking = {
  id: number;
  teamId: number;
  team?: {
    day: string;
    name: string;
    time: string;
  };
};

export default function MySchedulePage() {
  const { token, user } = useAuth();
  const [schedule, setSchedule] = useState<ScheduleBooking[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token || !user) return;

    const loadSchedule = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Kunne ikke hente dine tilmeldinger.");

        const data = await res.json();
        setSchedule(data.bookings ?? []);
        setError("");
      } catch (err) {
        console.error(err);
        setError("Dine tilmeldinger kunne ikke hentes lige nu.");
      }
    };

    loadSchedule();
  }, [token, user]);

  if (!token) {
    return <p>Du skal være logget ind for at se din tidsplan.</p>;
  }

  return (
    <div>
      <Header title="My Schedule" />
      <main className={styles.container}>
        {error ? (
          <p className={styles.empty}>{error}</p>
        ) : schedule.length === 0 ? (
          <p className={styles.empty}>
            Du er ikke tilmeldt nogen hold endnu. Find et hold under Classes og
            tryk Sign up.
          </p>
        ) : (
          schedule.map((item) => (
            <Link
              key={item.id}
              href={`/class/${item.teamId}`}
              className={styles.row}
            >
              <div>
                <p className={styles.day}>{item.team?.day}</p>
                <h4>{item.team?.name}</h4>
              </div>
              <p className={styles.time}>{item.team?.time}</p>
            </Link>
          ))
        )}
      </main>
    </div>
  );
}
