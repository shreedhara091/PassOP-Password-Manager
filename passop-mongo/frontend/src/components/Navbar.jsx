import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white' >
            <div className='myContainer flex justify-between items-center px-4 h-14 py-5'>
                <div className='logo font-bold text-2xl'>
                    <span className='text-green-600'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-600'>OP/&gt; </span>

                </div>
                {/* <ul >
                    <li className='flex space-x-4'>
                        <a className='hover:font-bold w-12 m-4' href="/">Home</a>
                        <a className='hover:font-bold w-12 m-4' href="/about">About</a>
                        <a className='hover:font-bold w-12 m-4' href="/contact">Contact</a>
                    </li>
                </ul> */}
                 <div>
                    <a href="https://github.com/shreedhara091/PassOP-Password-Manager"
                        target="_blank"
rel="noopener noreferrer">
                        <button className='bg-green-800 rounded-full cursor-pointer flex items-center gap-1 p-2 h-10 text-xs ring ring-white'>
                            <img className='border rounded-full py-1 w-9 bg-white px-2' src="github.png" alt="GitHub" />
                            <span className='font-bold'>GitHub</span>
                        </button>
                    </a>
                </div>

            </div>
        </nav>
    )
}

export default Navbar
