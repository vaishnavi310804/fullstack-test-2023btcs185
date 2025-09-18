import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between p-2 shadow-md'>
       <div className='text-2xl cursor-pointer font-bold text-blue-600'>Learn</div>

        <div>
            <ul className="hidden md:flex md:items-center md:space-x-6">
                <li className="text-lg hover:text-indigo-600 cursor-pointer duration-500">Home</li>
                <li className="text-lg hover:text-indigo-600 cursor-pointer duration-500">Courses</li>
                <li className="text-lg hover:text-indigo-600 cursor-pointer duration-500">About Us</li>
                <li className="text-lg hover:text-indigo-600 cursor-pointer duration-500">Contact Us</li>
      </ul>
        </div>
        <div>
            <button className='bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-800 duration-500'>Get Started</button>
        </div>

    </div>
  )
}

export default Navbar
