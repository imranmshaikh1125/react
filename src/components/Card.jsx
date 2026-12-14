import React from 'react'

const Card = (e) => {
  return (
    <div className='bg-black text-white text-center inline-block p-6 border-black rounded text-2xl mr-25'>
        <img className='h-32 w-32 rounded-full mb-3 ml-4'src={e.photo} alt="" />
        <h1 className='text-2xl  font-semibold'>{e.username}</h1>
      <h2>{e.city},{e.age}</h2>
      <button className='mt-10 bg-green-600 px-3 py-3 m-3 rounded bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500
        hover:from-pink-500 hover:via-purple-600 hover:to-indigo-600
        transition-all duration-300 ease-in-out'>add frnd</button>
    
    </div>
  )
}

export default Card