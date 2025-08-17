import React from 'react'

function Banner() {
  return (
    <div className='h-[20vh] md:h-[80vh] bg-cover flex items-end' style={{backgroundImage:`url(https://gameranx.com/wp-content/uploads/2022/11/Marvels-Avengers.jpg)`}}>
     <div className='text-white text-xl text-center w-full bg-blue-900/60 p-4'>Avengers Endgame</div>
    </div>
  )
}

export default Banner