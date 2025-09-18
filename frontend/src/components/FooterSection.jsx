import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

const FooterSection = () => {
  return (
    <div className='bg-gray-800 text-white py-10'>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div>
          <h3 className="text-xl font-semibold mb-3">About LearnHub</h3>
          <p className="text-gray-600">
            LearnHub is your go-to platform for quality online courses and skill development. Learn at your own pace, anytime, anywhere.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="text-gray-600 space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Courses</a></li>
            <li><a href="#" className="hover:text-white">About Us</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-600">Email: support@learnhub.com</p>
          <p className="text-gray-600">Phone: +1 234 567 890</p>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="text-gray-600 hover:text-white"><FaTwitter /></a>
            <a href="#" className="text-gray-600 hover:text-white"><FaFacebookF /></a>
            <a href="#" className="text-gray-600 hover:text-white"><FaLinkedinIn /></a>
          </div>
        </div>
    </div>
    </div>
  )
}

export default FooterSection
