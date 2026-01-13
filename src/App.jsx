import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Error from './pages/Error'

function App() {  
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/carts" element={<Cart />} />
        <Route path="*" element={<Error />} />
      </Routes>
    
  )
}

export default App
