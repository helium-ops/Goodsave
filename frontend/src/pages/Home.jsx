import React, { useEffect } from 'react'
import { useAuth } from '../context/AuthProvider'
import Navbar from '../components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Dashboard from '../components/Dashboard';

const Home = () => {
  const { currentUser } = useAuth();
  
  return (
    <main className='min-h-screen w-full flex justify-start items-center flex-col lg:flex-row'>
      <Navbar/>
      <Routes>
        <Route index element={<Dashboard/>}/>
      </Routes>
    </main>
  )
}

export default Home
