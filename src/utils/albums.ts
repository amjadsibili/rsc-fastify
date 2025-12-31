// write a async function that returns dummy albums after a delay of 5 seconds

export interface Album {
  id: number;
  title: string;
  artist: string;
  year: number;
}

export const fetchAlbums = async (): Promise<Album[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Album One", artist: "Artist A", year: 2001 },
        { id: 2, title: "Album Two", artist: "Artist B", year: 2002 },
        { id: 3, title: "Album Three", artist: "Artist C", year: 2003 },
      ]);
    }, 1000);
  });
};
