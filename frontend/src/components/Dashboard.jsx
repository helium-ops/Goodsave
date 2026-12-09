import React from 'react'
import { useAuth } from '../context/AuthProvider'

const Dashboard = () => {
    const { currentUser } = useAuth();
  return (
    <main className='p-6 w-full h-[92.2%] lg:w-[80%] h-screen flex justify-start items-start flex-col'>
      <header className='flex justify-start items-start flex-col gap-1 h-[20%]'>
        <h1 className='font-extrabold font-inter text-xl sm:text-2xl lg:text-3xl'>Welcome to Goodwise, {currentUser.email}</h1>
        <h3 className='font-manrope font-semibold text-sm text-whitesub-header'>Let's get you started on the platform</h3>
      </header>
      <section className='w-full h-[80%] w-full flex justify-start items-start flex-col'>
        <section>
        </section>
      </section>
    </main>
  )
}

export default Dashboard
