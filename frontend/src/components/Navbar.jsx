import React, { useState } from 'react'
import { useAuth } from '../context/AuthProvider'
import DashboardImage from '../assets/Dashboard grid.png'
import TransactionImage from '../assets/Transactions arrows.png'
import GoalsImage from '../assets/Analytics logo.png'
import BudgetImage from '../assets/Piggy bank logo.png'
import AnalyticsImage from '../assets/Analysis chart.png'
import DarkLogo from '../assets/Dark logo.png'
import LightLogo from '../assets/Light logo.png'
import { LuMenu, LuX } from "react-icons/lu";
import { Link } from 'react-router-dom'



const Navbar = () => {
  const { currentUser } = useAuth();
  const [navbarOpen, setNavbarOpen] = useState(true);
  return (
    <header className='px-5 lg:hidden bg-whiteSurface flex justify-start items-center gap-2 w-full h-[7.8vh]'>
      <button className='hover:bg-white p-2 rounded-full' onClick={()=>setNavbarOpen(true)}><LuMenu size={30} strokeWidth={2.5} /></button>
     <img src={LightLogo} alt="" className='w-[15vh] sm:w-[16vh] md:w-[18vh]'/>
     {navbarOpen === true && (
      <aside className='z-999 fixed left-0 bottom-0 min-h-screen bg-whiteSurface flex justify-start items-start flex-col w-[40%] outline-none p-3'>
       <button className='hover:bg-white p-2 rounded-full' onClick={()=>setNavbarOpen(false)}><LuX size={30}/></button>
       <nav className='flex justify-start items-start flex-col gap-2'>
        <Link className='flex justify-center items-center gap-2'>
          <img src={DashboardImage} alt="" className='h-5'/>
          <h1 className='font-bold font-manrope text-sm'>Dashboard</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={TransactionImage} alt="" className='h-5'/>
          <h1 className='font-bold font-manrope text-sm'>Transactions</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={GoalsImage} alt="" className='h-5'/>
          <h1 className='font-bold font-manrope text-sm'>Analytics</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={BudgetImage} alt="" className='h-5'/>
          <h1 className='font-bold font-manrope text-sm'>Budgets</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={AnalyticsImage} alt="" className='h-5'/>
          <h1 className='font-bold font-manrope text-sm'>Analytics</h1>
        </Link>
       </nav>
      </aside>
     )}
    </header>
  )
}

export default Navbar
