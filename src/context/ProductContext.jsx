import { createContext, useContext, useEffect, useState } from "react";

const ProductContext = createContext();

export const ProductProvider = ({children}) => {
    const [cars] = useState([
  {
    id: 1,
    title: "Audi R8",
    description: "Super performance sports car",
    quantity: 1,
    price: 480000,
    img: "https://images.unsplash.com/photo-1610880846497-7257b23f6138?q=80&w=1621&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 2,
    title: "BMW M5",
    description: "Luxury high-performance sedan",
    quantity: 1,
    price: 379000.99,
    img: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9"
  },
  {
    id: 3,
    title: "Mercedes AMG GT",
    description: "Premium sports coupe",
    quantity: 1,
    price: 400000.99,
    img: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738"
  },
  {
    id: 4,
    title: "Lamborghini Huracan",
    description: "Extreme supercar performance",
    quantity: 1,
    price: 1200000.99,
    img: "https://images.unsplash.com/photo-1621135802920-133df287f89c"
  },
  {
    id: 5,
    title: "Ferrari 488",
    description: "Italian luxury sports car",
    quantity: 1,
    price: 800000.99,
    img: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16"

  },
  {
    id: 6,
    title: "Porsche 911",
    description: "Iconic performance car",
    quantity: 1,
    price: 500000,
    img: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"  

  },
  {
    id: 7,
    title: "Tesla Model S",
    description: "Electric luxury sedan",
    quantity: 1,
    price: 90000.99,
    img: "https://images.unsplash.com/photo-1716558964038-79542bf366af?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        
  },
  {
    id: 8,
    title: "Ford Mustang",
    description: "American muscle car",
    quantity: 1,
    price: 250000.99,
  img: "https://images.unsplash.com/photo-1616612357450-95b84d42f21a?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Rm9yZCUyME11c3Rhbmd8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 9,
    title: "Chevrolet Camaro",
    description: "High power muscle car",
    quantity: 1,
    price: 202020.99,
    img: "https://images.unsplash.com/photo-1562911791-c7a97b729ec5?q=80&w=1537&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
 },
  {
    id: 10,
    title: "Nissan GTR",
    description: "Japanese performance legend",
    quantity: 1,
    price: 340000.99,
img: "https://images.unsplash.com/photo-1594502017947-6df36e5d71cd?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fE5pc3NhbiUyMEdUUnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 11,
    title: "Toyota Supra",
    description: "Modern sports coupe",
    quantity: 1,
    price: 200000.99,
    img: "https://images.unsplash.com/photo-1607603750909-408e193868c7"
  },
  {
    id: 12,
    title: "McLaren 720S",
    description: "Ultra-light supercar",
    quantity: 1,
    price: 780000.99,
    img:"https://images.unsplash.com/photo-1728522298299-bf2476f378f1?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8TWNMYXJlbiUyMDcyMFN8ZW58MHx8MHx8fDA%3D"
 },
  {
    id: 13,
    title: "Bugatti Chiron",
    description: "Ultimate hypercar",
    quantity: 1,
    price: 4999999.99,
    img: "https://images.unsplash.com/photo-1627454820903-9646d6ca61f5?q=80&w=1337&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 14,
    title: "Rolls Royce Phantom",
    description: "Ultra luxury sedan",
    quantity: 1,
    price: 2000000.99,
img: "https://images.unsplash.com/photo-1624804269473-828dcc30a210?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Um9sbHMlMjBSb3ljZSUyMFBoYW50b218ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 15,
    title: "Bentley Continental GT",
    description: "Luxury grand tourer",
    quantity: 1,
    price: 120000.99,
    img: "https://images.unsplash.com/photo-1471289549423-04adaecfa1f1?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8QmVudGxleSUyMENvbnRpbmVudGFsJTIwR1R8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: 16,
    title: "Jaguar F-Type",
    description: "British sports car",
    quantity: 1,
    price: 450986.99,
 img: "https://images.unsplash.com/photo-1717244423739-7ecfe6e1b98d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SmFndWFyJTIwRi1UeXBlfGVufDB8fDB8fHww"
  },
  {
    id: 17,
    title: "Mazda RX-7",
    description: "Rotary engine legend",
    quantity: 1,
    price: 345000.99,
    img:  "https://images.unsplash.com/photo-1746888186862-fdccd47dbab9?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  },
  {
    id: 18,
    title: "Subaru WRX",
    description: "Rally performance sedan",
    quantity: 1,
    price: 109000.99,
    img: "https://images.unsplash.com/photo-1653171176171-93a15ad813ee?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHN1YmFydSUyMHdyeHxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    id: 19,
    title: "Volkswagen Golf GTI",
    description: "Hot hatch performance",
    quantity: 1,
    price: 60000.99,
    img: "https://images.unsplash.com/photo-1679251930798-58f80d64352a?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Vm9sa3N3YWdlbiUyMEdvbGYlMjBHVEl8ZW58MHx8MHx8fDA%3D"
 },
  {
    id: 20,
    title: "Honda Civic Type R",
    description: "Track-focused hatchback",
    quantity: 1,
    price: 50000.99,
    // img: "https://images.unsplash.com/photo-1617531653493-3e93ef6f75b1"
    img: "https://images.unsplash.com/photo-1570303278489-041bd897a873?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
}
])

const [cartItems, setCartItems] = useState(() => {
    const saveditems = localStorage.getItem("car");
    return saveditems ? JSON.parse(saveditems) : []
})
  const addToCart = (cars) => {
    const existing = cartItems.find((index) => index.id === cars.id)
    if (existing) {
     setCartItems(prev =>
        prev.map(item =>
          item.id === cars.id
            ? { ...item, quantity: item.quantity + 1}
            : item
        )
      );
    } else {
      setCartItems(prev => [...prev, { ...cars }]);
    }
        
    } 
    const increaseQty = (carsId) => {
        setCartItems(prev => (
            prev.map(item => 
                item.id == carsId ? {...item, quantity: item.quantity + 1} : item
            )
        ))

    }
    const decreaseQty = (carsId) => {
        setCartItems(prev => (
            prev.map(item => 
                item.id == carsId ? {...item, quantity: item.quantity - 1} : item
            ).filter(item => item.quantity > 0)
        ))

    }
    const removeFromCart = (carsId) => {
      setCartItems(prev =>
        prev.filter(item =>item.id !== carsId))
    }
  useEffect(()=> {
    localStorage.setItem("car", JSON.stringify(cartItems));

  }, [cartItems])
  
    return(
        <>

        <ProductContext.Provider value={{cars, addToCart, cartItems, increaseQty, decreaseQty, removeFromCart}}>
            {children}
        </ProductContext.Provider>
        </>
    )
}
export const useProducts = () => useContext(ProductContext)