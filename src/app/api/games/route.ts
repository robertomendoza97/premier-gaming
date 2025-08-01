import { NextResponse } from "next/server";
import products from "@/data/games.json";

export async function GET() {
  return NextResponse.json(products);
}
