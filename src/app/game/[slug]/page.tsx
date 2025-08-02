import { Games } from "@/types/games.type";
import { setImagePrefix } from "@/utils/setImagePrefix";
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: {
    slug: string;
  };
}

const baseUrl = "http://localhost:3000"; //if this were for a real deployment we have to use process.env.NEXT_PUBLIC_BASE_URL

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: slug,
    description: "A simple gaming page"
  };
}

const getOneGame = async (slug: string) => {
  const data = await fetch(`${baseUrl}/api/games`);
  if (!data.ok) {
    throw new Error("Failed to fetch games");
  }

  const json = await data.json();

  const game = json[slug];

  if (game === undefined) {
    notFound();
  }
  return game as Games;
};

export default async function GameDetailsPage({ params }: Props) {
  const { slug } = await params;

  const { title, content, game_background, url } = await getOneGame(slug);

  const img = setImagePrefix(game_background);

  return (
    <div
      className="w-full p-4 grow flex justify-center items-center"
      style={{
        backgroundImage: `url(${img})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="w-1/2 max-lg:gap-4 max-lg:p-4 max-lg:w-full backdrop-blur-3xl rounded-lg p-8 bg-amber-100/25 flex flex-col gap-8">
        <h1 className="text-center text-4xl max-lg:text-xl text-white">
          {title}
        </h1>
        <hr className="border-white" />
        <div
          className="text-white max-lg:text-lg"
          dangerouslySetInnerHTML={{
            __html: !!content ? content : "No description available :("
          }}
        ></div>
        <div className="flex justify-between items-center ">
          <Link href="/" className="text-white underline">
            Go back
          </Link>
          <Link
            href={url}
            target="_blank"
            className="text-white border py-2 px-4 rounded hover:bg-white hover:text-black duration-300 transition-colors font-bold"
          >
            PLAY
          </Link>
        </div>
      </div>
    </div>
  );
}
