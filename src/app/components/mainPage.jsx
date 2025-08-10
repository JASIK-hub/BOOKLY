'use client';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import SkeletonSearch from '../ui/skeleton/skeletonSearch';

function GenreBlock({ genre }) {
  const { data, isFetching} = useQuery({
    queryKey: ['genreData', genre],
    queryFn: async () => {
      const res = await axios.get(
        `https://openlibrary.org/subjects/${genre}.json?limit=5`
      );
      return res.data.works;
    },
  });

  if (isFetching) return <SkeletonSearch isFetching={isFetching} data={data}/>

  return (
    <div className="mb-8">
      <h2 className="text-xl text-gray-600 font-bold mb-4">{genre}</h2>
      <div className="grid grid-cols-5 gap-4">
        {data?.map((work) => (
          <div key={work.key} className="text-center">
            <img
              src={`https://covers.openlibrary.org/b/id/${work.cover_id}-M.jpg`}
              alt={work.title}
              className="w-[150px] h-[250px] rounded shadow"
            />
            <p className="mt-2 text-sm">{work.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const genres = ['history', 'fantasy', 'romance', 'science_fiction'];

  return (
    <section className="bg-white p-8 w-full mt-5">
      {genres.map((genre) => (
        <GenreBlock key={genre} genre={genre} />
      ))}
    </section>
  );
}
