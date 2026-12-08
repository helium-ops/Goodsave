import React from 'react'
import { useAuth } from '../context/AuthProvider'
import Navbar from '../components/Navbar';

const Home = () => {
  const { currentUser } = useAuth();
  return (
    <main className='min-h-screen w-full flex justify-start items-center flex-col lg:flex-row'>
      <Navbar/>
    </main>
  )
}

export default Home
