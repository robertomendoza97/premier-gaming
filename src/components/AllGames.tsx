"use client";

import { Games } from "@/types/games.type";
import Game from "./Game";
import { useAppContext } from "@/context/app.context";

interface Props {
  gamesArray: Games[];
}

const AllGames = ({ gamesArray }: Props) => {
  const { termToSearch } = useAppContext();

  const filteredGames = gamesArray.filter(game =>
    game.title.toLowerCase().includes(termToSearch.toLowerCase())
  );

  return filteredGames.length > 0 ? (
    <div className="grid grid-cols-4 gap-8 h-full p-4 w-fit mx-auto">
      {filteredGames.map(game => (
        <Game key={game.id} game={game} />
      ))}
    </div>
  ) : (
    <div className="flex justify-center h-full py-16">
      <p className="text-2xl">
        Hmm… nothing came up for that. Check your spelling or try another word!
      </p>
    </div>
  );
};

export default AllGames;
