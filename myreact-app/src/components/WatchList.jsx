import React, { useState, useEffect } from 'react';
import genreids from '../Utility/genre';

function WatchList({ watchlist, setWatchList, handleRemoveFromWatchlist }) {
  const [search, setSearch] = useState('');
  const [genreList, setGenreList] = useState(['All Genres']);
  const [currGenre, setCurrGenre] = useState('All Genres');

  useEffect(() => {
    console.log('Updated Watchlist:', watchlist);
  }, [watchlist]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleFilter = (genre) => {
    setCurrGenre(genre);
  };

  const sortIncreasing = () => {
    const sorted = [...watchlist].sort((a, b) => a.vote_average - b.vote_average);
    setWatchList(sorted);
  };

  const sortDecreasing = () => {
    const sorted = [...watchlist].sort((a, b) => b.vote_average - a.vote_average);
    setWatchList(sorted);
  };

  useEffect(() => {
    const genreSet = new Set();

    watchlist.forEach((movieObj) => {
      if (Array.isArray(movieObj.genre_ids)) {
        movieObj.genre_ids.forEach((id) => {
          if (genreids[id]) genreSet.add(genreids[id]);
        });
      }
    });

    setGenreList(['All Genres', ...Array.from(genreSet)]);
  }, [watchlist]);

  const filteredList = watchlist
    .filter((movieObj) => {
      if (currGenre === 'All Genres') return true;
      return movieObj.genre_ids.some((id) => genreids[id] === currGenre);
    })
    .filter((movieObj) => movieObj.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      {/* Genre Filters */}
      <div className='flex justify-center flex-wrap m-4'>
        {genreList.map((genre) => (
          <div
            key={genre}
            onClick={() => handleFilter(genre)}
            className={`flex justify-center h-[3rem] w-[9rem] items-center rounded-xl text-white font-bold mx-2 cursor-pointer ${
              currGenre === genre ? 'bg-blue-400' : 'bg-gray-400/50'
            }`}
          >
            {genre}
          </div>
        ))}
      </div>

      {/* Search */}
      <div className='flex justify-center my-4'>
        <input
          onChange={handleSearch}
          value={search}
          type='text'
          placeholder='Search Movies'
          className='h-[3rem] w-[18rem] bg-gray-200 outline-none px-4'
        />
      </div>

      {/* Movie Table or Fallback */}
      <div className='overflow-hidden rounded-lg border border-gray-200 m-8'>
        {filteredList.length === 0 ? (
          <div className='text-center text-gray-500 p-4'>No movies in watchlist.</div>
        ) : (
          <table className='w-full text-gray-500 text-center'>
            <thead className='border-b-2'>
              <tr>
                <th>Name</th>
                <th className='flex justify-center items-center gap-2'>
                  <div onClick={sortIncreasing} className='p-2 cursor-pointer'>
                    <i className='fa-solid fa-arrow-up'></i>
                  </div>
                  <div className='p-2'>Ratings</div>
                  <div onClick={sortDecreasing} className='p-2 cursor-pointer'>
                    <i className='fa-solid fa-arrow-down'></i>
                  </div>
                </th>
                <th>Popularity</th>
                <th>Genre</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((movieObj) => (
                <tr key={movieObj.id} className='border-b-2'>
                  <td className='flex items-center px-6 py-4'>
                    <img
                      className='h-[6rem] w-[10rem]'
                      src={`https://image.tmdb.org/t/p/original/${movieObj.poster_path}`}
                      alt={movieObj.title}
                    />
                    <div className='mx-10'>{movieObj.title}</div>
                  </td>
                  <td>{movieObj.vote_average}</td>
                  <td>{movieObj.popularity}</td>
                  <td>{genreids[movieObj.genre_ids[0]] || 'Unknown'}</td>
                  <td
                    onClick={() => handleRemoveFromWatchlist(movieObj)}
                    className='text-red-800 cursor-pointer'
                  >
                    Delete
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default WatchList;
