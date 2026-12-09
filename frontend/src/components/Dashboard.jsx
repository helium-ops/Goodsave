import React from 'react'
import { useAuth } from '../context/AuthProvider'

const Dashboard = () => {
    const { currentUser } = useAuth();
  return (
    <main className='p-4 w-full h-[92.2%] lg:w-[80%] h-screen flex justify-start items-start flex-col'>
      <header className='flex justify-start items-center flex-col gap-2'>
        <h1 className='font-bold font-inter'>Welcome to Goodwise, {currentUser.email}</h1>
      </header>
    </main>
  )
}

export default Dashboard
