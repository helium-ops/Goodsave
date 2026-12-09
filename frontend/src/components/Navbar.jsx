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
  return (<>
    <header className='mt-18 lg:mt-0 px-5 lg:hidden bg-whiteSurface flex justify-start items-center gap-2 w-full h-[7.8vh]'>
      <button className='hover:bg-white p-2 rounded-full' onClick={()=>setNavbarOpen(true)}><LuMenu size={30} strokeWidth={2.5} /></button>
     <img src={LightLogo} alt="" className='w-[15vh] sm:w-[16vh] md:w-[18vh]'/>
     {navbarOpen === true && (
      <aside className='z-999 fixed left-0 bottom-0 min-h-screen bg-whiteSurface flex justify-between items-start flex-col w-[40%] outline-none'>
        <section className='flex justify-between items-start flex-col gap-4 p-3'>
       <button className='hover:bg-white p-2 rounded-full' onClick={()=>setNavbarOpen(false)}><LuX size={30}/></button>
       <nav className='flex justify-start items-start flex-col gap-4'>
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
       <footer className=' px-3 flex justify-between items-center h-[10vh] border-t border-whiteBorder w-full min-h-[8vh] h-[10vh] md:pb-2'><div className='flex justify-center items-center gap-2'>
       <p className='font-bold font-manrope px-[1.2vh] sm:px-[1.3vh] md:px-[1.5vh] py-2 text-[10px] sm:text-[12.5px] md:text-[15px] bg-blue-500 text-white rounded-full'>{currentUser.email[0].toUpperCase()}</p>
       <p className='text-[12px] md:text-[15px] font-extrabold font-manrope'>{currentUser.email.split('@')[0].replace(/[0-9]/g, '').toUpperCase().substr(0, 4, 7)}</p>
       </div>
       <button><BsThreeDotsVertical size={16}/></button>
       </footer>
      </aside>
     )}
    </header>
    <aside className='hidden min-h-screen bg-whiteSurface lg:flex justify-between items-center flex-col w-[20%] xl:w-[17%] border-r border-whiteBorder outline-none'>
      <section className='flex justify-between items-start flex-col gap-6 p-3 xl:p-3'>
      
    <img src={LightLogo} alt="" className='w-[85%] xl:mr-3'/>
    <nav className='flex justify-start items-start flex-col gap-4 pl-3 xl:pl-1'>
        <Link className='flex justify-center items-center gap-2'>
          <img src={DashboardImage} alt="" className='h-5'/>
          <h1 className='font-semibold font-manrope text-sm'>Dashboard</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={TransactionImage} alt="" className='h-5'/>
          <h1 className='font-semibold font-manrope text-sm'>Transactions</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={GoalsImage} alt="" className='h-5'/>
          <h1 className='font-semibold font-manrope text-sm'>Analytics</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={BudgetImage} alt="" className='h-5'/>
          <h1 className='font-semibold font-manrope text-sm'>Budgets</h1>
        </Link>
        <Link className='flex justify-center items-center gap-2'>
          <img src={AnalyticsImage} alt="" className='h-5'/>
          <h1 className='font-semibold font-manrope text-sm'>Analytics</h1>
        </Link>
       </nav>
    </section>
    <footer className=' px-3 flex justify-between items-center h-[11vh] border-t border-whiteBorder w-full min-h-[8vh] md:pb-2'><div className='flex justify-center items-center gap-2'>
       <p className='font-bold font-manrope px-[2.2vh] xl:px-[1.6vh] py-2 text-[10px] bg-blue-500 text-white rounded-full'>{currentUser.email[0].toUpperCase()}</p>
       <p className='text-[12px] font-extrabold font-manrope'>{currentUser.email.split('@')[0].replace(/[0-9]/g, '').toUpperCase().substr(0, 4, 7)}</p>
       </div>
       <button><BsThreeDotsVertical size={16}/></button>
       </footer>
    </aside>
    </>
  )
}

export default Navbar
