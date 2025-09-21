import Header from "@/components/layout/Header";
import { AlbumProps } from "@/interfaces";
import Link from "next/link";

interface AlbumsPageProps {
  albums: AlbumProps[];
}

const AlbumsPage: React.FC<AlbumsPageProps> = ({ albums }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Albums</h1>
        <div className="grid grid-cols-3 gap-4">
          {albums.map((album) => (
            <div key={album.id} className="border p-4 rounded-lg shadow bg-white">
              <h2 className="font-bold">{album.title}</h2>
              <Link
                href={`/albums/${album.id}/photos`}
                className="mt-2 inline-block text-blue-600 hover:underline"
              >
                View Photos
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/albums");
  const albums = await res.json();

  return {
    props: {
      albums,
    },
  };
}

export default AlbumsPage;
