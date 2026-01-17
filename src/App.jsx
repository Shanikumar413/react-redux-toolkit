import Header from "./Header"
import Product from "./Product"
import './App.css'
import { useDispatch } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import CartList from "../CartList"




function App() {
  const dispatch = useDispatch()
  return (
    <>
      <div>
        <BrowserRouter>
          <Header />
          
          <Routes>
            <Route path="/" element={<Product />}></Route>
            <Route path="/cart" element={<CartList />}></Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
