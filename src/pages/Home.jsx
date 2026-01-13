import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Items from '../components/Items'

const Home = () => {
  return (
    <>
      <Header />
      <h1 className="text-center text-2xl my-4">Welcome Here</h1>
      <Items />
      <Footer />
    </>
  )
}

export default Home
