import { NextResponse } from "next/server";
import { hasValidBingo, toPublicPlayer } from "@/lib/game";
import { mutateGame } from "@/lib/storage";

type Params = {
  params: Promise<{
    playerId: string;
  }>;
};

export async function POST(_request: Request, { params }: Params) {
  const { playerId } = await params;

  const { game, result } = await mutateGame((currentGame) => {
    const player = currentGame.players[playerId];

    if (!player) {
      return {
        player: null,
        valid: false
      };
    }

    const valid = hasValidBingo(player);

    if (valid && !player.winner) {
      const nextPlayer = {
        ...player,
        winner: true,
        wonAt: new Date().toISOString()
      };

      currentGame.players[playerId] = nextPlayer;
      currentGame.winners = [...new Set([...currentGame.winners, playerId])];

      return {
        player: nextPlayer,
        valid
      };
    }

    return {
      player,
      valid
    };
  });

  if (!result.player) {
    return NextResponse.json({ error: "Player not found for today's game." }, { status: 404 });
  }

  return NextResponse.json({
    valid: result.valid,
    player: toPublicPlayer(game, result.player)
  });
}
