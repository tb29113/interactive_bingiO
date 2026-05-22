import { NextResponse } from "next/server";
import { loadTodayGame, usingPersistentStorage } from "@/lib/storage";

export async function GET() {
  const game = await loadTodayGame();
  const players = Object.values(game.players);
  const winners = game.winners
    .map((playerId) => game.players[playerId])
    .filter(Boolean)
    .map((player) => ({
      id: player.id,
      name: player.name,
      wonAt: player.wonAt
    }));

  return NextResponse.json({
    date: game.date,
    playerCount: players.length,
    markedCount: players.reduce((total, player) => total + player.marked.length, 0),
    winners,
    persistent: usingPersistentStorage(),
    updatedAt: game.updatedAt
  });
}
