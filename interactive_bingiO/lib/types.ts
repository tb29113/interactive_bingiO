export type CardSquare =
  | {
      type: "item";
      text: string;
    }
  | {
      type: "logo";
      text: "iO";
    };

export type Player = {
  id: string;
  name: string;
  card: CardSquare[];
  marked: number[];
  winner: boolean;
  joinedAt: string;
  wonAt?: string;
};

export type GameState = {
  date: string;
  players: Record<string, Player>;
  winners: string[];
  createdAt: string;
  updatedAt: string;
};

export type PublicPlayer = Player & {
  date: string;
};
