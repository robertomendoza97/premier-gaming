import Grid from "../components/Grid";
import Filter from "../components/Filter";

export default function Home() {
  return (
    <div className="">
      <main className="min-h-screen p-4">
        <Filter />
        <Grid />
      </main>
      <footer className="w-full p-4">footer</footer>
    </div>
  );
}
