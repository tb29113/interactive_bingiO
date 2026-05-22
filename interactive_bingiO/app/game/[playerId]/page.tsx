"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { PublicPlayer } from "@/lib/types";

type Status = {
  date: string;
  playerCount: number;
  winners: {
    id: string;
    name: string;
    wonAt?: string;
  }[];
  persistent: boolean;
};

export default function GamePage() {
  const params = useParams<{ playerId: string }>();
  const playerId = params.playerId;
  const [player, setPlayer] = useState<PublicPlayer | null>(null);
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const marked = useMemo(() => new Set([...(player?.marked ?? []), 4]), [player?.marked]);

  const load = useCallback(async () => {
    const [playerResponse, statusResponse] = await Promise.all([
      fetch(`/api/player/${playerId}`, { cache: "no-store" }),
      fetch("/api/status", { cache: "no-store" })
    ]);

    const playerPayload = (await playerResponse.json()) as { player?: PublicPlayer; error?: string };
    const statusPayload = (await statusResponse.json()) as Status;

    if (!playerResponse.ok || !playerPayload.player) {
      setError(playerPayload.error ?? "Could not load your card.");
      setLoading(false);
      return;
    }

    setPlayer(playerPayload.player);
    setStatus(statusPayload);
    setLoading(false);
  }, [playerId]);

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => void load(), 8000);
    return () => window.clearInterval(timer);
  }, [load]);

  async function markSquare(index: number) {
    if (index === 4 || !player) {
      return;
    }

    setMessage("");
    const response = await fetch(`/api/player/${player.id}/mark`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ index })
    });
    const payload = (await response.json()) as { player?: PublicPlayer; error?: string };

    if (!response.ok || !payload.player) {
      setError(payload.error ?? "Could not update the square.");
      return;
    }

    setPlayer(payload.player);
  }

  async function confirmBingo() {
    if (!player) {
      return;
    }

    setMessage("");
    const response = await fetch(`/api/player/${player.id}/confirm`, {
      method: "POST"
    });
    const payload = (await response.json()) as {
      valid?: boolean;
      player?: PublicPlayer;
      error?: string;
    };

    if (!response.ok || !payload.player) {
      setError(payload.error ?? "Could not validate bingo.");
      return;
    }

    setPlayer(payload.player);
    setMessage(payload.valid ? "Bingo confirmed. You are on the winner list." : "No valid bingo yet.");
    await load();
  }

  if (loading) {
    return (
      <main className="shell">
        <p className="muted">Loading your bingo card...</p>
      </main>
    );
  }

  if (error || !player) {
    return (
      <main className="shell">
        <div className="status-panel">
          <h1>Card unavailable</h1>
          <p className="muted">{error}</p>
          <Link className="primary-button" href="/">
            Join today&apos;s game
          </Link>
        </div>
      </main>
    );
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
          <Link className="link-button" href="/">
            New card
          </Link>
        </nav>
      </header>

      <div className="game-header">
        <div>
          <h1>{player.name}&apos;s card</h1>
          <p className="muted">Game date: {player.date}. The iO square counts as free.</p>
        </div>
        <button className="primary-button" onClick={confirmBingo} type="button">
          Confirm bingo
        </button>
      </div>

      <section className="game-layout">
        <div className="board" aria-label="Bingo card">
          {player.card.map((square, index) => (
            <button
              aria-pressed={marked.has(index)}
              className={[
                "square",
                square.type === "logo" ? "logo-square" : "",
                marked.has(index) ? "marked" : ""
              ]
                .filter(Boolean)
                .join(" ")}
              disabled={square.type === "logo"}
              key={`${square.text}-${index}`}
              onClick={() => markSquare(index)}
              type="button"
            >
              {square.type === "logo" ? <span className="io-logo">iO</span> : <span>{square.text}</span>}
            </button>
          ))}
        </div>

        <aside className="side-stack">
          {message ? <div className={player.winner ? "notice" : "status-panel"}>{message}</div> : null}

          <div className="status-panel">
            <h2>Today</h2>
            <p className="muted">
              {status?.persistent
                ? "Using Vercel KV persistence."
                : "Using local memory until KV env vars are configured."}
            </p>
            <div className="stat-grid">
              <div className="stat">
                <strong>{status?.playerCount ?? 0}</strong>
                <span>players</span>
              </div>
              <div className="stat">
                <strong>{status?.winners.length ?? 0}</strong>
                <span>winners</span>
              </div>
            </div>
          </div>

          <div className="status-panel">
            <h2>Winners</h2>
            {status?.winners.length ? (
              <ul className="winner-list">
                {status.winners.map((winner) => (
                  <li key={winner.id}>
                    <span>{winner.name}</span>
                    <span className="pill">Bingo</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="muted">No confirmed winners yet.</p>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}
