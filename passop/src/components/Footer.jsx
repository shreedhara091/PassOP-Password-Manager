import React from 'react'

const Footer = () => {
    return (
        <>
            <div className='bg-slate-800 text-white flex flex-col justify-center items-center w-full'>
                <div className='logo font-bold text-2xl'>
                    <span className='text-green-600'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-600'>OP/&gt; </span>
                </div>
                <div className='flex justify-center items-center'>
                    <span>Created with</span><img className='w-7 mx-1' src="heart.png" alt="love"/>by CodeWithShree
                </div>
            </div>
        </>
    )
}

export default Footer