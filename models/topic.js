import mongoose, { Schema } from "mongoose";

const topicShema = new Schema(
  {
    title: String,
    description: String,
  },
  {
    timestamps: true,
  }
);
const Topic = mongoose.model("Topic", topicShema);

export default Topic;
