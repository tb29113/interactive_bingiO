"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/join", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    });

    const payload = (await response.json()) as {
      player?: {
        id: string;
      };
      error?: string;
    };

    setLoading(false);

    if (!response.ok || !payload.player) {
      setError(payload.error ?? "Could not join the game.");
      return;
    }

    router.push(`/game/${payload.player.id}`);
  }

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="logo-mark">iO</span>
          <span>Standup Bingo</span>
        </Link>
        <nav className="nav-actions" aria-label="Main navigation">
          <Link className="link-button" href="/status">
            Status
          </Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1>iO Standup Bingo</h1>
          <p>
            A shared Monday standup board with personal cards, a free iO center square,
            live marking, and daily winners.
          </p>
        </div>

        <form className="join-panel" onSubmit={handleSubmit}>
          <h2>Join today&apos;s game</h2>
          <p className="muted">Enter your name and get a unique 3x3 card for the meeting.</p>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input
              id="name"
              maxLength={40}
              minLength={1}
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Firstname"
              required
              value={name}
            />
          </div>
          <p className="error">{error}</p>
          <button className="primary-button" disabled={loading} type="submit">
            {loading ? "Joining..." : "Generate card"}
          </button>
        </form>
      </section>
    </main>
  );
}
