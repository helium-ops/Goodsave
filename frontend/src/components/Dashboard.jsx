import React, { useState } from 'react'
import { useAuth } from '../context/AuthProvider'

const Dashboard = () => {
    const { currentUser } = useAuth();
    
  return (
    <main className='p-6 w-full h-[92.2%] lg:w-[80%] h-screen flex justify-start items-start flex-col'>
      <header className='flex justify-start items-start flex-col gap-1 h-[20%]'>
        <h1 className='font-extrabold font-inter text-xl sm:text-2xl lg:text-3xl'>Welcome to Goodwise, {currentUser.email}</h1>
        <h3 className='font-manrope font-semibold text-sm text-whitesub-header'>Let's get you started on the platform</h3>
      </header>
      <section className='w-full h-[80%] w-full flex justify-start items-start flex-col w-full'>
        <section className='grid grid-cols-2 grid-rows-3 w-[60%]'>
            <h1 className='font-bold font-inter text-sm sm:text-md md:text-lg lg:text-xl w-full'>Your setup progress</h1>
             <h3 className='font-bold font-inter text-md md:text-lg lg:text-xl w-full text-right'>2/3</h3>
             <div className='row-span-1 col-span-2 bg-emerald-200 rounded-full h-[50%]'>
              <div className='bg-emerald-500 w-[75%] h-full rounded-full'></div>
             </div>
             <h3 className='font-manrope font-bold text-sm row-span-1 text-whitesub-header'>Complete these steps to get started.</h3>
        </section>
        <section>
        </section>
      </section>
    </main>
  )
}

export default Dashboard
