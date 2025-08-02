import { Games } from "@/types/games.type";
import AllGames from "./AllGames";

const baseUrl = "http://localhost:3000"; //if this were for a real deployment we have to use process.env.NEXT_PUBLIC_BASE_URL

const getGames = async () => {
  const data = await fetch(`${baseUrl}/api/games`);
  if (!data.ok) {
    throw new Error("Failed to fetch games");
  }

  const json = await data.json();

  return json as Record<string, Games>;
};

const GamesWrapper = async () => {
  const games = await getGames();
  const gamesArray = Object.values(games);

  return <AllGames gamesArray={gamesArray} />;
};

export default GamesWrapper;
