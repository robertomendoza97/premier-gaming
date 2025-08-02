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
    <div className="justify-center grid grid-cols-[repeat(auto-fit,_minmax(200px,350px))] min-lg:grid-cols-[repeat(auto-fit,_minmax(230px,350px))] gap-8 h-full w-full p-12">
      {filteredGames.map(game => (
        <Game key={game.id} game={game} />
      ))}
    </div>
  ) : (
    <div className="flex justify-center h-full p-16">
      <p className="text-2xl text-center max-md:text-lg">
        Hmm… nothing came up for that. <br /> Check your spelling or try another
        word!
      </p>
    </div>
  );
};

export default AllGames;
