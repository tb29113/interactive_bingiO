import { NextResponse } from "next/server";
import { toPublicPlayer } from "@/lib/game";
import { loadTodayGame } from "@/lib/storage";

type Params = {
  params: Promise<{
    playerId: string;
  }>;
};

export async function GET(_request: Request, { params }: Params) {
  const { playerId } = await params;
  const game = await loadTodayGame();
  const player = game.players[playerId];

  if (!player) {
    return NextResponse.json({ error: "Player not found for today's game." }, { status: 404 });
  }

  return NextResponse.json({
    player: toPublicPlayer(game, player)
  });
}
