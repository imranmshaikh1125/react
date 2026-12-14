import React from 'react'
import Navbar from './components/Navbar'
import Card from './components/Card'

export const App = () => {
const users=[
  {
    "name": "Aarav Sharma",
    "age": 29,
    "city": "Mumbai",
    "profession": "Software Engineer",
    "photo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgL8mNbxvXBYuHZZ2HykQP_PmWuzkAzGobOQRgJWb8gA&s"
  },
  {
    "name": "Priya Patel",
    "age": 34,
    "city": "Bengaluru",
    "profession": "Product Designer",
    "photo": "https://example.com/photos/priya-patel.jpg"
  },
  {
    "name": "Rohan Verma",
    "age": 41,
    "city": "Delhi",
    "profession": "Architect",
    "photo": "https://example.com/photos/rohan-verma.jpg"
  },
  {
    "name": "Ananya Iyer",
    "age": 26,
    "city": "Chennai",
    "profession": "Data Analyst",
    "photo": "https://example.com/photos/ananya-iyer.jpg"
  },
  {
    "name": "Kabir Nair",
    "age": 37,
    "city": "Pune",
    "profession": "Marketing Manager",
    "photo": "https://example.com/photos/kabir-nair.jpg"
  }
]
  return (
    <>
    <Navbar />
    
    <div className='m-10'>
    {users.map(function(elem){
      return <Card username={elem.name} age={elem.age} city={elem.city} prof={elem.profession} photo={elem.photo} />
    })}
    </div>
    </>
  )
}
export default App

