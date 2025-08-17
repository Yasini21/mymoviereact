import "./App.css";
import Navbar from './components/Navbar';
import Movies from './components/Movies';
import WatchList from './components/WatchList';
import Banner from './components/Banner';
import { useState, useEffect } from 'react';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  const [watchlist, setWatchList] = useState([]);

  
  const handleAddWatchList = (movieObj) => {
    const newWatchList = [...watchlist, movieObj];

    localStorage.setItem('moviesApp', JSON.stringify(newWatchList));
    setWatchList(newWatchList);
  };

  const handleRemoveFromWatchlist = (movieObj) => {
    const filterWatchList = watchlist.filter((movie) => movie.id !== movieObj.id);

    localStorage.setItem('moviesApp', JSON.stringify(filterWatchList)); 
    setWatchList(filterWatchList);
  };

  useEffect(() => {
    const moviesFromLocalStorage = localStorage.getItem('moviesApp');

    if (!moviesFromLocalStorage) return;

    setWatchList(JSON.parse(moviesFromLocalStorage));
  }, []);

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Movies
                watchlist={watchlist}
                handleAddtoWatchList={handleAddWatchList}
                handleRemoveFromWatchlist={handleRemoveFromWatchlist}
              />
            </>
          }
        />
        <Route
          path="/watchlist"
          element={
            <WatchList
              watchlist={watchlist}
              setWatchList={setWatchList}
              handleRemoveFromWatchlist={handleRemoveFromWatchlist}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
