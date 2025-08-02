import GamesWrapper from "../components/GamesWrapper";
import Filter from "../components/Filter";

export default function Home() {
  return (
    <main className="grow">
      <Filter />
      <GamesWrapper />
    </main>
  );
}
