"use client";

import { useEffect, useState, use } from "react";
import Header from "../../../components/header/header";
import TrainerCard from "../../../components/trainercard/trainercard";
import { useAuth } from "../../../context/authcontext";
import { TeamDetails, BookingListItem } from "../../../types/types";
import styles from "./classdetails.module.scss";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function ClassDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { token, user } = useAuth();

  const [team, setTeam] = useState<TeamDetails | null>(null);
  const [userBookings, setUserBookings] = useState<BookingListItem[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`${API}/api/teams/${id}`)
      .then((res) => res.json())
      .then((data) => setTeam(data));

    if (token && user) {
      fetch(`${API}/api/users/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.bookings) setUserBookings(data.bookings);
        });
    }
  }, [id, token, user]);

  if (!team) return <p>Henter hold data...</p>;

  const currentBooking = userBookings.find((b) => b.teamId === team.id);
  const hasBookingSameDay = userBookings.some((b) => b.team?.name === team.name);

  const handleBookingToggle = async () => {
    setMessage("");

    if (currentBooking) {
      const res = await fetch(`${API}/api/bookings/${currentBooking.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setUserBookings(userBookings.filter((b) => b.id !== currentBooking.id));
        setMessage("Du er nu afmeldt holdet.");
      }
    } else {
      if (hasBookingSameDay) {
        setMessage("Du kan ikke tilmelde dig mere end ét hold om dagen.");
        return;
      }

      const res = await fetch(`${API}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ teamId: team.id }),
      });

      if (res.ok) {
        const newBooking = await res.json();
        setUserBookings([...userBookings, newBooking]);
        setMessage("Du er nu tilmeldt holdet!");
      } else {
        const err = await res.json().catch(() => null);
        setMessage(err?.error || "Der opstod en fejl ved tilmelding.");
      }
    }
  };

  return (
    <div>
      <Header />
      <div className={styles.hero}>
        <img src={team.image.url} alt={team.name} />
        <h1>{team.name}</h1>
        {token && (
          <button onClick={handleBookingToggle} className={styles.signBtn}>
            {currentBooking ? "Leave" : "Sign up"}
          </button>
        )}
      </div>

      <main className={styles.details}>
        {message && <p className={styles.msg}>{message}</p>}
        <h3>Schedule</h3>
        <p>{team.day} - {team.time}</p>
        <p>{team.description}</p>

        <h3>Trainer</h3>
        <TrainerCard trainer={team.user} />
      </main>
    </div>
  );
}