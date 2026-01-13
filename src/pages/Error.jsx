import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-red-500">
      <h1 className="text-3xl mb-4">Error 404 - Page Not Found</h1>
      <p className="mb-4 text-black">Click below to go back to Home</p>
      <Link
        to="/"
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-amber-600 size-20"
      >
        Go~ Home
      </Link>
    </div>
  )
}

export default Error
