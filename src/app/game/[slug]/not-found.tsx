import Link from "next/link";

export default function GameNotFoundPage() {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <h1 className="text-2xl font-bold text-center">Game Not Found</h1>
      <p className="text-center mt-4">
        The game you are looking for does not exist.
      </p>
      <p className="text-center mt-2">
        Please check the URL or return to the{" "}
        <Link href="/" className="text-blue-500 underline">
          homepage
        </Link>
        .
      </p>
    </div>
  );
}
