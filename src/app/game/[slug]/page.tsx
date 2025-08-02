import { Metadata } from "next";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  return {
    title: slug,
    description: "A simple gaming page"
  };
}

export default function GameDetailsPage() {
  return <div>game dertauls page</div>;
}
