import { Games } from "@/types/games.type";
import Game from "./Game";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

const getGames = async () => {
  const data = await fetch(`${baseUrl}/api/games`);
  if (!data.ok) {
    throw new Error("Failed to fetch games");
  }

  const json = await data.json();

  return json as Record<string, Games>;
};

const Grid = async () => {
  const games = await getGames();
  const gamesArray = Object.values(games);

  return (
    <>
      {gamesArray.map(game => (
        <Game key={game.slug} game={game} />
      ))}
    </>
  );
};

export default Grid;
