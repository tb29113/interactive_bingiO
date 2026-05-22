import { NextResponse } from "next/server";
import { createPlayer, toPublicPlayer } from "@/lib/game";
import { mutateGame } from "@/lib/storage";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string } | null;
  const name = body?.name?.trim();

  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  if (name.length > 40) {
    return NextResponse.json({ error: "Name must be 40 characters or fewer." }, { status: 400 });
  }

  const { game, result: player } = await mutateGame((currentGame) => {
    const nextPlayer = createPlayer(name);
    currentGame.players[nextPlayer.id] = nextPlayer;
    return nextPlayer;
  });

  return NextResponse.json({
    player: toPublicPlayer(game, player)
  });
}
