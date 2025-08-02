import Grid from "../components/Grid";
import Filter from "../components/Filter";

export default function Home() {
  return (
    <div className="grow">
      <main className="min-h-screen p-4">
        <Filter />
        <Grid />
      </main>
    </div>
  );
}
