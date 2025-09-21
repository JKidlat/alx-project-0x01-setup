import Link from "next/link";
import { PostProps } from "@/interfaces";

const PostCard: React.FC<PostProps> = ({ title, body, userId, id }) => {
  return (
    <div className="border p-4 rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-700 mb-4">{body}</p>
      <p className="text-sm text-gray-500">User ID: {userId}</p>
      <Link
        href={`/posts/${id}/comments`}
        className="inline-block mt-3 text-blue-600 hover:underline"
      >
        View Comments
      </Link>
    </div>
  );
};

export default PostCard;
