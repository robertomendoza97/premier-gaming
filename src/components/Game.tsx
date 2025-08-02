import { Games } from "@/types/games.type";
import { setImagePrefix } from "@/utils/setImagePrefix";
import Image from "next/image";
import Link from "next/link";

interface Props {
  game: Games;
}

const Game = ({ game: { game_thumbnail, slug, title } }: Props) => {
  const thumbnailUrl = setImagePrefix(game_thumbnail);

  return (
    <div className="group rounded overflow-hidden relative aspect-square cursor-pointer ">
      <div className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out bg-black/50 pointer-events-none" />
      <Image
        src={thumbnailUrl}
        fill
        alt="thumbnail"
        unoptimized
        className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out z-0 "
      />
      <Link
        href={`game/${slug}`}
        className="absolute m-auto inset-0 max-lg:h-full max-w-5/6 font-semibold opacity-0 group-hover:opacity-100 duration-300 ease-in-out z-20 w-fit h-fit cursor-pointer bg-white hover:bg-gray-200 px-4 py-2 rounded text-black"
      >
        GO - {title}
      </Link>
    </div>
  );
};

export default Game;
