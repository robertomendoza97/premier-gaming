import Grid from "../components/Grid";
import Filter from "../components/Filter";

export default function Home() {
  return (
    <main className="grow">
      <Filter />
      <Grid />
    </main>
  );
}
