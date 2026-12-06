import React from 'react'
import Bg from '../assets/bg.jpeg'
import Logo from '../assets/Dark logo.png'

const Auth = () => {
  return (
    <main className='w-full min-h-screen flex justify-center lg:justify-start items-center lg:items-center flex-col lg:flex-row'>
    <section className='h-[16vh] w-full lg:h-screen lg:w-[64.88%] flex justify-between items-start flex-col py-5 px-9 flex-col'
    style={{background: `url("${Bg}") center/cover`}}>
      <header className='hidden lg:flex lg:justify-start lg:items-center w-full'>
      <img src={Logo} alt="Goodsave logo" />
      </header>
      <footer className='hidden lg:flex lg:justify-start lg:items-start w-full py-5 px-9 flex-col gap-0.5'>
        <h1 className='font-inter font-bold text-3xl xl:text-4xl text-white'>Your gateway to financial ease</h1>
        <h3 className='font-manrope font-semibold text-[#c4b3b3] text-md xl:text-lg'>Continue at your own velocity.</h3>
      </footer>
    </section>
    <section className='bg-whiteSurface h-[85vh] lg:h-screen w-full lg:w-[35.12%] flex justify-center items-center flex-col gap-4'>
     <header className='flex justify-center items-center flex-col gap-2'>
       <h1 className='font-inter font-bold text-3xl xl:text-4xl'>Log in</h1>
       <h3 className='font-manrope font-[500] text-whitesub-header text-md xl:text-lg'>Or create an account</h3>
     </header>
     <form className='flex justify-center items-center flex-col gap-8'>
        <section className='flex justify-start items-center flex-col gap-2'>
            <div className='flex justify-start items-start flex-col gap-1'>
                <label className='font-semibold font-inter' htmlFor="email">Email</label>
                <input type="text" id="email" placeholder='name@example.com' className='border border-whiteBorder h-12 w-70 pl-3 border-1.5 rounded-md bg-white placeholder:font-semibold placeholder:font-inter placeholder:text-sm outline-none'/>
            </div>
           <div className='flex justify-start items-start flex-col gap-1'>
                <label className='font-semibold font-inter' htmlFor="password">Password</label>
                <input type="text" id="password" placeholder='••••••••' className='border border-whiteBorder h-12 w-70 pl-3 border-1.5 rounded-md bg-white placeholder:font-semibold placeholder:font-inter placeholder:text-sm outline-none'/>
            </div>
        </section>
        <button type="submit" className='w-70 h-12 bg-whiteAccent rounded-md text-white font-inter font-bold focus:opacity-80'>Log in</button>
     </form>
     <a href="#" className='text-sm font-normal'>Forgot password?</a>
    </section>
    </main>
  )
}

export default Auth
