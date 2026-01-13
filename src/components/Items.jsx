import React from 'react'
import { useProducts } from '../context/ProductContext'
import Mainsections from './Mainsections'

const Items = () => {
  const { cars } = useProducts()

  return (
    <div className="p-6">
      {cars.map((car) => (
        <Mainsections key={car.id} cars={car} />
      ))}
    </div>
  )
}

export default Items
