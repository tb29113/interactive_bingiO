import { createGame, todayKey } from "./game";
import type { GameState } from "./types";
import { mkdir, readFile, readdir, rm, writeFile } from "fs/promises";
import path from "path";

const PREFIX = "io-standup-bingo:game:";
const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
let mutationQueue = Promise.resolve();

function gameKey(date = todayKey()) {
  return `${PREFIX}${date}`;
}

function localGamePath(date = todayKey()) {
  return path.join(LOCAL_DATA_DIR, `${date}.json`);
}

function kvConfig() {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;

  if (!url || !token) {
    return null;
  }

  return {
    url,
    token
  };
}

async function kvCommand<T>(command: unknown[]): Promise<T> {
  const config = kvConfig();

  if (!config) {
    throw new Error("KV is not configured.");
  }

  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`KV command failed with ${response.status}.`);
  }

  const payload = (await response.json()) as { result: T };
  return payload.result;
}

async function getGameFromKv(date = todayKey()) {
  const raw = await kvCommand<string | null>(["GET", gameKey(date)]);
  return raw ? (JSON.parse(raw) as GameState) : null;
}

async function setGameInKv(game: GameState) {
  await kvCommand<string>(["SET", gameKey(game.date), JSON.stringify(game)]);
}

async function cleanupKv() {
  const today = gameKey();
  const keys = await kvCommand<string[]>(["KEYS", `${PREFIX}*`]);
  const staleKeys = keys.filter((key) => key !== today);

  if (staleKeys.length > 0) {
    await kvCommand<number>(["DEL", ...staleKeys]);
  }
}

async function cleanupLocal() {
  const todayFile = `${todayKey()}.json`;

  await mkdir(LOCAL_DATA_DIR, { recursive: true });

  const files = await readdir(LOCAL_DATA_DIR).catch(() => []);
  await Promise.all(
    files
      .filter((file) => file.endsWith(".json") && file !== todayFile)
      .map((file) => rm(path.join(LOCAL_DATA_DIR, file), { force: true }))
  );
}

async function getGameFromLocal(date = todayKey()) {
  await cleanupLocal();

  const raw = await readFile(localGamePath(date), "utf8").catch(() => null);
  return raw ? (JSON.parse(raw) as GameState) : null;
}

async function setGameInLocal(game: GameState) {
  await cleanupLocal();
  await writeFile(localGamePath(game.date), JSON.stringify(game, null, 2));
}

export async function loadTodayGame() {
  if (kvConfig()) {
    await cleanupKv();
    return (await getGameFromKv()) ?? createGame();
  }

  return (await getGameFromLocal()) ?? createGame();
}

export async function saveGame(game: GameState) {
  const nextGame = {
    ...game,
    updatedAt: new Date().toISOString()
  };

  if (kvConfig()) {
    await cleanupKv();
    await setGameInKv(nextGame);
    return nextGame;
  }

  await setGameInLocal(nextGame);
  return nextGame;
}

export async function mutateGame<T>(mutator: (game: GameState) => T | Promise<T>) {
  const runMutation = async () => {
    const game = await loadTodayGame();
    const result = await mutator(game);
    const savedGame = await saveGame(game);

    return {
      game: savedGame,
      result
    };
  };

  const nextMutation = mutationQueue.then(runMutation, runMutation);
  mutationQueue = nextMutation.then(
    () => undefined,
    () => undefined
  );

  return nextMutation;
}

export function usingPersistentStorage() {
  return Boolean(kvConfig());
}
