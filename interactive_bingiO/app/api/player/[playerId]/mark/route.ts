import { NextResponse } from "next/server";
import { toggleMarked, toPublicPlayer } from "@/lib/game";
import { mutateGame } from "@/lib/storage";

type Params = {
  params: Promise<{
    playerId: string;
  }>;
};

export async function POST(request: Request, { params }: Params) {
  const { playerId } = await params;
  const body = (await request.json().catch(() => null)) as { index?: number } | null;

  const { game, result } = await mutateGame((currentGame) => {
    const player = currentGame.players[playerId];

    if (!player) {
      return null;
    }

    const nextPlayer = toggleMarked(player, Number(body?.index));
    currentGame.players[playerId] = nextPlayer;
    return nextPlayer;
  });

  if (!result) {
    return NextResponse.json({ error: "Player not found for today's game." }, { status: 404 });
  }

  return NextResponse.json({
    player: toPublicPlayer(game, result)
  });
}
