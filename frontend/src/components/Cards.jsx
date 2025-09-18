import React from 'react'

const Cards = ({title, description, pic}) => {
  return (
    <div>
       <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg duration-300 text-center">
       {pic && (
        <img
          src={pic}
          alt={title}
          className="w-16 h-16 mx-auto mb-3"
        />
      )}
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
    </div>
  )
}

export default Cards
