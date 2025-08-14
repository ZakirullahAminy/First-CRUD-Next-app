import { NextResponse } from "next/server";
import connectMongoDB from "../../../../../libs/mogodb";
import Topic from "../../../../../models/topic";

// GET a single topic by ID
export async function GET(req, { params }) {
  const { id } = params;
  await connectMongoDB();
  const topic = await Topic.findOne({ _id: id });
  if (!topic) {
    return NextResponse.json({ message: "Topic not found" }, { status: 404 });
  }
  return NextResponse.json(topic, { status: 200 });
}

// UPDATE a topic by ID
export async function PUT(req, { params }) {
  const { id } = params;
  const { newTitle: title, newDescription: description } = await req.json();
  await connectMongoDB();
  await Topic.findByIdAndUpdate(id, { title, description });
  return NextResponse.json({ message: "Topic Updated" }, { status: 200 });
}
