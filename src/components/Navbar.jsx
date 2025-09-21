import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-purple-300 text-white '>
        <div className=' mycontainer  flex justify-between items-center px-4 h-14 py-5'>
        <div className='logo text-white text-2xl font-bold'>
            
            <span className='text-green-700'> &lt; </span>
          <span>Pass</span> <span className='text-green-700'>  Op /&gt; </span> 
        </div>
       {/* <ul>
            <li className='flex gap-4'>
                <a  className='hover:font-bold' href="#" >Home</a>
                <a className='hover:font-bold'  href="#" >About</a>
                <a  className='hover:font-bold' href="#" >Contact</a>
            </li>
        </ul> */}
        <button className='text-white cursor-pointer justify-between items-center bg-green-700 my-5 rounded-full flex ring-white ring-1 '>
            <img className='invert p-1  w-10' src="/github.svg" alt="github logo" />
          <span className='font-bold px-2 '>GitHub</span>  
        </button>
        </div>
    </nav>
  )
}

export default Navbar