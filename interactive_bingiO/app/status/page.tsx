"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Status = {
  date: string;
  playerCount: number;
  markedCount: number;
  winners: {
    id: string;
    name: string;
    wonAt?: string;
  }[];
  persistent: boolean;
  updatedAt: string;
};

export default function StatusPage() {
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    async function loadStatus() {
      const response = await fetch("/api/status", { cache: "no-store" });
      setStatus((await response.json()) as Status);
    }

    void loadStatus();
    const timer = window.setInterval(() => void loadStatus(), 8000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="logo-mark">iO</span>
          <span>Standup Bingo</span>
        </Link>
        <nav className="nav-actions" aria-label="Main navigation">
          <Link className="link-button" href="/">
            Join
          </Link>
        </nav>
      </header>

      <section className="game-layout">
        <div>
          <div className="game-header">
            <div>
              <h1>Game status</h1>
              <p className="muted">Daily board for {status?.date ?? "today"}.</p>
            </div>
          </div>

          <div className="status-panel">
            <h2>Live summary</h2>
            <p className="muted">
              {status?.persistent
                ? "Cards and winners are stored in Vercel KV."
                : "Local memory mode. Configure Vercel KV for production persistence."}
            </p>
            <div className="stat-grid">
              <div className="stat">
                <strong>{status?.playerCount ?? 0}</strong>
                <span>players</span>
              </div>
              <div className="stat">
                <strong>{status?.markedCount ?? 0}</strong>
                <span>marked squares</span>
              </div>
              <div className="stat">
                <strong>{status?.winners.length ?? 0}</strong>
                <span>winners</span>
              </div>
              <div className="stat">
                <strong>{status?.updatedAt ? new Date(status.updatedAt).toLocaleTimeString() : "-"}</strong>
                <span>updated</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="status-panel">
          <h2>Winner list</h2>
          {status?.winners.length ? (
            <ul className="winner-list">
              {status.winners.map((winner) => (
                <li key={winner.id}>
                  <span>{winner.name}</span>
                  <span className="pill">Confirmed</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">No confirmed winners yet.</p>
          )}
        </aside>
      </section>
    </main>
  );
}
