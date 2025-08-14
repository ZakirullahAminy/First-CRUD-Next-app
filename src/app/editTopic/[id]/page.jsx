import EditTopicForm from "@/components/EditTopicForm";

const getTopicById = async (id) => {
  try {
    const res = await fetch(`http://localhost:3000/api/topics/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch topic");
    }
    return res.json();
  } catch (error) {
    console.error(error);
  }
};

export default async function EditTopicPage({ params }) {
  const id = params.id;
  const topic = await getTopicById(id);

  if (!topic) {
    return <p className="text-red-500">Topic not found</p>;
  }

  const { title, description } = topic;

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Edit Topic</h1>
      <EditTopicForm id={id} title={title} description={description} />
    </>
  );
}
