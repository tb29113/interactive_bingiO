import { BINGO_ITEMS } from "./bingo-items";
import type { CardSquare, GameState, Player } from "./types";

const CENTER_INDEX = 4;
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
] as const;

export function todayKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Brussels",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

export function createGame(date = todayKey()): GameState {
  const now = new Date().toISOString();

  return {
    date,
    players: {},
    winners: [],
    createdAt: now,
    updatedAt: now
  };
}

export function createPlayer(name: string): Player {
  return {
    id: crypto.randomUUID(),
    name: name.trim(),
    card: generateCard(),
    marked: [],
    winner: false,
    joinedAt: new Date().toISOString()
  };
}

export function generateCard(): CardSquare[] {
  const shuffled = [...BINGO_ITEMS].sort(() => crypto.getRandomValues(new Uint32Array(1))[0] - 2147483648);
  const picked = shuffled.slice(0, 8);
  let itemIndex = 0;

  return Array.from({ length: 9 }, (_, index) => {
    if (index === CENTER_INDEX) {
      return { type: "logo", text: "iO" };
    }

    return { type: "item", text: picked[itemIndex++] };
  });
}

export function toggleMarked(player: Player, index: number): Player {
  if (!Number.isInteger(index) || index < 0 || index > 8 || index === CENTER_INDEX) {
    return player;
  }

  const marked = player.marked.includes(index)
    ? player.marked.filter((item) => item !== index)
    : [...player.marked, index].sort((a, b) => a - b);

  return {
    ...player,
    marked
  };
}

export function hasValidBingo(player: Player) {
  const marked = new Set([...player.marked, CENTER_INDEX]);

  return WIN_LINES.some((line) => line.every((index) => marked.has(index)));
}

export function toPublicPlayer(game: GameState, player: Player) {
  return {
    ...player,
    date: game.date
  };
}
