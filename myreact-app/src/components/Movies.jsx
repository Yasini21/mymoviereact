import React from 'react'
import MovieCard from './MovieCard'
import {useEffect,useState} from 'react'
import axios from 'axios'
import Pagination from "./Pagination";

function Movies({handleAddtoWatchList,handleRemoveFromWatchlist,watchlist}) {
  const[movies,setMovies]=useState([])
  const[pageNo,setPageNo]=useState(1)

  const handlePrev=()=>{
    if(pageNo===1){
      setPageNo(pageNo)
    }else{
      setPageNo(pageNo-1)
    }
  }
  const handleNext=()=>{
    setPageNo(pageNo+1)
  }

useEffect(()=>{
  axios.get(`https://api.themoviedb.org/3/movie/popular?api_key=82baa6868d51654b76940131a83e77ac&page=${pageNo}`).then(function(res){
    setMovies(res.data.results)
  })
},[pageNo])

  return (
   <div className='p-5'>
    <div className='text-2xl m-5 font-bold text-center '>
        Trending Movies</div>
   
   <div className='flex flex-row justify-between items-end grid grid-cols-7 gap-4 gap-10'>
    {movies.map((movieObj)=>{
      return <MovieCard key={movieObj.id} movieObj={movieObj} poster_path={movieObj.poster_path} name={movieObj.original_title} handleAddtoWatchList={handleAddtoWatchList} handleRemoveFromWatchlist={handleRemoveFromWatchlist} watchlist={watchlist}/>
    })}
    
   
   </div>
   <Pagination pageNo={pageNo} handleNext={handleNext} handlePrev={handlePrev}/>
   </div>
  )
}

export default Movies
//https://api.themoviedb.org/3/movie/popular?api_key=82baa6868d51654b76940131a83e77ac&20language=${pageNo}
