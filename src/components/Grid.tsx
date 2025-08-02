import { Games } from "@/types/games.type";
import Game from "./Game";

const baseUrl = "http://localhost:3000"; //if this were for a real deployment we have to use process.env.NEXT_PUBLIC_BASE_URL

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
    <div className="grid grid-cols-4 gap-8 h-full p-4 w-fit mx-auto">
      {gamesArray.map(game => (
        <Game key={game.id} game={game} />
      ))}
    </div>
  );
};

export default Grid;
