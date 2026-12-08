import React from 'react'
import { useAuth } from '../context/AuthProvider'
import DarkLogo from '../assets/Dark logo.png'


const Navbar = () => {
  const { currentUser } = useAuth();
  return (
    <header className='lg:hidden bg-whiteSurface flex justify-between items-center w-full h-[7.8vh]'>
     
    </header>
  )
}

export default Navbar
