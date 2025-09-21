import Header from "@/components/layout/Header";
import { CommentProps } from "@/interfaces";

interface CommentsPageProps {
  comments: CommentProps[];
  postId: string;
}

const CommentsPage: React.FC<CommentsPageProps> = ({ comments, postId }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Comments for Post #{postId}</h1>
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="border p-4 rounded-lg shadow bg-white">
              <h2 className="font-bold">{comment.name}</h2>
              <p className="text-sm text-gray-500">{comment.email}</p>
              <p className="mt-2 text-gray-700">{comment.body}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

// Dynamic paths for each post
export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  const paths = posts.map((post: { id: number }) => ({
    params: { id: post.id.toString() },
  }));

  return { paths, fallback: false };
}

// Fetch comments for each post
export async function getStaticProps({ params }: { params: { id: string } }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.id}/comments`
  );
  const comments = await res.json();

  return {
    props: {
      comments,
      postId: params.id,
    },
  };
}

export default CommentsPage;
