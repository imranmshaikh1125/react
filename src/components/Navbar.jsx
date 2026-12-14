import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex item-center justify-between text-xl text-xl text-xl p-5 bg-emerald-500'>
      <h2>Imran's schools 🏫</h2>
      <div className='flex item-center justify-between gap-12 text-xl '>
      <h4>Home</h4>
      <h4>Course</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      </div>
    </nav>
  )
}

export default Navbar



