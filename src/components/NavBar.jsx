import Link from "next/link";

export default function NavBar() {
  return (
    <>
 
      <div className="bg-white text-gray-800 rounded-lg p-5 flex justify-between items-center border-b border-gray-100 shadow-sm">
        <Link href={"/"}>
          <h1 className="text-xl font-bold text-blue-600 hover:text-blue-800 transition-colors">
            ZeeCoding
          </h1>
        </Link>
        <Link
          href={"/addTopic"}
          className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
        >
          Add Topic
        </Link>
      </div>
    </>
  );
}
