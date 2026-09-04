"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../../context/authcontext";
import styles from "./navigationoverlay.module.scss";

export default function NavigationOverlay({ onClose }: { onClose: () => void }) {
  const { token, login, logout } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        throw new Error("Forkert brugernavn eller adgangskode");
      }

      const data = await res.json();
      login(data);
      onClose();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className={styles.overlay}>
      <button className={styles.closeBtn} onClick={onClose}>
        &times;
      </button>

      <nav className={styles.nav}>
        <Link href="/home" onClick={onClose}>Home</Link>
        <Link href="/search" onClick={onClose}>Search</Link>

        {token ? (
          <>
            <Link href="/my-schedule" onClick={onClose}>My Schedule</Link>
            <button onClick={() => { logout(); onClose(); }} className={styles.linkBtn}>
              Log out
            </button>
          </>
        ) : (
          <form onSubmit={handleLogin} className={styles.loginForm}>
            <h3>Log in</h3>
            {error && <p className={styles.error}>{error}</p>}
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
        )}
      </nav>
    </div>
  );
}