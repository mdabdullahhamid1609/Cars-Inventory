import React from 'react'
import { useContext } from 'react'
import { useProducts } from '../context/ProductContext'

const Mainsections = ({ cars }) => {
    const {addToCart} = useProducts();
  return (
    // <div className="flex items-center gap-4 bg-white p-6 rounded-lg shadow-md mb-6">
    //   <img
    //     className="w-32 rounded"
    //     src={cars.img}
    //     alt={cars.title}
    //   />

    //   <div>
    //     <h3 className="font-semibold text-xl">{cars.title}</h3>
    //     <p className="text-gray-600">{cars.description}</p>

    //     <div className="flex gap-4 mt-2">
    //       <b>${cars.price}</b>
    //       <span className="text-red-400">Qty: {cars.quantity}</span>
    //     </div>

    //     <button
    //       className="bg-blue-500 text-white px-4 py-2 rounded-2xl hover:bg-red-600 mt-3"
    //     >
    //       Add to garage
    //     </button>
    //   </div>
    // </div> 
    <>
    <div className='bg-gray-300 p-6'>
        <div className="max-w-sm mx-auto border rounded-xl bg-white shadow-lg hover:shadow-2xl transition duration-300">

    <h1 className="text-sm text-center text-white bg-blue-600 rounded-t-xl py-1">
      Product #{cars.id}
    </h1>

    <div className="flex justify-center bg-gray-100 p-4">
      <img
        className="w-40 rounded-lg hover:scale-105 transition duration-300"
        src={cars.img}
        alt={cars.title}
      />
    </div>
         <div className="p-4 space-y-2">
      <h2 className="text-xl font-bold text-gray-800">
        {cars.title}
      </h2>

      <p className="text-gray-500 text-sm italic">
        {cars.description}
      </p>

      <div className="flex justify-between items-center mt-2">
        <span className="text-red-500 font-semibold">
          Qty: {cars.quantity}
        </span>

        <span className="text-lg font-bold text-green-600">
          ${cars.price}
        </span>
      </div>
        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-green-600 transition duration-300"
        onClick={() => addToCart(cars)}>Add to Garage </button>
        </div>
        </div>
    </div>
    </>
  )
}

export default Mainsections
