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
import { BsThreeDots, BsThreeDotsVertical } from "react-icons/bs";
import { Link } from 'react-router-dom'



const Navbar = () => {
  const { currentUser } = useAuth();
  const [navbarOpen, setNavbarOpen] = useState(true);
  return (
    <header className='px-5 lg:hidden bg-whiteSurface flex justify-start items-center gap-2 w-full h-[7.8vh]'>
      <button className='hover:bg-white p-2 rounded-full' onClick={()=>setNavbarOpen(true)}><LuMenu size={30} strokeWidth={2.5} /></button>
     <img src={LightLogo} alt="" className='w-[15vh] sm:w-[16vh] md:w-[18vh]'/>
     {navbarOpen === true && (
      <aside className='z-999 fixed left-0 bottom-0 min-h-screen bg-whiteSurface flex justify-between items-start flex-col w-[40%] outline-none'>
        <section className='flex justify-between items-start flex-col gap-4 p-3'>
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
       </section>
       <footer className=' px-2 flex justify-between items-center h-[20%] border-t border-white w-full min-h-[10vh]'><div className='flex justify-center items-center gap-2'>
       <p className='font-bold font-manrope px-3 py-2 text-[10px] bg-blue-500 text-white rounded-full'>{currentUser.email[0].toUpperCase()}</p>
       <p className='text-[12px] font-bold font-manrope'>{currentUser.email}</p>
       </div>
       <button><BsThreeDotsVertical size={16}/></button>
       </footer>
      </aside>
     )}
    </header>
  )
}

export default Navbar
