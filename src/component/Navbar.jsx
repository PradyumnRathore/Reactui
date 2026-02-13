import React from 'react'
import logo from "../assets/logo.png.jpeg"
function Navbar() {
    return (
        <>
            <div className='h-9 w-1/2 m-auto py-1 bg-black flex gap-20 rounded-2xl  border-t-1 text-white justify-center'>
                {/* //////////////// */}
                <div className='flex gap-1 '>
                    {/* ////icons/////// */}

                    <img className='rounded-xl' src={logo} alt="" />


                    {/* <div className='h-4 w-4 my-1 bg-white rounded-full'></div> */}
                    <span>CatechAi</span>

                </div>
                {/* ////////////////////// */}

                <div className='flex list-none gap-15'>

                    <li className='none' >feature</li>
                    <li>About</li>
                    <li>Blog</li>

                </div>
                {/* ////////////button//// */}
                <div className='flex gap-1'>

              <div className='h-7  w-20 rounded-3xl  text-white  bg-[#1F1C1C] flex justify-center'>
               <span>SigUp</span>

                    </div>
                    {/* ////////////button//// */}

                    <div className='h-7  w-20 rounded-3xl   bg-[#5000d7]    flex justify-center'>
                        <span>login</span>

                    </div>
                </div>

            </div>



        </>
    )
}

export default Navbar