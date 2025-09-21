import Header from "@/components/layout/Header";
import { PhotoProps } from "@/interfaces";

interface PhotosPageProps {
  photos: PhotoProps[];
  albumId: string;
}

const PhotosPage: React.FC<PhotosPageProps> = ({ photos, albumId }) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="p-6">
        <h1 className="text-2xl font-semibold mb-4">Photos for Album #{albumId}</h1>
        <div className="grid grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="border rounded-lg overflow-hidden shadow bg-white"
            >
              <img src={photo.thumbnailUrl} alt={photo.title} className="w-full" />
              <p className="p-2 text-sm">{photo.title}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export async function getStaticPaths() {
  const res = await fetch("https://jsonplaceholder.typicode.com/albums");
  const albums = await res.json();

  const paths = albums.map((album: { id: number }) => ({
    params: { id: album.id.toString() },
  }));

  return { paths, fallback: false };
}

export async function getStaticProps({ params }: { params: { id: string } }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/albums/${params.id}/photos`
  );
  const photos = await res.json();

  return {
    props: {
      photos,
      albumId: params.id,
    },
  };
}

export default PhotosPage;
