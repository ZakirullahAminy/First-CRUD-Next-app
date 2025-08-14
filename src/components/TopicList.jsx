import Link from "next/link";
import RemoveBtn from "./RemoveBtn";
import { HiPencilAlt } from "react-icons/hi";
const getTopics = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/topics", {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Filde to Fetch the topics");
    }
    return res.json();
  } catch (error) {
    console.log("Error Loading Topics", error);
  }
};
export default async function TopicList() {
  const topic = await getTopics();
  // console.log(topic);

  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">Topic List</h1>
      <div className="flex flex-col gap-5">
        {topic.Topics?.map((t) => (
          <div
            key={t._id}
            className="flex justify-between items-start p-5 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors shadow-sm hover:shadow-md"
          >
            <div className="flex-1">
              <h2 className="font-bold text-xl text-gray-800 mb-1">
                {t.title}
              </h2>
              <p className="text-gray-600">{t.description}</p>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <RemoveBtn id={t._id} />
              <Link
                href={`/editTopic/${t._id}`}
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                <HiPencilAlt size={22} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
