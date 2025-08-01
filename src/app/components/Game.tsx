import { Games } from "@/types/games.type";

interface Props {
  game: Games;
}

const Game = ({ game: { title } }: Props) => {
  return <div>{title}</div>;
};

export default Game;
