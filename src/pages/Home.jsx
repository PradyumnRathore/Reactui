import React from 'react'
import Navbar from '../component/Navbar'
import Section from '../component/Section'

function Home() {
  return (
    <>
      <div className='h-screen w-screen py-3 bg-linear-to-tl from-purple-900 bg-linear-to-tr from-purple-500         bg-black'>
        <div>
          <Navbar />
        </div>
        <div>
          <Section />
        </div>
      </div>





    </>
  )
}

export default Home