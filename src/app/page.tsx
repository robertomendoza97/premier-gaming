import Image from "next/image";
import Grid from "./components/Grid";

export default function Home() {
  return (
    <div className="">
      <header className="w-full flex justify-center items-center p-4">
        <Image src="/logo.png" alt="logo" width={100} height={150} />
      </header>
      <main className="h-screen p-4 grid grid-cols-4">
        <Grid />
      </main>
      <footer className="w-full p-4">footer</footer>
    </div>
  );
}
