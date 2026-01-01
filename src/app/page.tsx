import React from "react";
import { fetchAlbums } from "../utils/albums";
import { Suspense } from "react";

export default function Page() {
  return (
    <>
      <h1 className="text-lg underline">Welcome to the Music Library</h1>
      <Suspense fallback={<div>Loading albums...</div>}>
        <Albums />
      </Suspense>
    </>
  );
}

async function Albums() {
  const allAlbums = await fetchAlbums();

  return (
    <div>
      <h2>Albums</h2>
      <ul>
        {allAlbums.map((album) => (
          <li key={album.id}>
            {album.title} by {album.artist} ({album.year})
          </li>
        ))}
      </ul>
    </div>
  );
}
