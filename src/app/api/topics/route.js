import { NextResponse } from "next/server";
import connectMongoDB from "../../../../libs/mogodb";
import Topic from "../../../../models/topic";

export async function POST(req) {
  const { title, description } = await req.json();
  await connectMongoDB();
  await Topic.create({ title, description });
  return NextResponse.json({ message: "Topic Creacted" }, { status: 201 });
}
export async function GET(req) {
  await connectMongoDB();
  const Topics = await Topic.find();
  return NextResponse.json({ Topics });
}
export async function DELETE(req) {
  const id = req.nextUrl.searchParams.get("id");
  await connectMongoDB();
  await Topic.findByIdAndDelete(id);
  return NextResponse.json({ message: "Topic Deleted" }, { status: 201 });
}
